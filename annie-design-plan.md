# Annie Tanampai Design - plan and trackers

The HOW, WHEN and WHO. What the business is lives in
`docs/annie-design-source-of-truth.md`. Section 7 is the living state of the project and
feeds `board.html`.

## 1. Where we are

Started 2026-09-03 on a Google Meet between Annie and Vincent
([minutes](meetings/2026-09-03-google-meet-annie-vincent/minutes.md)). Outcome: go ahead,
start small, build the whole workflow around one pilot property before touching a second.
Annie picked the pilot on 2026-09-08 (Big Blue House, Bangkok). Repo set up 2026-09-09.

## 2. Phases

**Phase 0 - the pilot (now to end of October 2026).** One property, end to end: data pack,
audit, before/after images that Annie is happy with, a proposal document, a dry-run pitch.
Exit: Annie looks at the generated proposal for Big Blue House and says she would send it.

**Phase 1 - first ten happy customers (November 2026 to February 2027).** Annie is in
Thailand from 2026-11-01 for November and December, next to Vincent, which is the window to
iterate in person. Lead gen on, low entry price, learn what hosts actually pay for. Exit:
ten paying clients, or a clear reason there will not be.

**Phase 2 - upmarket and recurring (2027).** Higher-end hosts, the marketing upsell,
possibly sourcing partnerships. Not planned in detail; do not plan it until Phase 1 says
something.

## 3. Workstreams

| # | Workstream | Owner | What done looks like |
| --- | --- | --- | --- |
| A | Offer and pricing | Annie | Tiers, prices, boundary written in the source of truth (Q2, Q4, T9) |
| B | Audit + image pipeline | Vincent | Listing photos in, consistent on-style before/after out (T3, T5, Q5) |
| C | Proposal engine | Vincent | Template plus generator producing the D4 structure from a listing URL (T4) |
| D | Lead generation | Vincent | Sources found, contactable hosts collected outside Airbnb, outreach channel chosen (T6, Q8) |
| E | Credibility | Annie | A page that proves she can do this, using the Heritage listings and her own (T7) |
| F | Knowledge base and tracking | Vincent | This repo stays true; board regenerated on every change (T8) |

## 4. Timeline anchors

- 2026-09-03 kickoff call. 2026-09-08 pilot chosen. 2026-09-09 repo.
- 2026-11-01 Annie arrives in Thailand; November and December in Chiang Mai with Vincent.
- January and February 2027 Annie in Central America. Back in Belgium by April 2027.

## 5. Technical reference

Verified 2026-09-09.

- **Proposal generator** `generator/`: Python 3.12, requests, jinja2. Run
  `python generator/run.py leads/<id>.json --pdf`. Lead schema in `generator/schema/`.
- **Listing scrape**: plain GET of the Airbnb room page; the listing state is embedded as
  JSON in `data-deferred-state-0`. Photos carry Airbnb's room labels. Nightly price is
  loaded client-side and is recorded by hand.
- **PDF**: headless Edge at `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`.
- **Image stage**: stub. No model, no key. Contract in `generator/images.py`.
- **Board**: `tools/board.py` (vendored from vinnycorp/dev-updates-action), theme in
  `tools/board-theme.json`.

## 6. Backlog ideas (not tracked as tasks)

- Competitor revenue projection inside the audit, to create urgency (Q3 first).
- On-brand proposals: scrape the host's colours, logo, fonts into the document.
- Vetted furniture sourcing (Alibaba or local) as a later add-on.
- Website audit as a second product if hosts have their own sites.

## 7. Trackers

> These three lists are the machine-readable state of the project. They feed `board.html`. Each row is one bullet wrapped in backticks, fields separated by ` | `. **Append-only, never delete a row.** Flip status in place and append the outcome / answer after a `→` separator. Do not write `→` or `->` as prose inside a description. Never reuse a retired ID. Lead each row with a short, self-sufficient headline; a leading `[P]` marks a genuine priority.

### 7.1 Open questions

Format: `Q{id} | addressee | status | date opened | question (+ answer inline after → when answered)`. Statuses: `open`, `answered`.

- `Q1 | Annie | open | 2026-09-09 | What is the business called? Annie Tanampai Design is a placeholder in every file, the board, and the repo. Needed before any website or proposal template carries a name (T7, T4).`
- `Q2 | Annie | open | 2026-09-03 | [P] How is the offer structured: project-based tiers, a recurring package, or both? Annie's opening sketch was one room virtually revamped for about USD 100 and three hours; Vincent pushed toward recurring value so cash flow does not depend on replacing one-off clients. Annie prefers project-based to start. T9 drafts the answer. See meetings/2026-09-03-google-meet-annie-vincent.`
- `Q3 | Vincent | open | 2026-09-03 | Can a competitor comparison be built from public data with no Airbnb API? The idea is to show a host what better-looking nearby listings earn, to create urgency. Depends entirely on what data can be read from listing pages. Try on the pilot's four competitors first.`
- `Q4 | Annie | open | 2026-09-03 | Is the 30-minute consultation free or paid? Vincent's view: if the proposal engine makes leads cheap, take the calls free and sell the package on the call.`
- `Q5 | Vincent | open | 2026-09-03 | Which image model and prompt set turn a host's photo into Annie's style consistently? Candidates named on the call: Seedream, Grok image, OpenAI. Answered by the T3 R&D, not by opinion.`
- `Q6 | Vincent | answered | 2026-09-08 | Did Annie pick the right pilot property, and is her data doc enough? Annie asked this on WhatsApp 2026-09-08 and again 2026-09-09. Vincent's session assessment is in pilot/big-blue-house/README.md; Vincent to confirm to Annie (T12). → Answered 2026-09-09 on WhatsApp: yes, stay on this host and finish the whole proposal generator for him before looking at other leads (D12). The doc needs the items listed in the pilot README, plus the host's Facebook posts (T15).`
- `Q9 | Annie | open | 2026-09-09 | Is Big Blue House a hostel or a whole house? Annie described the host as doing a hostel, which was not what she had in mind; the Airbnb listing read on 2026-09-09 says entire two-storey home, two bedrooms, four guests. Either the host runs other hostel-style listings or the description is off. Check the host's other listings when T15 lands.`
- `Q7 | Annie | open | 2026-09-09 | What does good look like, concretely? The pipeline needs 10 to 20 reference images of the target style (Indochine vintage / modernism, or whatever Annie defines) before any model can be judged. T5 collects them.`
- `Q8 | Vincent | open | 2026-09-03 | Which outreach channel is safe to automate? Facebook DMs via API, email, and WhatsApp were named. Facebook automation carries account risk; needs checking before building on it.`

### 7.2 Action items

Format: `T{id} | owner | status | date opened | description (+ outcome inline after → when done)`. Statuses: `open`, `in_progress`, `blocked`, `done`. For `blocked`, append the blocker in parentheses.

- `T1 | Annie | done | 2026-09-03 | Pick one pilot Airbnb in Bangkok, download its photos and profile, and list its competitors. From the 2026-09-03 call. → Done 2026-09-08: Big Blue House (Bang Kho Laem) plus four competitor listings in a Google Doc. Photos not yet downloaded; that moved to T2.`
- `T2 | Annie | open | 2026-09-09 | [P] Complete the pilot data pack for Big Blue House. The checklist is in pilot/big-blue-house/README.md: all 19 listing photos saved locally, description and amenities copied, host profile, per-competitor price, rating and review count, and Annie's own notes on what is wrong with each photo. Blocks T3.`
- `T3 | Vincent | in_progress | 2026-09-03 | Build v0 of the before/after image pipeline on the pilot photos. Trial at least two models and a handful of prompts, keep a before/after sheet Annie can react to, iterate on her feedback until outputs are consistently on style. Needs T2 and T5. On 2026-09-09, compared one built-in image-tool sample with Seedream 5.0 Pro using the same original living-room JPEG and exact prompt. Seedream returned in 93 seconds at reported USD 0.045; local comparison and provenance are in pipeline/output/big-blue-house/chat-trial/. Preliminary visual preference: Seedream for source fidelity, built-in for polished lighting. Q5 remains open pending Annie and more trials.`
- `T4 | Vincent | in_progress | 2026-09-03 | Draft the proposal template in the D4 structure and generate the first one for Big Blue House. Needs T3 output and a name (Q1) or a neutral placeholder. First draft generated 2026-09-09 at pilot/big-blue-house/proposal/ with the image stage stubbed and placeholder notes; stays in progress until Annie's notes (T2), her copy (T14) and real after-images (T3) are in.`
- `T5 | Annie | open | 2026-09-09 | [P] Assemble a reference library of 10 to 20 images that define the target style, with one line each on why. Can be Annie's own Airbnb, Heritage rooms, or found images. Commit to pilot/reference-style/ once she confirms they may be in the repo. Answers Q7.`
- `T6 | Vincent | open | 2026-09-03 | Research lead sources: Facebook host groups, host websites linking to Airbnb, Marketplace profiles with contact details. Deliver a list of sources and what each exposes, before any scraping is built. Feeds Q8.`
- `T7 | Annie | open | 2026-09-03 | Set up a simple credibility page: who Annie is, the Heritage House & Garden listings as proof (Superhost, multiple listings), her own listing, a way to book the call. Blocked on the name (Q1) only for the domain; the content can start now.`
- `T8 | Vincent | done | 2026-09-09 | Set up the repo: agent contract, source of truth, plan with trackers, meetings folder with the cleaner, first meeting processed, board vendored and rendered, pilot folder scaffolded. → Done 2026-09-09, vinnycorp/annie-design private. Digest workflow deliberately not added (D9).`
- `T9 | Annie | open | 2026-09-09 | Draft the offer tiers: what is in each, what it costs, how many hours it takes, where it stops. One page. Vincent reviews. Answers Q2.`
- `T10 | Vincent | open | 2026-09-03 | Walk Annie through image generation on a screen share so she can run the remix herself on a random Bangkok listing. Annie asked for this on the call. Best done once T3 has a working prompt.`
- `T11 | Vincent | done | 2026-09-09 | Give Annie access to the tracker: add her as a collaborator on the repo, or send her board.html after each update if she does not want GitHub. → Done 2026-09-09: Annie invited to the GitHub repo; she said she will read it before sending the host data.`
- `T12 | Vincent | done | 2026-09-09 | Reply to Annie's 2026-09-09 WhatsApp question about the data doc, pointing her at the checklist in pilot/big-blue-house/README.md and the assessment there. Closes Q6 from her side. → Sent 2026-09-09. Annie will read the repo first and send the host's data and links on 2026-09-10 (T15).`
- `T13 | Annie | open | 2026-09-09 | Brand basics once the name exists: a palette, one display font, one text font, a wordmark. tools/board-theme.json carries a placeholder until then.`
- `T14 | Annie | open | 2026-09-09 | Write three example sentences in the voice the outreach should have, and three things it must never sound like. Goes in the source of truth section 9. Needed before any outreach copy is drafted.`
- `T15 | Annie | open | 2026-09-09 | [P] Send Vincent everything on the Big Blue House host: links to his Facebook posts in the Airbnb Thailand pages, any other social posts, discounts offered, and the rest of the pilot checklist. Annie said she will send it 2026-09-10. Feeds T16 and T4.`
- `T16 | Vincent | in_progress | 2026-09-09 | Build the lead profile for the pilot host by hand, as the template the AI will repeat: contact profile first (name, where found, what they post, signals of struggling), then property info and photos. This is the first stage of the lead-gen scan and the input the proposal generator reads (D13). Started the evening of 2026-09-09. Schema and the pilot's profile exist (generator/schema, leads/big-blue-house.json); contact channels, voice and post links wait on T15.`
- `T17 | Vincent | open | 2026-09-09 | Wire the competitor block into the proposal: a small like-for-like table (price, rating, reviews, hero photo) once Annie records the numbers in T2. Depends on Q3 only for the revenue angle; the plain comparison needs no API.`
- `T18 | Annie | open | 2026-09-09 | Review the first generated proposal (pilot/big-blue-house/proposal/proposal.pdf) and mark up what is wrong: the copy in generator/annie.json, the audit notes, the tiers. Her corrections replace the placeholders.`

### 7.3 Decisions log

Format: `D{id} | YYYY-MM-DD | decision + rationale`. Lead with the why. Reversals get a new D-row referencing the original.

- `D1 | 2026-09-03 | Go ahead with the business. The pain is real and visible (low bookings, wrong guests, dated listings), the host's and Annie's interests are aligned because better design is a sales investment, and AI makes audits and proposals cheap enough that a low-ticket entry offer can work. meetings/2026-09-03-google-meet-annie-vincent.`
- `D2 | 2026-09-03 | Start small in Bangkok with local independent hosts, not the high-end segment and not absentee multi-condo investors. Annie wants to test her skills and the workflow first; ten happy customers is the signal to move upmarket.`
- `D3 | 2026-09-03 | Lead generation and proposal generation are automated, and outreach happens outside Airbnb. Airbnb messaging is spam-filtered and off limits; Facebook host groups, email and WhatsApp are the channels. Annie's time goes into the design work, not into finding and pitching clients.`
- `D4 | 2026-09-03 | The proposal has a fixed structure: who Annie is, the offer, an audit of the host's property naming pain points, the solution, the benefits, before/after examples from the host's own photos, and how to book a call. Short text, visuals carry it. Personalisation is what makes a host reply.`
- `D5 | 2026-09-03 | Build the whole workflow around one real property first, then expand. Prevents building a general system before anyone knows what a good output is.`
- `D6 | 2026-09-03 | The service stops at the delivered design plan. Annie does not supervise physical execution, because she is remote and it is not valuable enough to pay for; the next product after the plan is marketing, which is digital and more aligned with what the host needs after a refresh.`
- `D7 | 2026-09-03 | Prefer hosts with multiple rooms or multiple listings. Acquisition cost is paid once and the relationship carries repeat work, which matters because the sales cycle length is unknown and entry prices are low.`
- `D8 | 2026-09-03 | Working channels are WhatsApp and Google Meet. Annie does not use Telegram or Discord.`
- `D9 | 2026-09-09 | Repo is vinnycorp/annie-design, private, with the tracker board only and no daily digest. Pre-revenue and two people; a digest would be noise. Upgrading to the dev-updates workflow later is a matter of dropping in the workflow file, since the row grammar is the same.`
- `D10 | 2026-09-09 | Other hosts' listing photos, lead lists and anything with personal data stay local and gitignored. They are copyrighted and PII; the repo holds the analysis, not the material. Annie's own reference images may be committed once she confirms.`
- `D14 | 2026-09-09 | Generator stack is Python with requests and jinja2, leads as one JSON file each in a gitignored folder, proposal as one self-contained HTML printed to PDF with headless Edge. Same tools the Heritage documents use, nothing to install, and the lead file is the single input so personalisation has one home. Image stage stubbed until a model is chosen (Q5).`
- `D11 | 2026-09-09 | Meetings produce Q rows, never edits to the source of truth. Same rule as the Heritage repo: a claim made on a call becomes a question for whoever can rule on it, and the canon only changes when they do.`
- `D12 | 2026-09-09 | Finish the entire proposal generator for the Big Blue House host and actually reach out to him before looking at any other lead. One end-to-end proof of concept beats a pile of half-collected leads, and it settles what the pipeline needs. Annie had asked whether to move on because the host runs something hostel-like rather than the apartment or home she had in mind; the answer was to stay on course. WhatsApp 2026-09-09.`
- `D13 | 2026-09-09 | The lead-gen scan starts from a contact profile, not from a listing. Build a small profile of the person (where they post, how often, discounts, review count) and then attach property info and photos. The first profile is built by hand so the AI can be shown how to repeat it. Rationale: Annie found this host through his repeated posts in Airbnb Thailand Facebook pages, which means outreach can go through Facebook and avoid Airbnb messaging, with its ban risk and no way to send a PDF. WhatsApp 2026-09-09.`

- `D15 | 2026-09-09 | Test the built-in chat image tool first, with the user's OpenRouter Seedream 5.0 Pro as fallback. One living-room concept generated and saved locally under pipeline/output/big-blue-house/chat-trial with its prompt. Exact built-in model identity is not exposed. This is an unapproved style trial; Q5 stays open and the standalone generator image stage remains a stub.`
