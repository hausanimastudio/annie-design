#!/usr/bin/env node
/**
 * clean-transcript.mjs - turn a raw diarized transcript export into a readable,
 * named-speaker markdown transcript.
 *
 * Deliberately MECHANICAL. It does four things and nothing else:
 *   1. parses speaker blocks and the paragraphs under them,
 *   2. renames each speaker label via a supplied map,
 *   3. merges consecutive blocks from the SAME original label into one turn,
 *   4. applies a term-fix dictionary to repair speech-to-text garbles of proper nouns.
 *
 * It never rewrites, summarises, reorders or re-attributes what anyone said. Judgement
 * calls (who is which speaker, what the meeting decided) belong to the session running
 * the `meeting-notes` skill, not to this script.
 *
 * Three export formats are recognised, because recorders differ:
 *   A)  Speaker 1   00:42        (label + timestamp on one line - Plaud / Google Docs)
 *   B)  [Speaker 1]              (bracketed label, no timestamp - phone voice memo apps)
 *   C)  Annie Tanampai: text     (Google Meet transcript - named speaker, text on the same
 *                                 line, with a standalone HH:MM:SS line every ~90 seconds
 *                                 that stamps the turns that follow it)
 * All are auto-detected per line, so a file may even mix them. For format C the speaker
 * "label" is the name as exported, so `speakers` keys are those names (e.g. "Annie
 * Tanampai": "Annie") and a name that is not in the map renders as exported.
 *
 * A meeting may have SEVERAL raw files (a recorder stopped and restarted). List them in
 * meeting.json `sources` and they are cleaned in order into one transcript, each part
 * headed so the gap is visible. A single `transcript-raw.txt` with no `sources` key is
 * the simple case.
 *
 * Usage:
 *   node meetings/scripts/clean-transcript.mjs <meeting-dir> [--out transcript.md] [--html minutes.html]
 *
 * <meeting-dir> must contain a `meeting.json`:
 *   {
 *     "title":    "Kitchen table - season roles",
 *     "date":     "2026-08-21",
 *     "location": "The Heritage House & Garden, Chiang Mai",
 *     "duration": "approx. 45m across two recordings",
 *     "source":   "Phone voice memo -> auto-transcript",
 *     "sources":  [ { "file": "transcript-raw-1445.txt", "label": "Part 1 - 2:45 PM" }, ... ],
 *     "speakers": { "1": "Patty", "2": "Vincent", "3": "Aunchan" },
 *     "speakerDefault": "Family",
 *     "attendees": ["Patty Lorsomran - Manager (Speaker 1)", "..."],
 *     "notes": ["free-form caveats rendered under the header"],
 *     "termFixes": { "custards": "customers" }
 *   }
 *
 * termFixes are applied case-insensitively on WHOLE WORDS only, and the replacement's
 * casing is used verbatim. Keys may contain spaces (multi-word phrases).
 */

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const args = process.argv.slice(2);
const dir = resolve(args.find((a) => !a.startsWith('--')) ?? '.');
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i !== -1 && args[i + 1] ? args[i + 1] : fallback;
};

const cfg = JSON.parse(readFileSync(join(dir, 'meeting.json'), 'utf8'));
const outPath = join(dir, flag('out', 'transcript.md'));

// --- parse -----------------------------------------------------------------
// Format A: `Speaker <n>` + whitespace + timestamp.   Format B: `[Speaker <n>]`.
const HEADER_A = /^Speaker\s+(\d+)\s+(\d{1,2}:\d{2}(?::\d{2})?)\s*$/;
const HEADER_B = /^\[Speaker\s+(\d+)\]\s*$/;
// Format C: a name (letters, spaces, apostrophes, hyphens) followed by a colon and text.
const HEADER_C = /^([A-Z][A-Za-z'\-]*(?:\s[A-Z][A-Za-z'\-]*){0,3}):\s+(.*)$/;
const STAMP_C = /^(\d{2}:\d{2}:\d{2})\s*$/;

function parse(rawText) {
  const raw = rawText.replace(/^﻿/, '').replace(/\r\n/g, '\n');
  const turns = [];
  let stamp = null; // format C: the most recent standalone HH:MM:SS line
  for (const line of raw.split('\n')) {
    const text = line.trim();
    if (!text) continue;
    const a = HEADER_A.exec(text);
    if (a) { turns.push({ label: a[1], time: a[2], paras: [] }); continue; }
    const b = HEADER_B.exec(text);
    if (b) { turns.push({ label: b[1], time: null, paras: [] }); continue; }
    const s = STAMP_C.exec(text);
    if (s) { stamp = s[1]; continue; }
    const c = HEADER_C.exec(text);
    if (c) {
      // The first turn after a stamp carries it; later turns in that block do not.
      turns.push({ label: c[1], time: stamp, paras: [c[2]] });
      stamp = null;
      continue;
    }
    // A paragraph with no header continues the turn above it - that is how exports
    // represent a speaker pausing mid-thought. Text before the first header is export
    // preamble (or a stray opening fragment) and is kept as an unattributed lead-in.
    if (turns.length) turns.at(-1).paras.push(text);
    else turns.push({ label: null, time: null, paras: [text] });
  }
  return turns;
}

// --- merge consecutive turns from the same ORIGINAL label ------------------
// Matching on the original label, not the mapped name, so two different unresolved
// voices mapped to the same display name keep their turn boundary.
function merge(turns) {
  const merged = [];
  for (const turn of turns) {
    const prev = merged.at(-1);
    if (prev && prev.label !== null && prev.label === turn.label) prev.paras.push(...turn.paras);
    else merged.push({ ...turn, paras: [...turn.paras] });
  }
  return merged;
}

// --- term fixes ------------------------------------------------------------
const fixes = Object.entries(cfg.termFixes ?? {});
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Longest key first so a multi-word phrase wins over a single word inside it.
const compiled = fixes
  .sort((a, b) => b[0].length - a[0].length)
  .map(([from, to]) => [new RegExp(`\\b${escape(from)}\\b`, 'gi'), to]);
const applyFixes = (s) => compiled.reduce((acc, [re, to]) => acc.replace(re, to), s);

// --- load every source part -------------------------------------------------
const sources = cfg.sources?.length
  ? cfg.sources
  : [{ file: flag('in', 'transcript-raw.txt'), label: null }];

const parts = sources.map((src) => {
  const text = readFileSync(join(dir, src.file), 'utf8');
  const turns = parse(text);
  return { ...src, rawCount: turns.length, turns: merge(turns) };
});

// --- render ----------------------------------------------------------------
const nameFor = (label) =>
  label === null ? 'Unattributed' : (cfg.speakers?.[label] ?? cfg.speakerDefault ?? `Speaker ${label}`);

const out = [];
out.push(`# ${cfg.title} - transcript`);
out.push('');
out.push(`**Date** ${cfg.date}  `);
if (cfg.location) out.push(`**Location** ${cfg.location}  `);
if (cfg.duration) out.push(`**Duration** ${cfg.duration}  `);
if (cfg.source) out.push(`**Source** ${cfg.source}`);
out.push('');

if (cfg.attendees?.length) {
  out.push('**In the room**');
  out.push('');
  for (const a of cfg.attendees) out.push(`- ${a}`);
  out.push('');
}

out.push('> Cleaned from the raw export(s) by `meetings/scripts/clean-transcript.mjs`.');
out.push('> Speaker labels renamed, consecutive turns merged, proper nouns repaired.');
out.push('> Wording is otherwise verbatim - including the speech-to-text errors, which are');
out.push('> left in rather than guessed at. The raw export is kept alongside for reference.');
out.push('');
for (const note of cfg.notes ?? []) out.push(`> ${note}`);
if (cfg.notes?.length) out.push('');
out.push('---');
out.push('');

for (const part of parts) {
  if (part.label) {
    out.push(`## ${part.label}`);
    out.push('');
    out.push(`*Raw file: \`${part.file}\`*`);
    out.push('');
  }
  for (const turn of part.turns) {
    const stamp = turn.time ? ` · ${turn.time}` : '';
    out.push(`### ${nameFor(turn.label)}${stamp}`);
    out.push('');
    for (const para of turn.paras) out.push(applyFixes(para), '');
  }
}

writeFileSync(outPath, out.join('\n').replace(/\n{3,}/g, '\n\n'), 'utf8');

// --- splice the same turns into minutes.html -------------------------------
// minutes.html carries a Transcript tab. Rather than maintain the turns in two
// places, they are generated here and spliced between the marker comments, so a
// re-run after fixing a speaker map or a term updates both files.
const START = '<!-- TRANSCRIPT:START -->';
const END = '<!-- TRANSCRIPT:END -->';
const htmlPath = join(dir, flag('html', 'minutes.html'));

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

let spliced = false;
if (existsSync(htmlPath)) {
  const html = readFileSync(htmlPath, 'utf8');
  const a = html.indexOf(START);
  const b = html.indexOf(END);
  if (a !== -1 && b > a) {
    const chunks = [];
    for (const part of parts) {
      if (part.label) chunks.push(`    <h3 class="part">${esc(part.label)}</h3>`);
      for (const turn of part.turns) {
        const name = nameFor(turn.label);
        const body = turn.paras.map((p) => `      <p>${esc(applyFixes(p))}</p>`).join('\n');
        const stamp = turn.time ? `<time>${esc(turn.time)}</time>` : '';
        chunks.push(
          `    <article class="turn" data-speaker="${esc(name)}">\n` +
          `      <h4><span class="sp sp-${slug(name)}">${esc(name)}</span>${stamp}</h4>\n${body}\n    </article>`
        );
      }
    }
    writeFileSync(
      htmlPath,
      `${html.slice(0, a + START.length)}\n${chunks.join('\n')}\n    ${html.slice(b)}`,
      'utf8'
    );
    spliced = true;
  }
}

// --- report ------------------------------------------------------------------
const allTurns = parts.flatMap((p) => p.turns);
const speakerCounts = allTurns.reduce((acc, t) => {
  const n = nameFor(t.label);
  acc[n] = (acc[n] ?? 0) + 1;
  return acc;
}, {});

console.log(`Wrote ${outPath}`);
console.log(spliced ? `Spliced ${allTurns.length} turns into ${htmlPath}` : `No transcript markers in ${htmlPath} - skipped`);
for (const p of parts) console.log(`  ${p.file}: ${p.rawCount} raw turns -> ${p.turns.length} merged`);
console.log(`  ${fixes.length} term fixes applied`);
for (const [name, n] of Object.entries(speakerCounts).sort((a, b) => b[1] - a[1])) {
  console.log(`  ${String(n).padStart(4)}  ${name}`);
}
