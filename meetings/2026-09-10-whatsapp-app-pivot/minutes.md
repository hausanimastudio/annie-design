# WhatsApp thread - from proposals to a product - 10 to 14 September 2026

**Participants** Annie Tanampai, Vincent Le
**Format** WhatsApp chat over four days, ingested 2026-09-14. The raw export is kept locally
alongside this file (`chat-raw.md`, gitignored) and is not committed.

This thread changed what the business is. It opened with Annie reacting to the first
image-remix tests and ended with both agreeing to build a localised virtual
interior-design web app, with Annie's consulting as a second-tier service and Airbnb
hosts as the first test market. Annie then benchmarked four existing apps and delivered
a comparison document and screenshots within two days.

Some of the thread was personal (Annie's job search as a backup, working arrangements).
That stays in the raw export and is deliberately not summarised here.

---

## 1. The images work, and the first doubt about the offer (10 September)

Vincent sent a zero-prompt remix of a Big Blue House room. Annie: it looks nicer with only
a few adjustments, "it makes the place feel different, like cosier." That reaction, that a
small change reads as a big one, became the product principle later in the thread.

Vincent then raised the weakness of the proposal-led offer as it stood: beautiful images
might not be perceived as worth paying for ("wow these are nice images, now what"), and
might read as just AI output. Whatever is sold has to be framed around the host's actual
pain, which is marketing and getting bookings, and packaged to look more valuable than a
picture.

## 2. Local vendors as the missing ingredient

Vincent's suggestion: compile the local suppliers Annie likes and make their products the
inventory the AI draws on when remixing, so every image is grounded in things the host
can actually buy. Annie confirmed the kind of vendor meant: Mr. DIY, BoConcept, Index,
Podium, Thai-market retailers. The mechanism Vincent described (D18):

1. Define the vendors.
2. Treat each vendor's website or catalogue as a data pipeline.
3. Ingest their products into a database daily or weekly, so there is a master catalogue
   of available products that fit Annie's universe of styles.
4. Generate the restyled images from those products, and label each output with what
   the product is and where to buy it. Like an IKEA catalogue, without prices at first,
   in case prices scare people off.

## 3. The pivot: build the app (D16, D17)

Annie put it together: an app where people upload photos, pick one of five or six styles,
and get the room revamped with products from local vendors, listed with where to buy
them. Vincent: a stronger, more scalable idea; consulting becomes a level-two service for
those who need it.

Positioning agreed: such apps exist, but none are localised. Thai language and Thai
products are the edge. That also widens the market beyond Airbnb to anyone with a room;
Airbnb hosts, and the pilot host in particular, remain the test market. If they get
traction, others will use it. Web app first, not a mobile app.

Annie's product principle, in her words: people should feel "they don't have to revamp
the whole house, or buy super expensive pieces to make their home look great, just a
few minor details that they have to change and it's better." Vincent: grounded in
reality, because the products are real.

## 4. How it makes money (Q10)

Three ways, per Vincent: charge to use it, affiliate commissions from vendors (feasibility
unknown), and ads once there is volume. A fourth appears at scale: vendors paying to be
listed because the app has distribution. Costs are hosting and a few cents per generated
image, so the free tier has to be limited and heavier users pay for more generations.
Annie added ad-supported free use as the fourth idea after seeing DecorAI do it.

Vincent was explicit that this is ambitious and Annie should keep a backup plan running.

## 5. References and Annie's assignment (T19)

Vincent pointed at levels.io's account of building interiorai.com in five days, and at a
Remodel AI blog post listing the current AI interior-design apps. Annie's assignment:
pick her favourite apps, use them as a real user, and write down what they do right, what
to copy, what they do wrong, across onboarding, pricing, free-tier allowances, user
experience and interface. Web apps preferred, since that is what will be built. Vincent
asked specifically what feels high-end, expensive and tasteful. Annie chose Remodel AI,
DecorAI, Remodeled AI and RoomGPT, and used the Big Blue House dining photo (pilot photo
07) as the test image in all four.

## 6. Delivery (12 September)

Annie delivered a comparison document and a Drive folder of screenshots. Her headline
finding: only one of the four offers product sourcing at all, and it points to North
American and European vendors in USD and EUR, which is exactly the gap. The document is
summarised in [docs/app-benchmark-2026-09-12.md](../../docs/app-benchmark-2026-09-12.md).
Vincent said he would work on it over the weekend.

Annie asked that the source of truth, plan and tracker on GitHub be updated so she can
follow her own progress. Vincent agreed; this ingestion is that update. She also asked
whether she should connect Codex to GitHub (Q12, unanswered at export time).

---

## Decisions

| ID | Decision |
| --- | --- |
| D16 | Build a localised virtual interior-design web app; consulting becomes tier two; Airbnb hosts are the test market. |
| D17 | Localisation (Thai language, Thai vendors) is the edge; the market is anyone with a room. |
| D18 | Product catalogue pipeline: vendors as data sources, ingested into a database, outputs labelled with product and source, no prices at first. |
| D19 | Product principle: a few affordable changes, not a renovation. Every output must feel achievable. |

## Actions

| ID | Owner | Action |
| --- | --- | --- |
| T19 | Annie | Benchmark four AI interior apps as a user. Done 2026-09-12. |
| T20 | Vincent | Turn Annie's benchmark into a product brief for the web app. |
| T21 | Vincent | Write the MVP scope. |
| T22 | Vincent | Prototype the vendor catalogue pipeline on one vendor. |
| T23 | Annie | Shortlist the vendors and their catalogue URLs. |
| T24 | Vincent | Answer Q12 and get Annie set up with Codex on the repo. |

## Open questions

| ID | Addressee | Question |
| --- | --- | --- |
| Q10 | Annie, Vincent | Which revenue model leads: usage fees, affiliate, ads, or vendor listings? |
| Q11 | Vincent | Does the proposal generator and the D12 outreach to the pilot host continue, or does the pilot host become the first app tester? |
| Q12 | Vincent | Should Annie connect Codex to GitHub? |
| Q13 | Annie | Which five or six styles does the app ship with? |
