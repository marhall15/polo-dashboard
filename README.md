# The Global Polo Dashboard

A single-page dashboard blog tracking the latest polo from every global region, aggregated from the sport's primary press, federations and broadcasters.

**Live site:** https://marhall15.github.io/polo-dashboard/

---

## What it covers

| Section | Contents |
|---|---|
| **Triple Crown tracker** | Live status of the three Argentine legs — Hurlingham, Tortugas, Palermo |
| **The Wire** | 50 filterable stories across 7 regions |
| **Results ledger** | 32 finals from the 2026 global high-goal calendar, each linked to its source |
| **What's Next** | Forward calendar through to May 2027 |
| **Drills & Stick-and-Ball** | 12 sourced drills plus a four-shots reference, filterable by type |
| **The Tactics Board** | Interactive 4v4 grass and 3v3 arena strategy boards with movable riders, ball routes, tactical arrows and animated playback |
| **The Forum** | Community discussion, powered by GitHub Discussions via giscus |
| **Where to Watch** | Broadcasters and streaming platforms by region |
| **The Source Desk** | 28 outlets, federations and clubs |

Regions tracked: Argentina & South America, USA & North America, UK & Europe, Middle East, Asia, Africa, Oceania.

## The drills section

Every drill cites a named coach, club or governing-body rulebook. The mounted drills are built on rule text quoted from the HPA Blue Book and the USPA Rulebook.

Two deliberate omissions, both common online but unverifiable against a primary source:

- **No solo figure-of-eight ball-control drill.** The only verified "figure of eight" in polo is an unrelated six-rider team formation.
- **No "polo pit."** The apparatus is a **wooden horse**, housed in a hitting cage.

**Equipment rules differ by jurisdiction** and the page shows both: the HPA mandates eye protection for all players (since March 2026) and knee pads; the USPA mandates eye protection only for under-18s and does not require knee pads in its rule text. Helmet standards differ as well — NOCSAE ND050 for the USPA, a wider list of equestrian standards for the HPA.

## The tactics board

Open **Strategy** in the top navigation. Choose **Grass polo (4 v 4)** or
**Arena polo (3 v 3)**; each format keeps its own board while the page is open.

- **Move:** drag any numbered rider or the white ball to set its starting position.
- **Draw route:** choose a rider or ball, then drag or tap on the pitch to add
  waypoints. Repeat to extend the route. Moving a starting marker leaves its
  existing route waypoints in place.
- **Draw arrow:** drag to add gold tactical annotations. These do not animate.
- **Play / Pause / Replay:** all routes animate together over the selected
  duration. Scrub **Play progress** to inspect a moment, or **Rewind** to return
  to the starting formation. Editing rewinds playback without changing starts.
- **Clear selected route**, **Clear all drawings**, **Reset formation** and
  **Undo edit** support revising plays. Undo retains up to 50 edits per format.

Keyboard users can select riders or the ball from the dropdown, or tab to a
pitch marker. Arrow keys move a focused marker in Move mode or append waypoints
in Draw route mode; hold Shift for larger steps. Enter or Space selects a marker.

The grass board uses a 300 × 160 yard reference layout with goal posts and
30/60-yard guides. The enclosed arena uses a 300 × 150 foot reference layout
with end-wall goals. The formats are not rendered at the same physical scale.
This is an illustrative coaching tool, not a match engine: it does not enforce
rules, detect collisions or simulate AI opponents. Routes and positions are
page-local and are cleared on reload.

## The forum

Discussion runs on **[GitHub Discussions](https://github.com/marhall15/polo-dashboard/discussions)**, embedded in the page with [giscus](https://giscus.app).

> **Setup requirement:** the [giscus GitHub App](https://github.com/apps/giscus) must be installed on this repository before visitors can post from the embedded widget. Until then the page falls back to a button linking to Discussions directly.

Posting requires a GitHub account. To open it to a wider audience later, swap the `mountGiscus()` block in `js/app.js` for a Disqus embed or point at a hosted Discourse instance — the surrounding markup stays the same.

## Sources

Aggregates and links to reporting by Pololine, the USPA, PoloCam TV, La Dolfina, Los Machitos, the AAP, Prensa Polo, the HPA, Polo Times, POLO+10, FIP and others. It does not reproduce their articles — every result, score and date carries a link to its primary source.

Items that could not be independently verified are labelled as such in the copy rather than stated as fact.

## Structure

```
index.html        # page shell and section markup
css/styles.css    # dark "turf & brass" theme
js/data.js        # all content — edit this to update the dashboard
js/app.js         # render layer, reads window.POLO_DATA
js/simulator.js   # self-contained SVG tactics board and playback
```

No build step, no dependencies, no backend.

## Updating content

All content lives in `js/data.js` as a single `window.POLO_DATA` object:

- `meta.updated` / `meta.edition` — the dateline shown in the hero
- `meta.stats` — the five headline figures
- `crown.legs` — the Triple Crown tracker cards
- `stories` — The Wire. Set `region` to one of the `regions[].id` values
- `results` — the results ledger table
- `calendar` — the forward calendar
- `drills` — the drills section: `primer`, `categories`, `shots`, `items`, `note`
- `forum` — giscus config, board rules and category links
- `watch` / `sources` — the broadcaster and source directories

Every story and result takes a `sources: [{ name, url }]` array, which renders as the linked attributions in the card footer.

## Custom domain

The site is served by GitHub Pages, so a custom domain is two independent pieces that must be done **in this order**:

1. **DNS at the registrar** — point the domain at GitHub's servers.
2. **GitHub Pages** — tell Pages which domain to answer to.

> **Order matters.** Do step 2 first and Pages immediately starts 301-redirecting the working `marhall15.github.io/polo-dashboard/` address to a domain that doesn't resolve yet — the site is effectively offline until DNS catches up.

### 1. DNS records

For an apex domain (`example.com`) you need four `A` records, because apex domains can't use `CNAME`:

| Type  | Name  | Value                   |
|-------|-------|-------------------------|
| A     | `@`   | `185.199.108.153`       |
| A     | `@`   | `185.199.109.153`       |
| A     | `@`   | `185.199.110.153`       |
| A     | `@`   | `185.199.111.153`       |
| CNAME | `www` | `marhall15.github.io`   |

Notes that catch people out:

- The `www` CNAME target is **`marhall15.github.io`** — the account domain, with **no `/polo-dashboard` path**. GitHub works out the repo from the Pages config.
- Registrars ship a **parked A record** and often a `www` CNAME pointing at their own holding page. Both must be **deleted or edited**, not just added alongside — leftover records make the domain resolve to the wrong place intermittently.
- Any **domain forwarding / redirect** feature must be off. It silently overrides the DNS records.
- `AAAA` records for IPv6 are optional: `2606:50c0:8000::153` through `...8003::153`.

### 2. Attach it to Pages

Once DNS is saved, use the helper — it re-checks DNS and **refuses to act** until the records are correct, which is the safety property that matters:

```bash
./scripts/attach-domain.sh            # check DNS only, changes nothing
./scripts/attach-domain.sh --apply    # attach, once DNS is correct
```

It sets the Pages custom domain, waits for the build, enables HTTPS (retrying while GitHub provisions the certificate), and verifies every asset over the new domain.

Equivalent manual route: repo **Settings → Pages → Custom domain**, then tick **Enforce HTTPS** once the certificate finishes provisioning.

### Afterwards

- The old `marhall15.github.io/polo-dashboard/` URL **301-redirects** to the new domain. That's expected, and the daily automation treats a redirect that resolves to 200 as healthy.
- All asset paths in `index.html` are relative, so nothing needs changing when the site moves from a `/polo-dashboard/` subpath to the domain root.
- HTTPS can take up to an hour to go green while the certificate is issued.

## Running locally

```bash
python3 -m http.server 8787
# then open http://127.0.0.1:8787
```

## Browser regression checks

The optional simulator tests use Python and Playwright; the site itself still
has no runtime dependencies. The tests start their own local HTTP server.

```bash
python3 -m venv .venv
.venv/bin/pip install playwright
.venv/bin/playwright install chromium
.venv/bin/python scripts/test-simulator.py
```

To use an existing Chrome installation instead of downloading Chromium, skip
the install command and set `POLO_BROWSER_PATH` to its executable path when
running the tests.

## Licence

Content summaries and original editorial are © the repository owner. All linked reporting remains the property of its respective publisher.
