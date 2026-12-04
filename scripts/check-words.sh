#!/usr/bin/env bash
# Blocks a commit if README or UI strings contain banned words.
# Called by the Kiro hook (hook JSON arrives on stdin) or directly with --force.
set -u
cd "$(dirname "$0")/.."

if [ "${1:-}" != "--force" ]; then
  input="$(cat)"
  case "$input" in
    *"git commit"*) ;;
    *) exit 0 ;;
  esac
fi

hits="$(grep -rniE '\b(price|fee|charge|revenue)(s|d)?\b' README.md index.html src 2>/dev/null)"
if [ -n "$hits" ]; then
  echo "Banned word found (price, fee, charge, revenue). Remove it before committing:" >&2
  echo "$hits" >&2
  exit 2
fi
echo "Banned-word check passed."
exit 0
