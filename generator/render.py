"""Lead + audit + image pairs -> proposal HTML (and PDF via headless Edge).

The proposal follows the D4 structure in this order: who Annie is, the offer, the audit,
the solution, the benefits, before/after examples, how to book a call. Every personalised
phrase is computed here from the lead file and passed to the template as `copy`, so the
template stays dumb and the personalisation logic stays testable.

Images are embedded as base64 so the HTML is one self-contained file that can be sent
as-is or printed to PDF. Fonts are linked from Google Fonts for screen; the PDF print
embeds nothing, which is acceptable for a draft and a known limitation (see the Heritage
repo for the base64-font approach when the brand exists, T13).
"""

from __future__ import annotations

import base64
import mimetypes
import shutil
import subprocess
from pathlib import Path

from jinja2 import Environment, FileSystemLoader, select_autoescape

HERE = Path(__file__).parent
EDGE = Path(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe")


def data_uri(path: str | None) -> str | None:
    if not path:
        return None
    p = Path(path)
    if not p.exists():
        return None
    mime = mimetypes.guess_type(p.name)[0] or "image/jpeg"
    return f"data:{mime};base64,{base64.b64encode(p.read_bytes()).decode()}"


def build_copy(lead: dict, audit: dict) -> dict:
    """Every sentence that depends on who the lead is."""
    c = lead["contact"]
    prop = lead["properties"][0]
    l = prop.get("listing") or {}
    host = l.get("host") or {}
    found = c.get("found_via") or {}
    brief = lead.get("design_brief") or {}
    hooks = (lead.get("outreach") or {}).get("hooks") or []

    name = c.get("greeting_name") or c.get("display_name") or host.get("name") or "there"
    title = l.get("title") or "your place"
    short_title = title.split("·")[0].strip()
    where = l.get("location") or c.get("location") or "your area"

    # How we found them: the single most personalising sentence in the document.
    if found.get("platform", "").startswith("facebook") and found.get("name"):
        found_line = f"I came across {short_title} in the {found['name']} group"
    elif found.get("platform"):
        found_line = f"I came across {short_title} on {found['platform'].replace('_', ' ')}"
    else:
        found_line = f"I came across {short_title}"

    # Rooms summary
    rooms = []
    if l.get("bedrooms"):
        rooms.append(f"{l['bedrooms']} bedroom{'s' if l['bedrooms'] != 1 else ''}")
    if l.get("baths"):
        b = l["baths"]
        rooms.append(f"{int(b) if float(b).is_integer() else b} bath")
    if l.get("person_capacity"):
        rooms.append(f"sleeps {l['person_capacity']}")
    rooms_line = ", ".join(rooms)

    # What already works: keep-findings first, then the brief's keep list.
    keeps = [f["headline"] for r in audit["rooms"] for f in r["findings"] if f["severity"] == "keep"]
    keeps += [k for k in brief.get("keep") or [] if k not in keeps]

    lead_f = audit["lead_findings"][0] if audit["lead_findings"] else None

    return {
        "greeting": f"Hi {name},",
        "found_line": found_line,
        "property_line": f"{l.get('property_type') or 'Home'} in {where}" + (f", {rooms_line}" if rooms_line else ""),
        "hook_lines": hooks,
        "opening_headline": lead_f["headline"] if lead_f else f"What is holding {short_title} back",
        "opening_detail": lead_f["detail"] if lead_f else "",
        "keeps": keeps,
        "direction": brief.get("direction") or "A calmer, more considered version of the house you already have: fewer, better pieces, one palette, lighting that flatters the rooms in photos.",
        "priorities": brief.get("priorities") or [],
        "short_title": short_title,
        "host_proof": (
            f"You already know how to host: {host.get('review_count')} reviews at {host.get('rating')} says so."
            if host.get("review_count") else ""
        ),
    }


def render_html(lead: dict, audit: dict, pairs: list[dict], annie: dict, out_path: Path) -> Path:
    env = Environment(loader=FileSystemLoader(HERE / "templates"), autoescape=select_autoescape(["html"]))
    tpl = env.get_template("proposal.html")
    l = lead["properties"][0].get("listing") or {}
    photos_by_index = {p["index"]: p for p in l.get("photos") or []}

    # Embed images. Pairs carry before/after; audit findings with a photo_index get a thumb.
    for pr in pairs:
        pr["before_uri"] = data_uri(pr.get("before"))
        pr["after_uri"] = data_uri(pr.get("after"))
    for r in audit["rooms"]:
        for f in r["findings"]:
            p = photos_by_index.get(f.get("photo_index"))
            f["thumb_uri"] = data_uri(p.get("local_path")) if p else None
    hero_uri = data_uri(photos_by_index[17]["local_path"]) if 17 in photos_by_index and photos_by_index[17]["room"] == "exterior" else None
    if not hero_uri:
        ext = next((p for p in photos_by_index.values() if p["room"] == "exterior"), None)
        hero_uri = data_uri(ext["local_path"]) if ext else None

    html = tpl.render(lead=lead, listing=l, audit=audit, pairs=pairs, annie=annie,
                      copy=build_copy(lead, audit), hero_uri=hero_uri)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(html, encoding="utf-8")
    return out_path


def html_to_pdf(html_path: Path, pdf_path: Path) -> Path | None:
    exe = EDGE if EDGE.exists() else shutil.which("msedge") or shutil.which("chrome")
    if not exe:
        return None
    pdf_path = pdf_path.resolve()  # Edge resolves a relative path against its own cwd
    subprocess.run(
        [str(exe), "--headless", "--disable-gpu", "--no-pdf-header-footer",
         f"--print-to-pdf={pdf_path}", html_path.resolve().as_uri()],
        check=True, capture_output=True, timeout=120,
    )
    return pdf_path if pdf_path.exists() else None
