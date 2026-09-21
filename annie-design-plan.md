# Annie Tanampai Design - plan and trackers

The HOW, WHEN and WHO. What the business is lives in
`docs/annie-design-source-of-truth.md`. Section 7 is the living state of the project and
feeds `board.html`.

## 1. Where we are

Started 2026-09-03 on a Google Meet between Annie and Vincent
([minutes](meetings/2026-09-03-google-meet-annie-vincent/minutes.md)) as a consulting offer
with an automated proposal engine. Annie picked the pilot on 2026-09-08 (Big Blue House,
Bangkok); repo and generator v0 on 2026-09-09. On 2026-09-10 the business pivoted to a
localised virtual interior-design web app with consulting as tier two (D16,
[minutes](meetings/2026-09-10-whatsapp-app-pivot/minutes.md)). Annie benchmarked four
existing apps by 2026-09-12 (`docs/app-benchmark-2026-09-12.md`). Next: product brief and
MVP scope (T20, T21), vendor shortlist (T23), style set (Q13).

## 2. Phases

Revised 2026-09-14 for the pivot (D16). The pre-pivot phases are in the git history.

**Phase 0 - define the product (September 2026).** Product brief from Annie's benchmark,
MVP scope, the style set with reference images, a vendor shortlist, one vendor's
catalogue ingested as a proof, and a settled image model. Exit: a one-page MVP spec both
agree on, and one restyled Big Blue House room built from real catalogue products.

**Phase 1 - MVP in the test market (October 2026 to February 2027).** Build the web app,
put it in front of the pilot host and other Bangkok hosts, learn what they use and what
they would pay for. Annie is in Thailand from 2026-11-01 for November and December, next
to Vincent, which is the window to build and test in person. Exit: ten hosts who used it
and told us something, or a clear reason there will not be.

**Phase 2 - monetise and widen (2027).** Choose the revenue model from what Phase 1 showed
(Q10), open to the wider Thai market, vendor partnerships. Not planned in detail until
Phase 1 says something.

## 3. Workstreams

| # | Workstream | Owner | What done looks like |
| --- | --- | --- | --- |
| A | Offer and pricing | Annie | Tiers, prices, boundary written in the source of truth (Q2, Q4, T9) |
| B | Audit + image pipeline | Vincent | Listing photos in, consistent on-style before/after out (T3, T5, Q5) |
| C | Proposal engine | Vincent | Template plus generator producing the D4 structure from a listing URL (T4) |
| D | Lead generation | Vincent | Sources found, contactable hosts collected outside Airbnb, outreach channel chosen (T6, Q8) |
| E | Credibility | Annie | A page that proves she can do this, using the Heritage listings and her own (T7) |
| F | Knowledge base and tracking | Vincent | This repo stays true; board regenerated on every change (T8) |
| G | Product: the web app | Vincent, Annie | Brief, MVP scope, then a working web app hosts can use (T20, T21) |
| H | Vendor catalogue | Annie, Vincent | Vendor shortlist, one catalogue ingested, products labelled in outputs (T22, T23) |
| I | Style set | Annie | Five or six styles with reference images the model can be judged against (T5, Q13) |

Workstreams C and D (proposal engine, lead generation) continue only as far as Q11 says.

## 4. Timeline anchors

- 2026-09-03 kickoff call. 2026-09-08 pilot chosen. 2026-09-09 repo and generator v0.
- 2026-09-10 pivot to the app (D16). 2026-09-12 Annie's benchmark delivered.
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
- **Image stage (generator)**: stub. Contract in `generator/images.py`.
- **Web app** `app/`: Next.js 16 (App Router, Turbopack), Tailwind 4, TypeScript. Run
  `npm run dev --prefix app`. Strings in `app/src/messages/`, styles in
  `app/src/lib/styles.ts`, image call in `app/src/lib/openrouter.ts` (model from
  `IMAGE_MODEL`, default Seedream 5.0 Pro), Neon client in `app/src/lib/db.ts`, schema in
  `app/db/schema.sql`. Vercel project `vinnycorp/annie-design`, root directory `app/` when
  deployed from that folder with the CLI; production aliases
  annie-design-vinnycorp.vercel.app and annie-design-beta.vercel.app. Deployment
  protection on (Q18). Verified 2026-09-14.
- **Board**: `tools/board.py` (vendored from vinnycorp/dev-updates-action), theme in
  `tools/board-theme.json`.

## 6. Backlog ideas (not tracked as tasks)

- Public before/after gallery in the app, as Remodel AI has; a distribution channel in itself.
- B2B: vendors paying to be listed once the app has users (Vincent, 2026-09-10).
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
- `Q5 | Vincent | open | 2026-09-03 | Which image model and prompt set turn a host's photo into Annie's style consistently? Candidates named on the call: Seedream, Grok image, OpenAI. Answered by the T3 R&D, not by opinion. Narrowed 2026-09-14 (D26): the fan-out is Seedream 5.0 Pro against OpenAI image 2.5, judged on fidelity to the room first.`
- `Q6 | Vincent | answered | 2026-09-08 | Did Annie pick the right pilot property, and is her data doc enough? Annie asked this on WhatsApp 2026-09-08 and again 2026-09-09. Vincent's session assessment is in pilot/big-blue-house/README.md; Vincent to confirm to Annie (T12). → Answered 2026-09-09 on WhatsApp: yes, stay on this host and finish the whole proposal generator for him before looking at other leads (D12). The doc needs the items listed in the pilot README, plus the host's Facebook posts (T15).`
- `Q9 | Annie | open | 2026-09-09 | Is Big Blue House a hostel or a whole house? Annie described the host as doing a hostel, which was not what she had in mind; the Airbnb listing read on 2026-09-09 says entire two-storey home, two bedrooms, four guests. Either the host runs other hostel-style listings or the description is off. Check the host's other listings when T15 lands.`
- `Q7 | Annie | open | 2026-09-09 | What does good look like, concretely? The pipeline needs 10 to 20 reference images of the target style (Indochine vintage / modernism, or whatever Annie defines) before any model can be judged. T5 collects them.`
- `Q8 | Vincent | open | 2026-09-03 | Which outreach channel is safe to automate? Facebook DMs via API, email, and WhatsApp were named. Facebook automation carries account risk; needs checking before building on it.`
- `Q10 | Annie, Vincent | open | 2026-09-10 | Which revenue model does the app lead with? Candidates: usage fees with a limited free tier (each image costs cents), vendor affiliate commissions (feasibility unknown), ads at volume, vendors paying to be listed once there is distribution. Annie likes ad-supported free use after seeing DecorAI. Decide from Phase 1 evidence, not before. meetings/2026-09-10-whatsapp-app-pivot.`
- `Q11 | Vincent | answered | 2026-09-14 | After the pivot, does the proposal generator and the D12 outreach to the pilot host continue as planned, or does the pilot host become the first app tester instead? Vincent said on 2026-09-10 that hosts remain the test market and that the app itself is the pitch. T4, T16, T17 and T18 wait on this. → Both, in order (D21): build the MVP first (backend plus a rough front end), then send the pilot host the proposal, built from the app's real output, to gauge interest and traction. He is the first app tester in the sense that we are testing whether there is enough value for someone to pay. T4, T16, T17, T18 resume after the MVP.`
- `Q12 | Vincent | answered | 2026-09-14 | Should Annie connect Codex to GitHub? She asked on 2026-09-14 at 21:59 and it was unanswered at export. If yes, T24 sets her up. → Yes. Vincent will instruct her shortly (T24).`
- `Q13 | Annie | answered | 2026-09-10 | Which five or six styles does the app ship with? Annie said five or six designs without naming them. Each needs a name, a one-line definition and reference images (T5). Indochine vintage and modernism are the two she has used for her own place. → Answered 2026-09-21: Dopamine Decor, Indochine Vintage, Japandi, Tropical Brutalism, Modern Minimalism and Tropical Bohemian. Definitions are in docs/style-guide.md; T5 remains open for the full reference library.`
- `Q14 | Vincent | answered | 2026-09-14 | Is ingesting vendor catalogues (Mr. DIY, BoConcept, Index Living Mall, Podium) permitted and feasible? Check each site's terms and whether product data is reachable before T22 builds on it. → Yes, scrape what is needed (D25): every product links back to the vendor's own site and product page, so the app sends them traffic. Feasibility per site is still checked in T22.`
- `Q15 | Annie | answered | 2026-09-14 | Who owns the accounts: Vercel, Neon, OpenRouter, the domain, and later payments? The brief recommends Annie's own accounts with Vincent as a team member, so the business is hers from day one. Needs her to create them; Vincent can walk her through it alongside T24. → Answered 2026-09-14: Vincent owns the Vercel account for now, scope vinnycorp as usual; Neon and OpenRouter likewise under Vincent until Annie sets up her own. Revisit when the business has a name and a bank account.`
- `Q16 | Annie | answered | 2026-09-14 | Which vendor goes first for the catalogue (T22)? Recommendation in the brief: the one with the most products in the budget range and the cleanest website to ingest. Annie's shortlist (T23) decides. → Answered 2026-09-14: go with the brief's rule applied to Annie's shortlist, the vendor with the most budget-range products and the cleanest site to ingest. Vincent picks once T23 lands.`
- `Q17 | Annie | answered | 2026-09-14 | What is the app called, and on what domain? Separate from Q1 (the business name) only if Annie wants them to differ. The app can be built nameless but cannot be shown to the pilot host without one. → Answered 2026-09-14: no name or domain yet, still deciding. Use the placeholder Annie Design in the app until then; a real name is still needed before the pilot host sees it.`
- `Q18 | Vincent | open | 2026-09-14 | Turn off Vercel deployment protection on annie-design so Annie and, later, the pilot host can open the preview without a Vercel login? It is on by default and the session did not change it. Vercel dashboard, project Settings, Deployment Protection, or keep it on and add Annie to the vinnycorp team.`

### 7.2 Action items

Format: `T{id} | owner | status | date opened | description (+ outcome inline after → when done)`. Statuses: `open`, `in_progress`, `blocked`, `done`. For `blocked`, append the blocker in parentheses.

- `T1 | Annie | done | 2026-09-03 | Pick one pilot Airbnb in Bangkok, download its photos and profile, and list its competitors. From the 2026-09-03 call. → Done 2026-09-08: Big Blue House (Bang Kho Laem) plus four competitor listings in a Google Doc. Photos not yet downloaded; that moved to T2.`
- `T2 | Annie | open | 2026-09-09 | [P] Complete the pilot data pack for Big Blue House. The checklist is in pilot/big-blue-house/README.md: all 19 listing photos saved locally, description and amenities copied, host profile, per-competitor price, rating and review count, and Annie's own notes on what is wrong with each photo. Blocks T3.`
- `T3 | Vincent | in_progress | 2026-09-03 | Build v0 of the before/after image pipeline on the pilot photos. Trial at least two models and a handful of prompts, keep a before/after sheet Annie can react to, iterate on her feedback until outputs are consistently on style. Needs T2 and T5. On 2026-09-09, compared one built-in image-tool sample with Seedream 5.0 Pro using the same original living-room JPEG and exact prompt. Seedream returned in 93 seconds at reported USD 0.045; local comparison and provenance are in pipeline/output/big-blue-house/chat-trial/. Preliminary visual preference: Seedream for source fidelity, built-in for polished lighting. Q5 remains open pending Annie and more trials. Reframed 2026-09-14: fan out Seedream 5.0 Pro and OpenAI image 2.5 on three pilot photos (living room 01, bedroom 08, kitchen 05) with the same prompt, score each output on whether the room is still recognisable, then on beauty; the winner feeds T22.`
- `T4 | Vincent | in_progress | 2026-09-03 | Draft the proposal template in the D4 structure and generate the first one for Big Blue House. Needs T3 output and a name (Q1) or a neutral placeholder. First draft generated 2026-09-09 at pilot/big-blue-house/proposal/ with the image stage stubbed and placeholder notes; stays in progress until Annie's notes (T2), her copy (T14) and real after-images (T3) are in.`
- `T5 | Annie | open | 2026-09-09 | [P] Assemble a reference library of 10 to 20 images that define the target style, with one line each on why. Can be Annie's own Airbnb, Heritage rooms, or found images. Commit to pilot/reference-style/ once she confirms they may be in the repo. Answers Q7. Scope widened 2026-09-14: this is now the app's style set (Q13), so group the images by style, five or six styles, each with a name and a one-line definition.`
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
- `T18 | Annie | open | 2026-09-09 | Review the first generated proposal (pilot/big-blue-house/proposal/proposal.pdf) and mark up what is wrong: the copy in generator/annie.json, the audit notes, the tiers. Her corrections replace the placeholders. Paused 2026-09-14 pending Q11.`
- `T19 | Annie | done | 2026-09-10 | Benchmark existing AI interior-design apps as a real user: onboarding, pricing, free tier, experience, interface, what to copy, what they get wrong, with screenshots. Assigned by Vincent 2026-09-10. → Done 2026-09-12: Remodel AI, Remodeled AI, RoomGPT and DecorAI tested with the Big Blue House dining photo; comparison doc and screenshot folder delivered; summarised in docs/app-benchmark-2026-09-12.md. Headline: only one app has sourcing and it is not localised; three of four lose the original room.`
- `T20 | Vincent | done | 2026-09-12 | [P] Turn Annie's benchmark into a product brief for the web app: what to copy, what to beat, what high-end and tasteful means here, the user journey from upload to shopping list. Vincent said he would work on it the weekend of 2026-09-12. Feeds T21. → Draft 1 written 2026-09-14 at docs/product-brief.md. Annie to edit; it is hers as much as Vincent's.`
- `T21 | Vincent | done | 2026-09-14 | [P] Write the MVP scope on one page: upload, style choice, generation, product labelling, save and share, free-tier limit, nothing else. Both sign off before any code. Needs T20 and Q13. Proposed scope is section 5 of docs/product-brief.md; stays in progress until Annie signs off. → Signed off 2026-09-21: six styles, small achievable changes, connected Shop the room hotspots and cards, a first-market local catalogue starting with HomePro subject to feasibility, Thai and English first, and scalable localisation. D27 records the decision.`
- `T22 | Vincent | in_progress | 2026-09-14 | Prototype the vendor catalogue pipeline on one vendor: ingest its products into a database, tag them by style and room, and generate one Big Blue House room using only those products, labelled with product and source. Needs T23 and Q14. → 2026-09-21: first browser-only Shop the room visual added at app/src/app/demo using Annie's generated Indochine after-image and three HomePro-linked illustrative hotspots; database ingestion, systematic tagging and fidelity testing remain.`
- `T23 | Annie | done | 2026-09-14 | [P] Shortlist the vendors for the catalogue: name, website or catalogue URL, price range, which styles they serve, why they are on the list. Start with the four she named (Mr. DIY, BoConcept, Index Living Mall, Podium) and add the ones she actually buys from. → Done 2026-09-21: HomePro, Mr. DIY, IKEA, Do Home, Papaya Studio and Kamala Antique; roles and links are in docs/vendor-shortlist.md. HomePro is the first catalogue candidate, subject to T22 feasibility.`
- `T24 | Vincent | open | 2026-09-14 | Answer Q12 and, if yes, get Annie set up with Codex on the repo: access, the CLAUDE.md contract as her starting point, and how to run the generator and the board. Annie asked to be mentored through building.`
- `T25 | Vincent | done | 2026-09-14 | Update the source of truth, plan and trackers on GitHub with the pivot, as Annie asked on 2026-09-12 so she can follow her own progress. → Done 2026-09-14: this ingestion. Source of truth rewritten around the product; plan phases and workstreams revised; D16 to D20, Q10 to Q14, T19 to T25 filed.`
- `T26 | Annie | done | 2026-09-14 | Review docs/product-brief.md and edit it directly: sections 2, 4 and 6 are hers to correct, especially what high-end and tasteful means. Sign off on section 5 as the MVP scope, or say what to cut. Closes T21 from her side. → Done 2026-09-21: Annie signed off the refined brief after Vincent's technical feedback; D27 records the outcome.`
- `T27 | Vincent | done | 2026-09-14 | Scaffold the web app: Next.js on Vercel, Neon Postgres, OpenRouter for image generation (D22), Thai and English string files from the start (D24). Deploy an empty app to a preview URL before any feature. Q15 answered: create under Vincent's Vercel, scope vinnycorp, with the placeholder name Annie Design (Q17). → Done 2026-09-14: app/ scaffolded (Next.js 16, Tailwind, TypeScript), en.json and th.json strings with a cookie locale switch, placeholder style set, OpenRouter image route mirroring the trial payload with the model as an env var, Neon client and draft schema, health endpoint. Builds and lints clean. Vercel project vinnycorp/annie-design created and deployed; aliases annie-design-vinnycorp.vercel.app and annie-design-beta.vercel.app. Deployment protection is on, so only Vercel team members can open it until Vincent turns it off (Q18). No secrets set yet (T30).`
- `T28 | Annie | open | 2026-09-14 | Translate the app's UI strings into Thai as they are written, and review the English for tone. Starts once T27 has a strings file; ongoing through the MVP.`
- `T29 | Vincent | open | 2026-09-14 | Wire the free tier: two generations per visitor without an account, then an email to continue (D23), rate-limited by IP, generation cost logged per image so the admin view shows spend. Part of the MVP build after T27.`
- `T30 | Vincent | open | 2026-09-14 | [P] Set the app's secrets on Vercel: OPENROUTER_API_KEY (and IMAGE_MODEL for the fan-out, DATABASE_URL once Neon exists) with vercel env add under scope vinnycorp, then redeploy and confirm /api/health shows images true. Until then /try returns the not-wired message.`
- `T31 | Vincent | open | 2026-09-14 | Create the Neon database for the app, apply app/db/schema.sql, set DATABASE_URL on Vercel. Needed by T29 (free tier and generation log). Under Vincent's Neon account for now (Q15).`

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
- `D16 | 2026-09-10 | Build a localised virtual interior-design web app, with Annie's consulting as the second-tier service and Airbnb hosts as the test market. Rationale: the first image tests showed small changes read as big improvements, but images alone risk not feeling worth paying for or reading as generic AI output; grounding every output in real local products makes it actionable, and a product scales where consulting hours do not. Web app first. Replaces the consulting-first shape of D1, keeps D2 to D7 for the test market. meetings/2026-09-10-whatsapp-app-pivot.`
- `D17 | 2026-09-10 | Localisation is the edge: Thai language and Thai vendors in baht. Such apps exist but none are localised, and the one with product sourcing points at North American and European vendors. This widens the market from Airbnb hosts to anyone in Thailand with a room, at the cost of more competition.`
- `D18 | 2026-09-10 | Products come from a catalogue pipeline, not from the model's imagination: define the vendors, ingest their sites or catalogues into a product database on a schedule, generate from that database, and label each output with the product and where to buy it. No prices shown at first, in case they scare people off. This is what makes an image a plan.`
- `D19 | 2026-09-10 | Product principle: a few affordable changes, not a renovation. Outputs must stay true to the real room and feel achievable. Annie's words: people should feel they do not have to revamp the whole house or buy expensive pieces. The benchmark confirmed fidelity to the original photo is where existing apps fail, so this is a differentiator as well as a value.`
- `D20 | 2026-09-14 | WhatsApp threads are ingested as minutes under meetings/, with the raw export kept locally and gitignored. Chats carry personal conversation that does not belong in a shared repo; the minutes keep the operational record and say what was left out, the same discretion rule as call transcripts.`
- `D21 | 2026-09-14 | Build the MVP first (backend and a rough front end), then send the pilot host the proposal built from the app's real output, to gauge interest and traction. He is the first app tester in the sense that we are testing whether the app's value is enough for someone to pay. Resolves Q11; D12 stands with the order changed.`
- `D22 | 2026-09-14 | MVP stack is Next.js on Vercel, Neon Postgres, and OpenRouter for image generation. Same stack as the Heritage booking engine, so one set of habits and deploy rituals; OpenRouter lets the image model change without a rewrite while Q5 is open.`
- `D23 | 2026-09-14 | Free tier: two generations per visitor with no sign-up, then an email address to continue. Copies the two-click onboarding Annie rated best and captures a lead before any paywall; each image costs cents, so the limit is real, and IP rate-limiting stops abuse.`
- `D24 | 2026-09-14 | Thai and English from day one. Localisation is the stated edge (D17); shipping English-only would undercut the pitch to the very hosts who are the test market. Annie translates the strings as they are written (T28).`
- `D25 | 2026-09-14 | The catalogue is scraped from vendor websites and every product links back to the vendor's own product page. Rationale: the app sends vendors traffic rather than taking it, which is the basis for affiliate and listing revenue later. The MVP ingests one vendor with real products and labels outputs with them, because the shopping list is the differentiator and a demo without it is the weakness Vincent named on 2026-09-10.`
- `D26 | 2026-09-14 | Image model selection is a two-way fan-out, Seedream 5.0 Pro against OpenAI image 2.5, on the same pilot photos and prompt, judged on fidelity to the room first and beauty second. Vincent chose to keep both in play rather than close Q5 on one trial; OpenRouter (D22) makes swapping cheap.`
- `D15 | 2026-09-09 | Test the built-in chat image tool first, with the user's OpenRouter Seedream 5.0 Pro as fallback. One living-room concept generated and saved locally under pipeline/output/big-blue-house/chat-trial with its prompt. Exact built-in model identity is not exposed. This is an unapproved style trial; Q5 stays open and the standalone generator image stage remains a stub.`
- `D27 | 2026-09-21 | MVP refinement signed off: the app's promise is small achievable changes, not renovation; it serves a connected Shop the room result with illustrative product hotspots and synced editorial cards; it is approachable, warm and editorial rather than cheap, overly luxurious, ad-heavy or visibly AI. The first implementation is Thai and English with a HomePro catalogue candidate, but the product promise is local availability in each future market, not Thai-only branding. The six styles are Dopamine Decor, Indochine Vintage, Japandi, Tropical Brutalism, Modern Minimalism and Tropical Bohemian. Controlled testing uses GPT Image 2.5 via Codex/ChatGPT subscription access; OpenRouter remains the live-app backup route. The first technical test seeds a small catalogue before a refresh job or true visual search is built.`
