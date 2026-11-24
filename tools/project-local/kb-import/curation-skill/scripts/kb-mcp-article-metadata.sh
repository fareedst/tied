#!/usr/bin/env bash
# Prints JSON metadata for one KB article via MCP (no body in default output path).
set -euo pipefail

ARTICLE_ID="${1:-}"
if [[ -z "${ARTICLE_ID}" ]]; then
  echo "Usage: $(basename "$0") <articleId>" >&2
  exit 1
fi

AUTH="${PERSANTE_MCP_BASIC:-${REMOTE_HTTP_MCP_AUTHORIZATION:-}}"
URL="${REMOTE_KB_MCP_URL:-https://kb.persante.com/mcp}"

if [[ -z "${AUTH}" ]]; then
  echo "DIAGNOSTIC: set PERSANTE_MCP_BASIC or REMOTE_HTTP_MCP_AUTHORIZATION" >&2
  exit 1
fi

curl -sS -m 60 \
  -H "Authorization: ${AUTH}" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -X POST "${URL}" \
  -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"tools/call\",\"params\":{\"name\":\"knowledge.get\",\"arguments\":{\"articleId\":\"${ARTICLE_ID}\"}}}" \
  | python3 -c "
import json,sys
d=json.load(sys.stdin)
sc=d['result']['structuredContent']
out={k:sc.get(k) for k in ['id','title','revision','etag','creationTime','modificationTime','aclRevision','contentTrust','source']}
print(json.dumps(out, indent=2))
"