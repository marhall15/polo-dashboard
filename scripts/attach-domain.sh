#!/usr/bin/env bash
#
# attach-domain.sh — safely point a custom domain at this GitHub Pages site.
#
# Ordering matters. If you tell GitHub Pages about the domain BEFORE DNS is
# pointing at GitHub, Pages starts 301-redirecting the working github.io
# address to a domain that doesn't resolve yet — which takes the live site
# down until DNS catches up.
#
# So this script refuses to do anything until it can see correct DNS.
#
# Usage:
#   ./scripts/attach-domain.sh                      # check DNS only, change nothing
#   ./scripts/attach-domain.sh --apply              # attach once DNS is correct
#   ./scripts/attach-domain.sh --apply other.com    # use a different domain
#
set -euo pipefail

REPO="marhall15/polo-dashboard"
DOMAIN="globalpolodashboard.com"
APPLY="no"

for arg in "$@"; do
  case "$arg" in
    --apply) APPLY="yes" ;;
    -*)      echo "unknown flag: $arg" >&2; exit 2 ;;
    *)       DOMAIN="$arg" ;;
  esac
done

# GitHub Pages apex IPv4 addresses. Published by GitHub and stable for years,
# but worth re-checking against GitHub's docs if this ever starts failing:
# https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site
GH_IPS="185.199.108.153 185.199.109.153 185.199.110.153 185.199.111.153"

USER="${REPO%%/*}"
NAME="${REPO##*/}"

say()  { printf '%s\n' "$*"; }
ok()   { printf '  \033[32mok\033[0m    %s\n' "$*"; }
warn() { printf '  \033[33mwarn\033[0m  %s\n' "$*"; }
bad()  { printf '  \033[31mfail\033[0m  %s\n' "$*"; }

say ""
say "Domain:  $DOMAIN"
say "Repo:    $REPO"
if [ "$APPLY" = yes ]; then
  say "Mode:    APPLY — this will change live settings"
else
  say "Mode:    check only — nothing will change"
fi
say ""
say "DNS preflight"

# --- apex A records -----------------------------------------------------------
APEX_A="$(dig +short "$DOMAIN" A 2>/dev/null | sort || true)"
MATCHED=0
MISSING=""
for ip in $GH_IPS; do
  if printf '%s\n' "$APEX_A" | grep -qx "$ip"; then
    MATCHED=$((MATCHED + 1))
  else
    MISSING="$MISSING $ip"
  fi
done

GH_RE="$(echo $GH_IPS | tr ' ' '|')"
STRAY="$(printf '%s\n' "$APEX_A" | grep -v '^$' | grep -vE "$GH_RE" || true)"

if [ "$MATCHED" -eq 4 ]; then
  ok "apex $DOMAIN resolves to all four GitHub Pages IPs"
elif [ "$MATCHED" -gt 0 ]; then
  warn "apex has only $MATCHED of 4 GitHub IPs — missing:$MISSING"
else
  bad "apex $DOMAIN does not point at GitHub Pages"
  [ -n "$APEX_A" ] && bad "currently resolves to: $(echo $APEX_A | tr '\n' ' ')"
fi

if [ -n "$STRAY" ]; then
  bad "extra non-GitHub A records present: $(echo $STRAY | tr '\n' ' ')"
  bad "delete these, or the domain will load the wrong site intermittently"
fi

# --- www CNAME ----------------------------------------------------------------
WWW_T="$(dig +short "www.$DOMAIN" CNAME 2>/dev/null | sed 's/\.$//' || true)"
if [ "$WWW_T" = "$USER.github.io" ]; then
  ok "www.$DOMAIN is a CNAME to $USER.github.io"
elif [ -n "$WWW_T" ]; then
  warn "www.$DOMAIN points at '$WWW_T' (expected $USER.github.io)"
else
  warn "www.$DOMAIN has no CNAME — optional, but recommended"
fi

READY="no"
if [ "$MATCHED" -eq 4 ] && [ -z "$STRAY" ]; then READY="yes"; fi

say ""
if [ "$READY" != yes ]; then
  say "Not ready. Fix the DNS records above at your registrar first."
  say "Propagation takes anywhere from ~10 minutes to a few hours after saving."
  say ""
  say "Required records:"
  for ip in $GH_IPS; do say "  A      @     $ip"; done
  say "  CNAME  www   $USER.github.io"
  say ""
  exit 1
fi

ok "DNS looks correct"
say ""

if [ "$APPLY" != yes ]; then
  say "Re-run with --apply to attach the domain."
  exit 0
fi

# --- attach -------------------------------------------------------------------
say "Attaching domain to GitHub Pages..."
gh api -X PUT "repos/$REPO/pages" -f "cname=$DOMAIN" --silent
ok "custom domain set (GitHub writes the CNAME file into the repo)"

say "Waiting for the Pages build..."
for _ in $(seq 1 30); do
  st="$(gh api "repos/$REPO/pages/builds/latest" --jq '.status' 2>/dev/null || echo '')"
  if [ "$st" = "built" ]; then ok "build complete"; break; fi
  if [ "$st" = "errored" ]; then bad "Pages build errored"; exit 1; fi
  sleep 10
done

# HTTPS needs a Let's Encrypt certificate, which GitHub provisions
# automatically. That can take a minute or up to an hour, so retry quietly
# rather than treating an early failure as fatal.
say "Requesting HTTPS enforcement (cert provisioning can take up to an hour)..."
for _ in $(seq 1 20); do
  if gh api -X PUT "repos/$REPO/pages" -F "https_enforced=true" --silent 2>/dev/null; then
    ok "HTTPS enforced"
    break
  fi
  sleep 30
done

say ""
say "Verifying the live site..."
for path in "" "css/styles.css" "js/data.js" "js/app.js"; do
  code="$(curl -sL -o /dev/null -w '%{http_code}' "https://$DOMAIN/$path" || echo 000)"
  if [ "$code" = "200" ]; then ok "https://$DOMAIN/$path"; else bad "https://$DOMAIN/$path -> $code"; fi
done

old="$(curl -s -o /dev/null -w '%{http_code}' "https://$USER.github.io/$NAME/" || echo 000)"
say ""
say "Old address returns $old — a 301 here is correct, it now redirects to the domain."
say "Done."
