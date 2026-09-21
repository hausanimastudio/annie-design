# Product brief: the app (draft 1, 2026-09-14; superseded for MVP scope)

> The signed-off MVP refinement is in `mvp-signed-off.md` (2026-09-21). This document remains the original research-backed brief and background argument.

What we are building, for whom, why it will beat what exists, and what the first version
contains. Written from the 2026-09-10 pivot (D16 to D19), Annie's benchmark
(`app-benchmark-2026-09-12.md`) and Vincent's answers of 2026-09-14 (D21 to D25). The
facts behind it live in the source of truth; this file is the argument. Annie edits it as
much as Vincent does.

## 1. One paragraph

A web app where someone with a room they are not proud of uploads a photo, picks one of
a handful of styles, and in under a minute gets the same room back looking considered,
with a short list of the pieces that changed and where to buy each one in Thailand. It
says: you do not need a renovation, you need four things and here they are. The first
users are Bangkok Airbnb hosts whose listings are not booking; the market is anyone in
Thailand with a room. Annie's remote design consulting sits behind it for people who
want a human plan.

## 2. The user and the moment

**Who.** A host or homeowner, on a phone, in Thailand. Not a designer. Has looked at their
own photos, knows something is off, does not know what, and assumes fixing it costs more
than it will. The pilot host is the template: a proven Superhost with a new listing that
has zero reviews, cutting the price because the photos are not selling it.

**The moment.** They have just taken or found a photo of the room. They want to see it
better, fast, without signing up for anything, and they want to believe the result. If
the result looks like a different room, or like an AI painting, they close the tab. If it
looks like their room with better choices, they want to know what the choices cost.

**What they will pay for.** More bookings, or a home they like walking into. Not pictures.
The shopping list is what turns a picture into something worth money (D18).

## 3. Why we win

The benchmark of Remodel AI, Remodeled AI, RoomGPT and DecorAI found three failure modes
we can beat and one gap nobody fills:

1. **Fidelity.** Three of four returned a room that was not the user's room. Ours keeps the
   walls, windows, floor and layout and changes only what a person could change in a
   weekend (D19). This is a generation constraint, not a style.
2. **Sourcing.** Only Remodel AI links products, and only to North American and European
   vendors in USD and EUR. Ours labels every changed piece with a real product from a
   Thai vendor and links to that vendor's product page (D18, D25).
3. **Language.** None are in Thai. Ours ships in Thai and English from day one (D24).
4. **Taste.** Annie's judgement of all four: safe, generic, "play it safe" styles and
   interfaces that feel like e-commerce or a mobile game. None felt high-end or tasteful.
   Ours has to, and section 6 says what that means in practice.

The cost of this position is more competition than a consulting niche. The bet is that
localisation plus fidelity is enough of a moat for the Thai market, and that traction
with hosts proves it before anyone copies it.

## 4. The journey

1. **Land.** One screen: a before/after slider of a real Thai room, one sentence, one
   button, "Try it with your photo." No survey, no sign-up, no video. (Copy RoomGPT's two
   clicks to the canvas; avoid DecorAI's survey and Remodel AI's trial-first paywall.)
2. **Upload.** From the camera roll or the file system, any orientation. Both Remodel AI
   and DecorAI only accepted Apple Photos on desktop; Annie had to work around it.
3. **Choose a style.** Five or six cards, each a real example, each with a Thai and an
   English name (Q13, T5). Optionally a budget range, which DecorAI does and Annie liked.
4. **Wait.** A honest progress state for the 15 to 90 seconds generation takes, with the
   original photo on screen. Do not show ads (DecorAI) or a video with no exit (Remodel AI).
5. **Result.** The before/after slider. Under it, the list: each changed piece as a card
   with the product photo, name, vendor, and a link to the vendor's page. No prices in
   the first version (D18); revisit once we know whether prices convert or scare.
6. **Keep it.** Two free generations without an account; a third asks for an email (D23).
   Saved designs live under that email. Download without a watermark; a watermark that
   punishes free users (DecorAI) reads as cheap.
7. **Go further.** A quiet link to Annie's consulting: "Want a plan for the whole place?"
   This is the tier-two upsell (D16) and the only place the human offer appears.

## 5. What the MVP contains (proposed scope for T21)

In: the seven steps above, one vendor's catalogue ingested and tagged (D22), one image
model wired through OpenRouter, Thai and English strings, email capture, saved designs,
share link to a result page, a public gallery of consented before/afters, an admin view
of generations and costs.

Out: mobile apps, payments, subscriptions, ads, affiliate tracking, multiple vendors,
floor or paint tools, object removal, exterior and garden modes, user accounts beyond an
email, anything Remodel AI has that nobody asked for.

Exit for the MVP: the pilot host gets the proposal with real restyled rooms from real
products and we learn whether he replies, uses it, and what he would pay (D21).

## 6. What high-end and tasteful means here

Vincent's specific question to Annie, and the bar the benchmark set by failing it.

- **The output is the interface.** Big images, quiet chrome, one accent colour, no
  gradients, no gamified counters, no badges. If the restyled room is the most beautiful
  thing on the screen, the app feels expensive.
- **Restraint in the styles.** Five or six looks with names that mean something, not
  thirty labelled Tuscan and Art Deco. Each style is Annie's, with her reference images,
  so the results share a hand.
- **Fidelity reads as respect.** Keeping the user's room tells them their home is worth
  improving, not replacing. Every other app tells them the opposite.
- **The product list is editorial, not a shop.** Product cards look like a magazine's
  "get the look," not like Alibaba. DecorAI failed exactly here.
- **No dark patterns.** No survey, no forced notifications, no ads to unlock, no trial
  that converts to a yearly plan. Annie hit all of these in two days of testing and each
  one made the app feel cheaper.
- **Typography and copy.** Two fonts, short sentences, Thai set with the same care as
  English. The brand does not exist yet (Q1, T13); until it does, the placeholder palette
  in `tools/board-theme.json` is the reference.

## 7. Business model, held open

Costs are hosting and a few cents per image. Revenue candidates (Q10): paid generations
beyond the free tier, vendor affiliate commissions, ads at volume, vendors paying to be
listed once the app has distribution. The MVP collects the evidence (who generates, who
comes back, who clicks through to vendors) and the choice is made after Phase 1, not
before. Ads are the least compatible with section 6 and go last.

## 8. Risks and what we do about them

| Risk | Mitigation |
| --- | --- |
| The image model cannot keep the room and change the furniture | Model selection (Q5, T3) is judged on fidelity first, beauty second. Mask-based editing if plain prompting fails. |
| Generated products do not match catalogue products | Generate from the catalogue (choose products, then render), not the other way round. That is why T22 comes before the front end. |
| Vendors object to scraping | We send them traffic and link to their pages (D25). Keep a contact route and a takedown path. |
| Hosts like it and do not pay | The pilot outreach (D21) tests willingness to pay before any payment code is written. |
| Copycats | Move fast in Thai, build the gallery and vendor relationships, keep Annie's taste as the thing that cannot be scraped. |

## 9. Open before code

- Q13: the five or six styles, named and illustrated (T5).
- T23: which vendor goes first. Recommendation: the one with the most products in the
  budget range and the cleanest website to ingest.
- Q1: a name for the app, and a domain. The app can be built nameless; it cannot launch.
- Who owns the accounts: Vercel, Neon, OpenRouter, the domain. Recommendation: Annie's
  own accounts from day one, with Vincent as a team member, so the business is hers.
