# Meetings

Transcripts and minutes from calls between Annie and Vincent about the business.

Most rows in `annie-design-plan.md` trace back to something said once, on a call. This
folder is where that gets written down.

## Layout

One folder per meeting, `YYYY-MM-DD-slug`, where the slug is the venue or the purpose
rather than the topic. Topics change; where it happened does not.

```
meetings/
  scripts/clean-transcript.mjs      the cleaner
  2026-09-03-google-meet-annie-vincent/
    transcript-raw.txt              original export, never edited
    meeting.json                    metadata, speaker map, term fixes
    transcript.md                   generated - named speakers, merged turns
    minutes.md                      the written record
    minutes.html                    self-contained, illustrated, two tabs (when built)
```

A meeting recorded in more than one take keeps every raw file and lists them in
`meeting.json` under `sources`; the cleaner joins them in order under part headings.

## Running it

The workflow is a skill. In any session:

```
/meeting-notes
```

then hand over the transcript - a file path, a Google Doc link, or a recording. The skill
covers getting the text out, confirming who is who, cleaning, writing the minutes, building
the HTML, and updating the plan and trackers.

To regenerate after editing a speaker map or a term fix:

```bash
node meetings/scripts/clean-transcript.mjs meetings/2026-09-03-google-meet-annie-vincent
```

That rewrites `transcript.md` and splices the same turns into the Transcript tab of
`minutes.html` if one exists, so the two can never disagree. It is idempotent. The script
only parses, renames, merges consecutive turns and repairs proper nouns. It never rewrites
what anyone said, and it never touches the raw export.

The cleaner reads three export formats: `Speaker 1   00:42` (timestamped), `[Speaker 1]`
(phone voice-memo apps), and `Annie Tanampai: text` (Google Meet, named speakers with a
standalone `HH:MM:SS` line every minute or so). For the Meet format the `speakers` keys in
`meeting.json` are the exported names.

## Chat threads

A WhatsApp thread that changes the plan is ingested the same way as a call, minus the
cleaner: the export goes in the meeting folder as `chat-raw.md` (gitignored, D20), the
minutes are written from it, and the rows land in Section 7. The slug is the channel and
the purpose, e.g. `2026-09-10-whatsapp-app-pivot`.

## Conventions

- **The raw export is the record.** Everything else is derived and can be rebuilt.
- **Attribution is only as good as the export.** Google Meet names speakers by account, so
  the map is trivial; a phone recording is not, and the map is confirmed with Vincent
  before a single name is written. Voices that cannot be resolved get `speakerDefault`.
- **Transcription errors are left in.** Proper nouns are repaired from a per-meeting
  dictionary because those are unambiguous. Garbled prose stays garbled.
- **A meeting authorises notes, not edits to canon.** Something said on a call that
  contradicts the source of truth becomes a `Q` row addressed to whoever can rule on it.
  It does not change the source of truth (D11).
- **Discretion.** Family arrangements, anyone's finances, capacity or temperament: it stays
  in the transcript and is not summarised in the minutes. Keep the operational half, drop
  the appraisal, and say in one line that material was left out.
- **The meeting is not processed until the plan reflects it.** Decisions, actions and
  questions go into `annie-design-plan.md` Section 7 with real D/T/Q ids, each referencing
  the meeting folder.

## Contents

| Date | Meeting | Decisions |
| --- | --- | --- |
| 2026-09-03 | [Google Meet - is there a business here, and how would it work](2026-09-03-google-meet-annie-vincent/minutes.md) | D1-D8 |
| 2026-09-10 | [WhatsApp thread - from proposals to a product](2026-09-10-whatsapp-app-pivot/minutes.md) | D16-D19 |
