#!/usr/bin/env bash
# Tells Bing and the other IndexNow search engines (not Google) that the site's pages changed,
# so they fetch them again soon. Run it by hand AFTER publishing the live site:
#
#   bash scripts/indexnow.sh
#
# It reads the live sitemap and sends its addresses in one request. The key below is public by
# design: IndexNow checks that the same key is served at https://solofactory.ai/<key>.txt
# (public/<key>.txt in this repository). It sends nothing else, and promises no indexing.
set -euo pipefail

HOST=solofactory.ai
KEY=e1c9fb74a5754762f5baded3d6e292c5

if ! curl -fsS "https://$HOST/$KEY.txt" | grep -q "$KEY"; then
  echo "The key file is not live yet at https://$HOST/$KEY.txt. Publish the site first." >&2
  exit 1
fi

URLS=$(curl -fsS "https://$HOST/sitemap.xml" | grep -oE '<loc>[^<]+</loc>' | sed -E 's#</?loc>##g')
LIST=$(printf '%s\n' "$URLS" | awk 'BEGIN { printf "[" } { printf "%s\"%s\"", (NR > 1 ? "," : ""), $0 } END { printf "]" }')

curl -sS -o /dev/null -w 'IndexNow answered %{http_code} (200 or 202 means received)\n'   -X POST "https://api.indexnow.org/indexnow"   -H "Content-Type: application/json; charset=utf-8"   -d "{\"host\":\"$HOST\",\"key\":\"$KEY\",\"keyLocation\":\"https://$HOST/$KEY.txt\",\"urlList\":$LIST}"
