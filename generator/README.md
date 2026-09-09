# Proposal generator

Turns one lead profile into one proposal. Built on the pilot (D5, D12) so that the manual
first pass is also the template the automation repeats (D13).

```
lead file  ─►  scrape_listing  ─►  audit  ─►  images (stub)  ─►  render  ─►  proposal.html / .pdf
leads/<id>.json                                                              pilot/<id>/proposal/
```

## Run it

```bash
python generator/run.py leads/big-blue-house.json --pdf
```

Options: `--rescrape` fetches the listing again (and `--photos DIR` downloads the photos),
`--out DIR` changes where the proposal lands.

Scrape a listing on its own:

```bash
python generator/scrape_listing.py https://www.airbnb.com/rooms/<id> --out listing.json --photos pilot/<slug>/photos
```

## The pieces

| File | Does | Depends on |
| --- | --- | --- |
| `schema/lead.schema.json` | Defines a lead profile: contact first, then properties, notes, competitors, design brief, outreach, provenance. | |
| `scrape_listing.py` | Airbnb room URL to structured JSON with room-labelled photos. Plain GET, no browser. Price is not on the page; record it by hand. | requests |
| `audit.py` | Findings from listing facts plus Annie's per-photo notes. Never invents a finding. | |
| `images.py` | **Stub.** Picks one photo per room and returns before/after pairs with `after: null`. The contract is documented in the file; a real model goes in `_generate_one`. | T3, T5, Q5 |
| `render.py` | Builds every personalised sentence from the lead, renders `templates/proposal.html`, embeds images as base64, prints to PDF with headless Edge. | jinja2 |
| `annie.json` | Annie's side: bio, offer, tiers, benefits, call to action. Same for every lead. Placeholder copy until T14 and Q1. | |
| `run.py` | Orchestrates the above and advances the lead's `status`. | |

## Where things live

- `leads/` is gitignored (D10). It holds real people. `generator/examples/lead.example.json`
  is the redacted shape to copy from.
- `pilot/<id>/photos/` is gitignored: other hosts' photos.
- `pipeline/output/` is gitignored: generated images until Annie approves them.
- `pilot/<id>/proposal/` is committed once a proposal is worth keeping; the HTML is
  self-contained so it can be sent as a file or printed.

## What makes a proposal personal

Everything in the lead file that the template reads, in order of impact:

1. `contact.found_via.name`: "I came across X in the Airbnb Thailand group" is the sentence
   that proves a human looked.
2. `contact.signals`: the discounting and no-reviews facts become the audit's opening.
3. `annie_notes`: one line per photo, and the audit is only as good as these.
4. `design_brief.direction`, `keep`, `priorities`: the solution section.
5. `outreach.hooks`: anything specific to mention (their post, their other listing).
6. `contact.brand.colors`: level two, not yet wired into the template.

## Known gaps

- Image stage is a stub. The proposal shows "after image pending" placeholders.
- No LLM in the loop yet. Copy is assembled deterministically from the lead file, which
  is the right default; an optional polish pass can be added once the voice exists (T14).
- Competitor comparison (Q3) is recorded in the lead file but not rendered.
- PDF print does not embed fonts. Fine for a draft; fix when the brand exists (T13).
