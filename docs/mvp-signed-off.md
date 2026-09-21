# MVP refinement: signed off 2026-09-21

This is the authoritative MVP scope. The earlier `product-brief.md` remains background and draft context.

## Promise

Users upload a room photo, choose one of six styles, and receive the same room restyled with a few achievable changes. They can tap the result to explore the products that create the look and where to buy them locally.

**Keep the room you have. Discover a few achievable changes that make it feel more considered, more inviting and more like you.**

Bangkok Airbnb hosts are the first users. Thailand is the first language and vendor-catalogue market; the product expands by adding each market's language, currency and local vendors.

## Value and edge

The user is a host or homeowner, not a designer. They know their room does not feel right, do not know what to change, and assume improvement means costly renovation. The app gives a credible, achievable direction. Stronger listing photos are a hypothesis to test, not a booking promise.

The edge is room fidelity, locally available products, scalable localisation and Annie's distinct taste. Keep the room's walls, windows, floor and layout; change only what a person could realistically change in a weekend.

## Journey

1. **Land:** a real before/after, one sentence and “Try it with your photo.” No survey, sign-up, video or advertising.
2. **Upload:** upload from camera roll or file system in any orientation.
3. **Choose a style:** Dopamine Decor, Indochine Vintage, Japandi, Tropical Brutalism, Modern Minimalism or Tropical Bohemian. Each has Thai and English names and references.
4. **Wait:** show honest progress with the original photo, never ads or artificial urgency.
5. **Result: Shop the room:** show a before/after slider with subtle hotspots over recommended changes. Tapping a lamp, rug or chair opens the matching card; tapping the card highlights the item in the image. Cards show product photo, name, vendor, short rationale and link. The generated item is illustrative and directional, not a promised pixel-perfect match.
6. **Keep it:** two free generations, then email to save designs; no punitive watermark.
7. **Go further:** a quiet consulting link for a whole-place plan.

## Scope

### In

- The journey above and the six signed-off styles; detailed rules are in `style-guide.md`.
- A hand-picked first catalogue of 20-40 HomePro products, subject to technical feasibility. Cover lighting, rugs, chairs, side tables, curtains or textiles, mirrors, planters, storage and decor; map products to styles where useful.
- Controlled GPT Image 2.5 test renders through Codex/ChatGPT subscription access, with an OpenRouter server-side backup route for the live app.
- Synced hotspots and editorial product cards, Thai and English strings, email capture, saved designs, shareable result pages, consented gallery and generation-cost admin view.

### Out

- Mobile apps, payments, subscriptions, ads and affiliate tracking.
- Multiple live vendor catalogues, automatic refresh, and true visual search for arbitrary objects in a room.
- Floor or paint tools, object removal, exterior or garden modes and full user accounts.

**MVP exit:** use real restyled rooms and product directions in the pilot-host proposal, then learn whether the host replies, uses it and sees enough value to pay.

## Product personality

The app is **approachable, warmly expert and editorial**: not cheap, overly luxurious, ad-heavy or visibly “AI.” The redesigned room is the hero. Use quiet chrome, generous whitespace, one restrained accent colour, real product photography and friendly plain language. Hotspots and cards should feel like a magazine's “get the look,” not a marketplace. Avoid gradients, gamified counters, badges, fake urgency, forced notifications and ads.

## Style set

| Style | Intended feeling |
| --- | --- |
| Dopamine Decor | Joyful, expressive, colourful and curated. |
| Indochine Vintage | Heritage-rich, tropical and timelessly collected. |
| Japandi | Calm, natural, warm and intentional. |
| Tropical Brutalism | Raw, architectural, earthy and lush. |
| Modern Minimalism | Soft, refined, contemporary and quietly luxurious. |
| Tropical Bohemian | Relaxed, handmade and Bali-inspired, with restrained Arabian/Moroccan accents. |

## Vendor strategy and next actions

HomePro is the first catalogue candidate. Mr. DIY and Do Home are later practical sources; Papaya Studio and Kamala Antique are curated character sources; IKEA is supplementary, not the MVP foundation. See `vendor-shortlist.md`.

1. Complete the visual reference library for the six styles.
2. Confirm HomePro technical feasibility and seed the first 20-40 products.
3. Test GPT Image 2.5 against real pilot-room photos, styles and catalogue references.
4. Build the first Shop the room result screen with synced hotspots and cards.
