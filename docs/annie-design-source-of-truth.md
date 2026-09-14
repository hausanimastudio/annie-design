# Annie Tanampai Design - source of truth

The WHAT and WHY. Facts that stay true until something changes them. The HOW and WHEN live
in `annie-design-plan.md`. Anything not yet verified is marked **(unverified)** or
**(draft)**. Last full review: 2026-09-14, after the pivot to a product (D16).

## 1. The business

**What it is building.** A localised virtual interior-design web app. A user uploads photos
of a room, picks one of a small set of styles, and gets the same room restyled with a few
achievable changes, plus a list of the products used and where to buy them from Thai
vendors. Annie's remote consulting is the second-tier service for people who want a human
plan on top (D16). Decided 2026-09-10 on WhatsApp; minutes in
`meetings/2026-09-10-whatsapp-app-pivot/`.

**Where it came from.** The business started on 2026-09-03 as a consulting offer for
Airbnb hosts with an automated audit-and-proposal engine (D1 to D7). The first image tests
showed that a few small changes read as a big improvement, and Vincent's concern that
pictures alone would not feel worth paying for led to grounding every image in real local
products, which turned the proposal engine into a product anyone can use. The pilot host
and other Airbnb hosts remain the test market, and the MVP comes before the proposal to
the pilot host (D21).

**Why it can win.** Apps of this kind exist and none are localised (D17). Thai language and
Thai products in baht are the edge, and a benchmark of four apps (see
`app-benchmark-2026-09-12.md`) found that three of them ignore the original photo and the
one with product sourcing points to North American and European vendors.

**Product principle (D19).** A few affordable changes, not a renovation. Outputs stay true to
the real room and every suggested piece is something the user can actually buy nearby.
"They don't have to revamp the whole house, or buy super expensive pieces."

**Name.** "Annie Tanampai Design" is a placeholder (Q1). The app itself is unnamed.

**Stage.** Pre-product, pre-revenue. Research done, no code for the app yet. The proposal
generator (`generator/`) exists as a working prototype of the audit and rendering pieces.

## 2. The customer

**Test market (D2, D16).** Independent short-term-rental hosts in Bangkok, starting with
the pilot host. They have a listing that is not booking and photos that do not sell it.
Hosts with several rooms or listings are preferred (D7).

**Wider market (D17).** Anyone in Thailand with a room they want to improve on a small
budget. Not professional designers: Annie's reading of the existing apps is that they are
built for professionals and are not friendly to normal people.

**Pains, in their words (unverified until first users).** Low bookings. Guests who are not
the guests they want. A sense the place looks dated without knowing what to change. A
belief that improving it means a renovation they cannot afford.

**What they will pay for (Vincent's view, 2026-09-10).** Ultimately marketing and sales, so
everything is framed as getting bookings, not as decoration. Pictures alone risk reading as
"nice, now what" or as generic AI output; the product list is what makes them actionable.

**Where they are.** Host communities on Facebook (the pilot host was found through the
Airbnb Thailand pages), host websites, Marketplace profiles. Airbnb messaging is off
limits (D3). For the wider market, distribution is undecided.

## 3. The offer (draft)

Nothing here is priced. Q2, Q10 and T9 own the answer.

- **The app.** Free tier with a limited number of generations, because each image costs a
  few cents; paid plans for more. Revenue candidates (Q10): usage fees, vendor affiliate
  commissions (feasibility unknown), ads at volume, and vendors paying to be listed once
  the app has distribution.
- **Consulting, tier two.** Annie's remote design plan for people who want more than the
  app gives. Earlier sketch: one room for about USD 100 and three hours (Q2). Service
  boundary unchanged: the plan is delivered and handed over, no supervision of physical
  work (D6).
- **Proof available now.** The Heritage House & Garden Airbnb listings in Chiang Mai
  (Superhost, multiple listings) and Annie's own listing (unverified which; T7).

## 4. The product, as currently understood

- **Input.** Room photos from the user. **Choice.** Five or six house styles (Q13; Annie
  defines them, T5). **Output.** The same room restyled, with each product labelled and
  linked to a Thai vendor; no prices shown at first (D18).
- **Catalogue.** Vendors are data sources: their sites or catalogues are ingested into a
  product database on a schedule, and generation draws on that database (D18). Vendors
  named so far: Mr. DIY, BoConcept, Index Living Mall, Podium **(unverified as partners;
  named by Annie as examples of what buyers can access)**. Shortlist is T23.
- **Features to copy from the benchmark.** Two-click onboarding to the canvas, a
  before/after slider, budget and palette inputs, saved designs, a public gallery.
  **To avoid.** Trial-first paywalls, surveys on first open, forced ads, watermarks that
  feel punitive, mobile-only upload paths.
- **Bar.** None of the benchmarked apps felt high-end or tasteful. That is the target look.
- **Platform.** Web app first (D16), Next.js on Vercel with Neon Postgres and OpenRouter for images (D22). Thai and English from day one (D24). Two free generations without sign-up, then email (D23). Mobile later if ever.
- **Catalogue sourcing.** Scraped from vendor sites; every product links back to the vendor's page (D25). One vendor in the MVP.
- **Brief.** `product-brief.md` holds the journey, the MVP scope and the taste bar.

## 5. The proposal engine (kept)

`generator/` turns a lead file into an audit and a proposal document, with the image stage
stubbed. It is the working prototype of the audit logic and the render pipeline, and the
lead schema is how a host is profiled (D13). After the pivot its role is settled (D21): once the MVP exists, the
proposal to the pilot host is built from the app's real output and sent to gauge interest.

## 6. People

| Person | Role | Contact |
| --- | --- | --- |
| Annie Tanampai | Founder. Design taste, the style set, the offer, vendor relationships, user research, the client relationship. Based in Belgium; in Thailand 2026-11-01 through December, Central America January to February 2027, back in Belgium by April 2027. Learning to build with Codex under Vincent's guidance (Q12, T24). | WhatsApp, Google Meet |
| Vincent Le | Product, tooling, pipelines, lead-gen automation, offer advice. Family; not billing. | vincent@alphakek.ai |

## 7. Tools and accounts (verified 2026-09-14 unless noted)

- Repo: github.com/vinnycorp/annie-design, private, board-only tracking (D9). Annie is a
  collaborator (T11).
- Coding agents: Claude Code and Codex. Annie will connect Codex to the repo with
  Vincent's guidance (Q12 answered yes, T24).
- Image models: Seedream 5.0 Pro and OpenAI image 2.5 are the two candidates (D26); the
  first trial on 2026-09-09 preferred Seedream for fidelity (D15). No model chosen (Q5).
- App hosting: Vercel under Vincent's account, scope vinnycorp, with Neon and OpenRouter
  likewise under Vincent for now (Q15). App placeholder name: Annie Design (Q17).
- Generator stack: Python, requests, jinja2, headless Edge for PDF (D14).
- App hosting: Vercel project vinnycorp/annie-design, deployed 2026-09-14 at
  annie-design-vinnycorp.vercel.app (deployment protection on, Q18). No custom domain,
  email sender, CRM or social accounts yet **(unverified: Annie may have personal accounts
  she intends to use; T7)**.

## 8. Links

- Annie's pilot data doc: https://docs.google.com/document/d/1MNMuCBWQgjE0oQ1C4uU63MuqsN-4xPCsm9bggtIG4Nc/edit
- Annie's app comparison (Word doc on Drive): https://docs.google.com/document/d/1BmusQxVC_7DOJKV3ZraALdh3leN5tGDr/edit
- Annie's app screenshots folder: https://drive.google.com/drive/folders/10vjjx7QtjvqbB-gJwMDICYSSb0UGUwMO
- Pilot listing, Big Blue House: https://www.airbnb.com/rooms/1763547168618967488
- Reference: levels.io on building interiorai.com in five days: https://levels.io/how-i-built-interiorai-com-in-5-days and https://interiorai.com/
- Reference: Remodel AI's list of AI interior apps: https://www.remodelai.io/blog/best-ai-interior-design-apps

## 9. Glossary

- **Audit** - the automated read of a listing's photos and copy that names what is wrong.
- **Before/after** - the user's photo and the restyled version in one of the app's styles.
- **Catalogue** - the product database ingested from vendor sites (D18).
- **Proposal engine** - `generator/`, lead file in, proposal document out.
- **Pilot** - Big Blue House, the one real property the workflow is built on (D5, D12).
- **Style set** - the five or six looks the app offers (Q13).

## 10. The voice (not written)

No brand voice exists yet. Do not draft outreach or app copy in a made-up voice; T14 asks
Annie for three example sentences and three things it must never sound like.
