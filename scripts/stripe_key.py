"""Resolve a Stripe key without the CLI login flow.

The CLI's browser login can trip an Ubuntu keyring or polkit prompt, which is a system
password prompt and nothing to do with Stripe. This helper bypasses it: the key is read
from a file the owner writes, or from the environment, and passed straight to the
`stripe` binary as STRIPE_API_KEY.

Order of preference:
  1. $STRIPE_API_KEY            (agent / CI)
  2. ~/.config/stripe/live_key.secret   (owner-written file, chmod 600)
  3. live_mode_api_key in ~/.config/stripe/config.toml

The value is never printed. Callers print only the last four characters if they must.
"""
from __future__ import annotations

import os
import tomllib
from pathlib import Path

KEY_FILE = Path.home() / ".config" / "stripe" / "live_key.secret"
CONFIG = Path.home() / ".config" / "stripe" / "config.toml"


def _clean(k: str) -> str:
    return k.strip().strip('"').strip("'")


def get_key() -> tuple[str | None, str]:
    """Returns (key, source). key is None if nothing usable is configured."""
    env = os.environ.get("STRIPE_API_KEY", "").strip()
    if env:
        return _clean(env), "environment"

    if KEY_FILE.exists():
        k = _clean(KEY_FILE.read_text())
        if k:
            return k, f"file ({KEY_FILE})"

    if CONFIG.exists():
        try:
            cfg = tomllib.loads(CONFIG.read_text())
        except Exception:
            cfg = {}
        for name, tbl in cfg.items():
            if isinstance(tbl, dict):
                k = tbl.get("live_mode_api_key")
                if k:
                    return _clean(k), f"config [{name}]"
    return None, "none"


def stripe_env() -> dict:
    key, _ = get_key()
    env = dict(os.environ)
    if key:
        env["STRIPE_API_KEY"] = key
    return env


if __name__ == "__main__":
    key, src = get_key()
    if not key:
        print("no key found: set STRIPE_API_KEY or write", KEY_FILE)
        raise SystemExit(1)
    print(f"key source: {src}   suffix: …{key[-4:]}   length: {len(key)}")
