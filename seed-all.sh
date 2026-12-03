#!/bin/bash
# Rebuilds every page from scratch. Safe to re-run: pages are upserted by slug.
#
# stdin is closed deliberately. Payload's dev schema push prompts interactively
# when a column or table is dropped or an enum renamed; with no stdin it fails
# fast instead of hanging forever behind a pipe. If that happens, the schema
# changed destructively: drop and recreate the local database, let `npm run dev`
# push the new schema once, then re-run this.
set -e
cd "$(dirname "$0")"
for f in src/seed.ts src/seed-pages.ts src/seed-pages2.ts src/seed-pages3.ts src/seed-pages4.ts src/seed-pages5.ts src/seed-pages6.ts; do
  echo "→ $f"
  node_modules/.bin/payload run "$f" < /dev/null 2>&1 \
    | grep -E "page:|post seeded|seed complete|FAILED|error" || true
done
