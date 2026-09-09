# Google Meet - is there a business here, and how would it work - 3 September 2026

**Present** Annie Tanampai (founder), Vincent Le (advisor on offer, automation, lead generation)
**Duration** approx. 36 minutes
**Transcript** [transcript.md](transcript.md) (raw export at [transcript-raw.txt](transcript-raw.txt))

Annie brought a business idea and the question of whether to go for it. She left with a
yes, a direction, and one concrete homework item: pick a single Bangkok Airbnb to pilot
the whole workflow on. The shape agreed is a virtual interior-design consultancy for
short-term-rental hosts where the selling is automated (an AI audit and a tailored visual
proposal) and Annie's time goes into the design work.

Part of this call was about Annie's personal plans for the coming months and her backup
options. That is in the transcript, where it belongs, and is only summarised here as far
as dates bind the project.

---

## 1. The problem Annie sees

Local Airbnb listings in Bangkok, and in developing markets generally, sit with low
bookings and attract guests the hosts do not want. Annie's own listing, styled in an
Indochine vintage and modernism direction, books noticeably better than a plainer
neighbouring one. She loves interior design and wants to consult remotely, from anywhere,
starting small: a free 30-minute consultation, then tiers, tier one being one room
virtually revamped for around USD 100 and about three hours of her time.

She framed her own doubt as: people pay for a solution, a shortcut, or a feeling. Does
this offer give them one? Vincent's answer was yes, and that the pain is big enough and
clear enough. The important point is alignment: the host is not buying an expense, they
are buying more bookings, so it is a marketing investment. (D1)

## 2. Sell time, but make finding customers nearly free

Vincent's condition on the idea: if the product is Annie's time, either the price is high
enough or the cost of landing a customer is near zero. These hosts are small business
owners who will not pay thousands for a call, so it has to be the second. Proposals and
customer-finding cannot be manual.

The mechanism he described, which became the plan:

1. Scrape a set of properties that fit the definition of a bad listing; store name, profile,
   description, and above all the photos of furniture, decor and lighting.
2. Run the photos through an image pipeline that remixes them into Annie's style. This is
   real R&D: define what good looks like with reference images, test several models
   (Seedream, Grok's image model, OpenAI were named), test many prompts, add finishing
   effects (a soft glow, grain) so outputs do not look cheap, and iterate on Annie's
   feedback until the conversion is right nearly every time.
3. Drop the result into a proposal with a fixed structure: who Annie is, the offer, an
   audit of the property naming its pain points, the solution, the benefits, the
   before/after examples, and how to book a call. Short text; the visuals do the work.
   A second level pulls the host's own brand cues (colours, logo, font) into the document
   so it feels made for them. (D3, D4)

Annie asked whether hosts would steal the proposal and do it themselves. Vincent: most
people are lazy, the value is the strategy and the walk-through rather than the pictures,
and since proposals are now cheap to produce there is little to lose.

## 3. Reaching hosts

Airbnb's own messaging is out; it will be spam-filtered. Annie has already found Facebook
groups for hosts around the world where owners post their listings and ask for bookings.
Those, plus host websites that link to an Airbnb, and Marketplace profiles that expose an
email or phone, are the sources. Facebook DM, email and WhatsApp are the likely outreach
channels, ideally automated. Lead generation builds a database of contactable hosts. (D3)

Annie also needs a personal website, and can use the Heritage House & Garden listings
(Superhost, multiple listings, strong reviews) as credibility. (T7)

## 4. Who to target, and the shape of the offer

Annie's instinct is to start with hosts like her: local, independent, in Bangkok, not the
high-end segment yet and not the Chinese investors who own many condos. Vincent agreed on
starting small, "keep ten people happy," then go larger. He noted that the investors have
the two things that matter, money and a need for sales, so they are a good base later. (D2)

On pricing, Vincent argued for recurring revenue: most of the work is upfront, so one-off
projects mean spending resources on replacing customers rather than doing the work, and
the sales cycle length is unknown. Annie prefers project-based work to start and worries
about being tied to bad clients ("fire them," said Vincent). The compromise that emerged:
target hosts with several rooms or several listings, so one relationship carries repeat
work. (D7, Q2)

Where the service stops was also settled. Annie cannot be on site, and Vincent doubted
hosts would pay for hand-holding through the renovation. So the design plan is delivered
and handed over; the next product is marketing, which is digital and more aligned with
what a host needs after a refresh. Furniture sourcing (a vetted Alibaba route, say) was
raised and left as a maybe. (D6)

Whether the 30-minute call stays free was left open; Vincent's view is that if leads are
cheap the calls should be free and the package sold on the call. (Q4)

## 5. Competition and urgency

What Annie sees in the Facebook groups is property-management and generic marketing
offers. Nobody is saying the listing itself is the problem. Vincent added that the
strongest lever in the proposal would be a competitor comparison: nearby listings that
look better and what they earn, because that creates urgency. Reviews are a weaker lever;
hosts get defensive about them. Whether the comparison can be built from public data,
with no Airbnb API, is unknown. (Q3)

## 6. What happens next

Build around one case study first. Annie gathers one potential customer: where she found
them, their photos, their profile, and a list of their competitors. Vincent builds the
workflow on that, then it expands. Annie also asked to be taught how to run the image
remix herself on a random Bangkok listing. (D5, T1, T10)

Channels: WhatsApp and Google Meet. Annie does not use Telegram or Discord. (D8)

Dates that bind the project: Annie is in Thailand from 1 November 2026 for November and
December, near Vincent, which both saw as the window to build together in person. She is
away in January and February 2027 and back in Belgium by April.

---

## Decisions

| ID | Decision |
| --- | --- |
| D1 | Go ahead. Real pain, aligned incentives, AI makes the selling cheap. |
| D2 | Start small in Bangkok with local independent hosts; ten happy customers before moving upmarket. |
| D3 | Automate lead gen and proposals; outreach outside Airbnb via Facebook groups, email, WhatsApp. |
| D4 | Fixed proposal structure, visuals first. |
| D5 | Build around one real property before expanding. |
| D6 | Service stops at the delivered design plan; marketing is the follow-on product. |
| D7 | Prefer multi-room or multi-listing hosts. |
| D8 | WhatsApp and Google Meet for working communication. |

## Actions

| ID | Owner | Action |
| --- | --- | --- |
| T1 | Annie | Pick one pilot Airbnb, gather photos, profile, competitors. Done 2026-09-08. |
| T3 | Vincent | Build v0 of the image pipeline on the pilot photos. |
| T4 | Vincent | Draft the proposal template and generate the first one. |
| T6 | Vincent | Research lead sources. |
| T7 | Annie | Credibility page using the Heritage listings. |
| T10 | Vincent | Teach Annie to run the image remix herself. |

## Open questions

| ID | Addressee | Question |
| --- | --- | --- |
| Q2 | Annie | Project-based tiers, recurring, or both? |
| Q3 | Vincent | Can a competitor comparison be built from public data? |
| Q4 | Annie | Free or paid 30-minute call? |
| Q5 | Vincent | Which image model and prompts? |
| Q8 | Vincent | Which outreach channel is safe to automate? |
