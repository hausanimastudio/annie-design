"""Lead profile -> audit findings.

The audit is the part of the proposal that proves someone actually looked. It has two
layers:

1. Facts the listing itself gives away (deterministic, from the scrape): no reviews yet,
   phone photos, a capacity claim that does not match the copy, a discount being used
   instead of differentiation, and so on. These are cheap and always true.
2. Annie's per-photo notes (`annie_notes` in the lead file). These are the real audit,
   the judgement a designer brings. The rules below only frame them.

Every finding is {room, severity, headline, detail, photo_index}. Severity is one of
"lead" (the opening point), "fix" (a concrete problem), "keep" (something that already
works and must survive the redesign, because a proposal that only criticises gets
ignored). No finding is invented from nothing: each one cites a fact or a note.
"""

from __future__ import annotations

import re

ROOM_NAMES = {
    "living_room": "living room",
    "kitchen": "kitchen",
    "dining": "dining area",
    "bathroom": "bathroom",
    "exterior": "exterior",
    "other": "other spaces",
}


def room_name(room: str) -> str:
    if room in ROOM_NAMES:
        return ROOM_NAMES[room]
    m = re.match(r"bedroom_(\d+)", room)
    if m:
        return f"bedroom {m.group(1)}"
    return room.replace("_", " ")


def audit(lead: dict) -> dict:
    prop = lead["properties"][0]
    listing = prop.get("listing") or {}
    contact = lead.get("contact", {})
    photos = listing.get("photos") or []
    notes = prop.get("annie_notes") or {}
    signals = {s["type"]: s for s in contact.get("signals") or []}
    findings: list[dict] = []

    # --- layer 1: what the listing gives away -------------------------------------
    host = listing.get("host") or {}
    if listing.get("is_new") and (host.get("review_count") or 0) > 0:
        findings.append({
            "room": "listing", "severity": "lead", "photo_index": None,
            "headline": "The host has proof; this listing has none yet",
            "detail": (
                f"{host.get('name', 'The host')} has {host['review_count']} reviews at "
                f"{host.get('rating')} across other places, so guests trust the hosting. "
                "This listing has no reviews, which means the photos are doing all the "
                "selling on their own, and right now they are selling it short."
            ),
        })
    elif listing.get("is_new"):
        findings.append({
            "room": "listing", "severity": "lead", "photo_index": None,
            "headline": "No reviews yet, so the photos are the whole pitch",
            "detail": "A new listing has nothing but its pictures to earn the first bookings.",
        })

    if "discounting" in signals:
        findings.append({
            "room": "listing", "severity": "lead", "photo_index": None,
            "headline": "Discounting is filling the gap that the photos should fill",
            "detail": signals["discounting"]["evidence"],
        })

    if photos and not any(p.get("is_professional") for p in photos):
        findings.append({
            "room": "photos", "severity": "fix", "photo_index": None,
            "headline": "Every photo is a phone snapshot, none are staged",
            "detail": (
                f"{len(photos)} photos, all flagged by Airbnb as non-professional. Guests "
                "scroll past phone photos of a room that has not been styled for the shot."
            ),
        })

    desc = listing.get("description") or ""
    m = re.search(r"sleeps\s+(\d+)\s*(?:to|-)\s*(\d+)", desc, re.I)
    cap = listing.get("person_capacity")
    if m and cap and int(m.group(2)) > cap:
        findings.append({
            "room": "listing", "severity": "fix", "photo_index": None,
            "headline": f"The copy says sleeps {m.group(1)} to {m.group(2)}, the listing allows {cap}",
            "detail": "A family of five reads the description, tries to book, and is refused. Small, but it costs bookings and trust.",
        })

    missing = [a for a in (listing.get("amenities_unavailable") or []) if a.lower() in ("hot water", "essentials")]
    if missing:
        findings.append({
            "room": "listing", "severity": "fix", "photo_index": None,
            "headline": "Basics marked as not provided: " + ", ".join(missing),
            "detail": "If these are actually provided, the amenities list is wrong and is filtering the listing out of searches. If they are not, that is a guest complaint waiting to happen.",
        })

    # --- layer 2: Annie's notes per photo -----------------------------------------
    by_index = {str(p["index"]): p for p in photos}
    for idx, note in notes.items():
        p = by_index.get(str(idx))
        if not p:
            continue
        sev = "keep" if note.lower().startswith(("keep", "good", "works", "+")) else "fix"
        head, _, rest = note.lstrip("+ ").partition(".")
        findings.append({
            "room": p["room"], "severity": sev, "photo_index": p["index"],
            "headline": head.strip(),
            "detail": rest.strip(),
        })

    # Group by room for the proposal, keeping a stable order.
    order = ["listing", "photos", "exterior", "living_room", "dining", "kitchen"]
    order += sorted({p["room"] for p in photos if p["room"].startswith("bedroom")})
    order += ["bathroom", "other"]
    rooms: dict[str, list[dict]] = {}
    for f in findings:
        rooms.setdefault(f["room"], []).append(f)
    grouped = [
        {"room": r, "name": room_name(r) if r not in ("listing", "photos") else r, "findings": rooms[r]}
        for r in order if r in rooms
    ]

    return {
        "lead_findings": [f for f in findings if f["severity"] == "lead"],
        "fix_count": sum(1 for f in findings if f["severity"] == "fix"),
        "keep_count": sum(1 for f in findings if f["severity"] == "keep"),
        "rooms": grouped,
        "has_designer_notes": bool(notes),
    }
