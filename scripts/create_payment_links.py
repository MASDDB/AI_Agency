#!/usr/bin/env python3
"""Create Stripe Payment Links for the purchasable ladder items.

Reads stripe-catalog.json (written by provision_stripe.py) and creates one link per
price that appears on the site. Idempotent by listing existing links and matching the
price id, because Stripe's search index does not reliably match metadata.

Writes checkout-links.json for the site to import.
"""
import json, subprocess, sys
from pathlib import Path
from stripe_key import stripe_env

ROOT = Path(__file__).resolve().parent.parent
CATALOG = ROOT / "stripe-catalog.json"
OUT = ROOT / "checkout-links.json"

WANTED = [
    ("speed-to-customer", "standard_monthly", "Speed-to-Customer — Standard"),
    ("speed-to-customer", "done_for_you_monthly", "Speed-to-Customer — Done-for-you"),
    ("after-hours-coverage", "after_hours_monthly", "After-Hours Coverage"),
    ("after-hours-coverage", "overflow_monthly", "After-Hours + Overflow"),
    ("after-hours-coverage", "always_on_monthly", "Always-On Reception"),
    ("recovery-sprint", "sprint", "Recovery Sprint"),
]


def stripe(*args):
    p = subprocess.run(["stripe", *args], capture_output=True, text=True, env=stripe_env())
    if p.returncode != 0:
        sys.exit(f"stripe {' '.join(args[:2])} failed: {p.stderr.strip()[:300]}")
    return json.loads(p.stdout)


def main():
    cat = json.loads(CATALOG.read_text())
    existing = stripe("payment_links", "list", "--limit", "100").get("data", [])
    by_price = {}
    for link in existing:
        items = link.get("line_items") or {}
        data = items.get("data") or []
        # line_items are not expanded on list; fall back to url match later
        for it in data:
            pid = (it.get("price") or {}).get("id")
            if pid:
                by_price[pid] = link.get("url")

    out = {}
    for slug, key, label in WANTED:
        # Authoritative: resolve the price by lookup_key from the API, never from a cached file.
        prod_id = cat["products"][slug]["id"]
        plist = stripe("prices", "list", "--product", prod_id, "--limit", "100").get("data", [])
        price = next((q["id"] for q in plist if q.get("lookup_key") == key), None)
        if not price:
            print(f"  skip {slug}/{key}: no price with that lookup_key")
            continue
        if price in by_price and by_price[price]:
            print(f"  exists  {label:<38} {by_price[price]}")
            out[label] = by_price[price]
            continue
        link = stripe(
            "payment_links", "create",
            "-d", f"line_items[0][price]={price}",
            "-d", "line_items[0][quantity]=1",
            "-d", "allow_promotion_codes=true",
            "-d", "billing_address_collection=required",
            "-d", "phone_number_collection[enabled]=true",
            "-d", "metadata[source]=DR-2026-11-28-01",
            "-d", f"metadata[ladder]={slug}/{key}",
        )
        out[label] = link["url"]
        print(f"  created {label:<38} {link['url']}")

    OUT.write_text(json.dumps(out, indent=2) + "\n")
    print(f"\n{len(out)} links written to {OUT.name}")


if __name__ == "__main__":
    main()
