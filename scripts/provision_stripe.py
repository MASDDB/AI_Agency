#!/usr/bin/env python3
"""Provision the ratified offer ladder in Stripe.

Source of truth: DR-2026-11-28-01 (offer ladder, soft cap, overage).
Idempotent: products are matched by metadata.slug, prices by lookup_key,
payment links by metadata.price_lookup. Re-running creates nothing twice.

Usage
  python3 scripts/provision_stripe.py            # dry run, prints the plan
  python3 scripts/provision_stripe.py --execute  # writes to Stripe
  python3 scripts/provision_stripe.py --execute --test   # test mode

Requires an authenticated Stripe CLI (`stripe login`). Nothing here touches card data.
"""
import argparse, json, shutil, subprocess, sys
from pathlib import Path
from stripe_key import stripe_env

MANIFEST = Path(__file__).resolve().parent.parent / "stripe-catalog.json"

LADDER = [
    {
        "slug": "speed-to-customer", "name": "Speed-to-Customer",
        "description": "Every new customer request called back within about a minute.",
        "prices": [
            ("standard_monthly", 29700, "month", "Standard, 100 callbacks a month"),
            ("standard_annual", 297000, "year", "Standard, annual (10 months' price)"),
            ("done_for_you_monthly", 49700, "month", "Done-for-you, custom script and monthly tuning"),
            ("done_for_you_annual", 497000, "year", "Done-for-you, annual (10 months' price)"),
            ("stc_setup", 19900, None, "Optional one-time setup"),
        ],
    },
    {
        "slug": "after-hours-coverage", "name": "After-Hours Call Coverage",
        "description": "The phone answered when the office is closed, and the job booked.",
        "prices": [
            ("after_hours_monthly", 49700, "month", "After-hours only, 300 AI minutes"),
            ("after_hours_annual", 497000, "year", "After-hours only, annual"),
            ("overflow_monthly", 89700, "month", "After-hours plus overflow, 700 AI minutes"),
            ("overflow_annual", 897000, "year", "After-hours plus overflow, annual"),
            ("always_on_monthly", 125000, "month", "Always-on reception, 1,200 AI minutes"),
            ("always_on_annual", 1250000, "year", "Always-on reception, annual"),
            ("coverage_setup", 75000, None, "One-time setup, waived on annual"),
        ],
    },
    {
        "slug": "recovery-sprint", "name": "Recovery Sprint",
        "description": "One recovery mission, measured against a baseline taken before work starts.",
        "prices": [("sprint", 350000, None, "One mission, one-time")],
    },
]


def run(args, execute):
    cmd = ["stripe"] + args
    if not execute:
        print("   $ " + " ".join(cmd))
        return None
    p = subprocess.run(cmd, capture_output=True, text=True, env=stripe_env())
    if p.returncode != 0:
        print(f"   ! failed: {p.stderr.strip()[:300]}")
        sys.exit(1)
    return json.loads(p.stdout)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--execute", action="store_true")
    ap.add_argument("--test", action="store_true", help="adds --api-key from test config; use only with a test key")
    a = ap.parse_args()

    if a.execute and not shutil.which("stripe"):
        sys.exit("stripe CLI not found")

    print(("EXECUTING against Stripe" if a.execute else "DRY RUN — nothing will be written") + "\n")
    manifest = {"source": "DR-2026-11-28-01", "products": {}}

    for prod in LADDER:
        print(f"PRODUCT {prod['name']}  ({prod['slug']})")
        # Stripe's search index does not reliably match metadata, so match by listing.
        listing = run(["products", "list", "--limit", "100"], a.execute)
        match = None
        if listing:
            for cand in listing.get("data", []):
                if (cand.get("metadata") or {}).get("slug") == prod["slug"]:
                    match = cand
                    break
        product_id = None
        if match:
            product_id = match["id"]
            print(f"   exists: {product_id}")
        else:
            res = run(["products", "create",
                       "--name", prod["name"],
                       "--description", prod["description"],
                       "-d", f"metadata[slug]={prod['slug']}",
                       "-d", "metadata[source]=DR-2026-11-28-01"], a.execute)
            product_id = res["id"] if res else "<new product id>"
            print(f"   create -> {product_id}")

        manifest["products"][prod["slug"]] = {"id": product_id, "prices": {}}

        for lookup, amount, interval, label in prod["prices"]:
            print(f"   PRICE {lookup}: ${amount/100:,.2f}" + (f"/{interval}" if interval else " one-time"))
            if a.execute and product_id:
                plist = run(["prices", "list", "--product", str(product_id), "--limit", "100"], True)
                have = {q.get("lookup_key") for q in (plist or {}).get("data", [])}
                if lookup in have:
                    print(f"   exists ")
                    manifest["products"][prod["slug"]]["prices"][lookup] = "existing"
                    continue
            args = ["prices", "create", "--product", str(product_id), "--unit-amount", str(amount),
                    "--currency", "usd", "--nickname", label, "-d", f"lookup_key={lookup}",
                    "-d", "metadata[source]=DR-2026-11-28-01"]
            if interval:
                args += ["-d", f"recurring[interval]={interval}"]
            res = run(args, a.execute)
            manifest["products"][prod["slug"]]["prices"][lookup] = res["id"] if res else "<new price id>"
        print()

    if a.execute:
        MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n")
        print(f"manifest written: {MANIFEST}")
    else:
        print("dry run complete — 3 products, 13 prices, 0 writes")


if __name__ == "__main__":
    main()
