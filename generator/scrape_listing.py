#!/usr/bin/env python3
"""Airbnb listing page -> structured JSON.

Airbnb embeds the listing state as JSON in a <script id="data-deferred-state-0"> tag,
so a plain HTTP GET is enough; no browser, no API key. Verified 2026-09-09 on a
Bangkok listing. If Airbnb changes the page, this is the file to fix.

What it reads: title, type, location, capacity, rooms, description, amenities (grouped,
plus the ones the host marked unavailable), house rules, review count and rating, host
card (Superhost, reviews across listings, months hosting, response rate), and every
photo with Airbnb's own room label. Nightly price is loaded client-side after the page,
so it is NOT here; record it by hand in the lead file's pricing block.

Usage:
  python generator/scrape_listing.py <airbnb-room-url> [--out listing.json] [--photos DIR]

--photos downloads every photo into DIR as 01-living-room.jpeg, 02-... (DIR should be
gitignored; other hosts' photos are never committed, D10).
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

import requests

UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/128 Safari/537.36"
)
HEADERS = {"User-Agent": UA, "Accept-Language": "en-US,en;q=0.9"}


def fetch(url: str) -> str:
    r = requests.get(url, headers=HEADERS, timeout=40)
    r.raise_for_status()
    return r.text


def deferred_state(html: str) -> dict:
    m = re.search(r'<script id="data-deferred-state-0"[^>]*>(.*?)</script>', html, re.S)
    if not m:
        raise SystemExit("No data-deferred-state-0 block found; Airbnb changed the page or blocked the request.")
    return json.loads(m.group(1))


def find_all(obj, key):
    """Yield every value of `key` anywhere in a nested structure."""
    if isinstance(obj, dict):
        for k, v in obj.items():
            if k == key:
                yield v
            yield from find_all(v, key)
    elif isinstance(obj, list):
        for v in obj:
            yield from find_all(v, key)


def strip_html(s: str | None) -> str:
    if not s:
        return ""
    s = re.sub(r"<br\s*/?>", "\n", s)
    s = re.sub(r"<[^>]+>", "", s)
    return s.replace(" ", " ").strip()


ROOM_MAP = [
    (r"living", "living_room"),
    (r"kitchen", "kitchen"),
    (r"dining", "dining"),
    (r"bedroom\s*(\d+)", "bedroom_{n}"),
    (r"bedroom", "bedroom"),
    (r"bathroom", "bathroom"),
    (r"exterior|outdoor|garden|patio|balcony|pool", "exterior"),
]


def normalise_room(label: str | None) -> str:
    l = (label or "").lower()
    for pat, name in ROOM_MAP:
        m = re.search(pat, l)
        if m:
            return name.format(n=m.group(1)) if "{n}" in name else name
    return "other"


def parse(html: str, url: str) -> dict:
    d = deferred_state(html)
    root = d["niobeClientData"][0][1]["data"]
    pdp = root["node"]["pdpPresentation"]
    sections_root = root["presentation"]["stayProductDetailPage"]["sections"]
    sections = sections_root["sections"]
    meta = sections_root.get("metadata", {})
    sharing = meta.get("sharingConfig", {}) or {}
    logging = (meta.get("loggingContext") or {}).get("eventDataLogging", {}) or {}

    by_id = {}
    for s in sections:
        by_id.setdefault(s.get("sectionId"), []).append(s.get("section") or {})

    # Title: the H1 lives in the SBUI title section; fall back to the <title> tag.
    title = None
    for t in find_all(sections_root.get("sbuiData", {}), "title"):
        if isinstance(t, str) and len(t) > 8 and "Airbnb" not in t:
            title = t
            break
    if not title:
        m = re.search(r"<title>(.*?)</title>", html)
        title = (m.group(1).split(" - ")[0] if m else "").strip()

    # Description
    description = ""
    for sec in by_id.get("DESCRIPTION_MODAL", []):
        for item in sec.get("items") or []:
            description += strip_html(((item.get("html") or {}).get("htmlText"))) + "\n\n"
    description = description.strip()

    # Sleeping arrangements
    sleeping = []
    for stop in (pdp.get("sleepingArrangements") or {}).get("stops") or []:
        texts = [t.get("text") for t in (stop.get("description") or {}).get("descriptions") or []]
        sleeping.append(" ".join(t for t in texts if t))

    # Amenities
    amenities, unavailable = {}, []
    for group in (pdp.get("amenities") or {}).get("seeAllAmenitiesGroups") or []:
        items = []
        for a in group.get("amenities") or []:
            if a.get("available", True):
                items.append(a.get("title"))
            else:
                unavailable.append(a.get("title"))
        if items:
            amenities[group.get("title") or "Other"] = items

    # House rules
    rules = []
    for g in (pdp.get("rules") or {}).get("groupItems") or []:
        for it in g.get("items") or []:
            if it.get("title"):
                rules.append(it["title"].replace(" ", " "))

    # Rooms and counts from the sharing title, e.g. "Home in X · ★New · 2 bedrooms · 3 beds · 1 bath"
    st = sharing.get("title") or ""
    def count(pat):
        m = re.search(pat, st)
        return float(m.group(1)) if m else None
    bedrooms = count(r"(\d+) bedroom")
    beds = count(r"(\d+) bed(?:s)?\b")
    baths = count(r"([\d.]+) (?:shared |private )?bath")

    # Reviews and rating for this listing
    review_count = int(sharing.get("reviewCount") or 0)
    rating = sharing.get("starRating") or None
    if rating in (0, "0"):
        rating = None

    # Host card
    hp = ((pdp.get("hostInfo") or {}).get("passportData")) or {}
    host = {
        "name": hp.get("name"),
        "is_superhost": bool(hp.get("isSuperhost")),
        "is_verified": bool(hp.get("isVerified")),
        "review_count": hp.get("ratingCount"),
        "rating": hp.get("ratingAverage"),
        "months_hosting": None,
        "response_rate": None,
        "response_time": None,
        "profile_picture_url": hp.get("profilePictureUrl"),
    }
    for stat in hp.get("stats") or []:
        if stat.get("type") == "YEARS_HOSTING":
            try:
                v = int(stat.get("value"))
                host["months_hosting"] = v if "month" in (stat.get("label") or "").lower() else v * 12
            except (TypeError, ValueError):
                pass
    for txt in find_all(pdp.get("hostInfo") or {}, "title"):
        if isinstance(txt, str):
            if txt.lower().startswith("response rate"):
                host["response_rate"] = txt.split(":", 1)[-1].strip()
            elif txt.lower().startswith("responds"):
                host["response_time"] = txt

    # Photos with room labels
    photos = []
    for sec in by_id.get("PHOTO_TOUR_SCROLLABLE_MODAL", []):
        for i, m in enumerate(sec.get("mediaItems") or [], start=1):
            label = m.get("accessibilityLabel")
            photos.append({
                "index": i,
                "label": label,
                "room": normalise_room(label),
                "url": m.get("baseUrl"),
                "is_professional": bool(((m.get("imageMetadata") or {}).get("isProfessional"))),
            })
        if photos:
            break

    return {
        "scraped_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "source_url": url,
        "listing_id": str(logging.get("listingId") or re.search(r"/rooms/(\d+)", url).group(1)),
        "title": title,
        "property_type": sharing.get("propertyType"),
        "room_type": logging.get("roomType"),
        "location": pdp.get("localizedLocation"),
        "lat": logging.get("listingLat"),
        "lng": logging.get("listingLng"),
        "person_capacity": sharing.get("personCapacity") or pdp.get("personCapacity"),
        "bedrooms": int(bedrooms) if bedrooms is not None else None,
        "beds": int(beds) if beds is not None else None,
        "baths": baths,
        "sleeping_arrangements": sleeping,
        "description": description,
        "amenities": amenities,
        "amenities_unavailable": unavailable,
        "house_rules": rules,
        "review_count": review_count,
        "rating": rating,
        "is_new": review_count == 0,
        "host": host,
        "photos": photos,
        "hero_photo_url": sharing.get("imageUrl"),
    }


def download_photos(listing: dict, out_dir: Path) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    for p in listing["photos"]:
        ext = Path(p["url"].split("?")[0]).suffix or ".jpeg"
        name = f"{p['index']:02d}-{p['room']}{ext}"
        dest = out_dir / name
        if not dest.exists():
            r = requests.get(p["url"], headers=HEADERS, timeout=60)
            r.raise_for_status()
            dest.write_bytes(r.content)
        p["local_path"] = str(dest.as_posix())
    print(f"{len(listing['photos'])} photos in {out_dir}", file=sys.stderr)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("url")
    ap.add_argument("--out", help="Write JSON here instead of stdout")
    ap.add_argument("--photos", help="Download photos into this directory")
    a = ap.parse_args()

    listing = parse(fetch(a.url), a.url)
    if a.photos:
        download_photos(listing, Path(a.photos))
    text = json.dumps(listing, indent=2, ensure_ascii=False)
    if a.out:
        Path(a.out).write_text(text, encoding="utf-8")
        print(f"Wrote {a.out}: {listing['title']!r}, {len(listing['photos'])} photos", file=sys.stderr)
    else:
        print(text)


if __name__ == "__main__":
    main()
