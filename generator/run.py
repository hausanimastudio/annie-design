#!/usr/bin/env python3
"""Proposal generator: lead file -> audit -> images -> proposal.html (+ .pdf).

    python generator/run.py leads/big-blue-house.json
    python generator/run.py leads/big-blue-house.json --out pilot/big-blue-house/proposal --pdf
    python generator/run.py leads/big-blue-house.json --rescrape --photos pilot/big-blue-house/photos

Stages, each importable on its own:
  scrape_listing.parse   listing URL -> listing dict (only with --rescrape)
  audit.audit            lead -> findings
  images.generate        lead -> before/after pairs (stubbed)
  render.render_html     everything -> one self-contained HTML

Annie's own copy (bio, offer, tiers, benefits, CTA) lives in generator/annie.json and
is the same for every lead. Everything that varies by lead comes from the lead file.
"""

from __future__ import annotations

import argparse
import json
import sys
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))

import audit as audit_mod  # noqa: E402
import images  # noqa: E402
import render  # noqa: E402
import scrape_listing  # noqa: E402

HERE = Path(__file__).parent


def load(p: Path) -> dict:
    return json.loads(p.read_text(encoding="utf-8"))


def save(p: Path, d: dict) -> None:
    p.write_text(json.dumps(d, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("lead", type=Path)
    ap.add_argument("--out", type=Path, help="Output directory (default: pilot/<id>/proposal)")
    ap.add_argument("--pdf", action="store_true", help="Also print to PDF with headless Edge")
    ap.add_argument("--rescrape", action="store_true", help="Re-fetch the listing before generating")
    ap.add_argument("--photos", type=Path, help="With --rescrape: download photos here (gitignored dir)")
    a = ap.parse_args()

    lead = load(a.lead)
    annie = load(HERE / "annie.json")
    out_dir = a.out or Path("pilot") / lead["id"] / "proposal"

    prop = lead["properties"][0]
    if a.rescrape or not prop.get("listing"):
        html = scrape_listing.fetch(prop["url"])
        prop["listing"] = scrape_listing.parse(html, prop["url"])
        if a.photos:
            scrape_listing.download_photos(prop["listing"], a.photos)
        lead.setdefault("provenance", []).append({"date": str(date.today()), "by": "generator", "what": "re-scraped listing"})
        save(a.lead, lead)
        print(f"scraped: {prop['listing']['title']!r}, {len(prop['listing']['photos'])} photos")

    findings = audit_mod.audit(lead)
    pairs = images.generate(lead, Path("pipeline/output") / lead["id"])
    html_path = render.render_html(lead, findings, pairs, annie, out_dir / "proposal.html")
    print(f"audit: {len(findings['lead_findings'])} lead, {findings['fix_count']} fix, {findings['keep_count']} keep")
    print(f"images: {len(pairs)} pairs, status {pairs[0]['status'] if pairs else 'none'}")
    print(f"wrote {html_path} ({html_path.stat().st_size // 1024} KB)")

    if a.pdf:
        pdf = render.html_to_pdf(html_path, out_dir / "proposal.pdf")
        print(f"wrote {pdf}" if pdf else "pdf: no headless browser found")

    if lead["status"] in ("new", "profiled", "audited"):
        lead["status"] = "proposal_drafted"
        lead.setdefault("provenance", []).append({"date": str(date.today()), "by": "generator", "what": f"drafted proposal to {out_dir}"})
        save(a.lead, lead)


if __name__ == "__main__":
    main()
