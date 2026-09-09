"""Before/after image stage. STUB.

Contract, so the rest of the pipeline can be built against it now and a real model
plugged in later (T3, Q5):

    generate(lead, out_dir) -> list[Pair]

    Pair = {
        "photo_index": int,          # which listing photo this is
        "room": str,                 # normalised room name from the scrape
        "before": str,               # local path to the original photo
        "after": str | None,         # local path to the generated image, None when stubbed
        "status": "stub" | "generated" | "approved" | "rejected",
        "model": str | None,         # e.g. "seedream-4", "grok-image-2", None when stubbed
        "prompt": str | None,        # the exact prompt used, for the R&D sheet
        "notes": str | None,         # Annie's reaction, filled in during review
    }

Selection rule: one photo per room, the first of each room in listing order, plus the
hero. That keeps the proposal to four to six pairs, which is enough to make the point.
Exterior is never remixed (it is what already works; the proposal says so).

When a real backend exists it goes in `_generate_one` and reads the design brief's
`direction`, `keep` and `reference_images` from the lead file. Everything else stays.
Outputs go under pipeline/output/ (gitignored) until Annie approves them.
"""

from __future__ import annotations

from pathlib import Path

SKIP_ROOMS = {"exterior", "other"}


def select_photos(listing: dict) -> list[dict]:
    seen, picked = set(), []
    for p in listing.get("photos") or []:
        if p["room"] in SKIP_ROOMS or p["room"] in seen:
            continue
        seen.add(p["room"])
        picked.append(p)
    return picked


def _generate_one(photo: dict, brief: dict, out_dir: Path) -> dict:
    """Replace this body with a real model call. Must return the Pair contract."""
    return {
        "photo_index": photo["index"],
        "room": photo["room"],
        "before": photo.get("local_path"),
        "after": None,
        "status": "stub",
        "model": None,
        "prompt": None,
        "notes": None,
    }


def generate(lead: dict, out_dir: str | Path) -> list[dict]:
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    listing = lead["properties"][0].get("listing") or {}
    brief = lead.get("design_brief") or {}
    return [_generate_one(p, brief, out) for p in select_photos(listing)]
