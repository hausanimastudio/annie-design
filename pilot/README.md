# Pilot properties

One folder per case-study property. The pilot exists to build the whole workflow end to
end on a real listing (D5): data pack in, audit and before/after images out, a proposal
Annie would actually send.

## Folder layout

```
pilot/
  README.md                       this file
  reference-style/                Annie's 10-20 images defining the target look (T5)
  big-blue-house/
    README.md                     the data pack checklist, listing facts, assessment
    photos/                       the listing's photos, gitignored (D10)
    competitors/<slug>/           facts and photos per competitor, photos gitignored
    audit.md                      written once the audit exists
    before-after/                 pipeline output Annie has reacted to
```

## What a complete data pack contains

Everything the proposal engine will one day scrape, collected by hand once so we know
what "enough" is:

1. Listing URL, title, listing type, bedrooms, beds, baths, max guests.
2. Every listing photo, saved at full size, in listing order, named `01.jpg`, `02.jpg` ...
3. The full description text and the amenities list.
4. Price per night for a mid-week stay and a weekend stay about a month out, and the
   discount shown if any. Airbnb prices vary by date, so record the dates used.
5. Rating, review count, Superhost status, how long hosting, and the host's profile link
   plus review count across their other listings.
6. Cancellation policy and house rules (they signal how the host runs the place).
7. For each competitor: items 1, 4, 5, and the hero photo, plus one line on why it is a
   competitor (same area, same size, same guest).
8. Annie's notes: for each photo of the target, what is wrong with it in one line; for
   each competitor, what it does better in one line.
9. Any contact route outside Airbnb (a website, a Facebook page, an email) if visible.
   Contact details are never committed; note only that a route exists.

Items 1 to 7 are mechanical and will be automated. Items 8 and 9 are the judgment the
pipeline has to learn from, and they are the part only Annie can do.
