# The Global Polo Dashboard

A single-page dashboard blog tracking the latest polo from every global region, aggregated from the sport's primary press, federations and broadcasters.

**Live site:** https://marhall15.github.io/polo-dashboard/

---

## What it covers

| Section | Contents |
|---|---|
| **Triple Crown tracker** | Live status of the three Argentine legs — Hurlingham, Tortugas, Palermo |
| **The Wire** | Filterable, dated stories across 7 regions |
| **Results ledger** | Sourced 2026 results, including finals, group games, deciders, qualifiers, draws and labelled penalty shootouts |
| **What's Next** | Forward calendar through mid-May 2027 |
| **Drills & Stick-and-Ball** | 12 sourced drills plus a four-shots reference, filterable by type |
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
```

No build step, no dependencies, no backend. It is four static files.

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

The ledger headline counts `results.length`, **not finals**. The Crown headline counts completed 2026 legs won by La Natividad La Dolfina, not its current winning streak. Unknown scores and runners-up stay explicitly unknown; publication dates are labelled as such when a report does not specify the match date. Draws are identified in both the event and team fields because the existing table has winner/runner-up columns. Penalty-only outcomes are labelled in both event and score fields; they are not field scores. Conflicting scores retain their source attribution rather than being resolved by arithmetic.

### Editorial coverage — 31 December 2026, edition No. 36

Reviewed the full 30–31 December gap from published edition No. 35 (`968f47f`), with clean local `main`, remote `main` and cache-busted Pages data matching byte for byte. [Jodhpur Polo's official Cup Details](https://www.jodhpurpolo.com/tournament) and [Patrika](https://www.patrika.com/jodhpur-news/jodhpur-vimal-aryan-achievers-win-golden-jubilee-21379478) confirm Vimal Arion Achievers' 7–5.5 Golden Jubilee Cup final win over V Polo on 30 December, a day before the original season programme's end. The completed event leaves the calendar. The club's results also resolve the Rajputana final (Bhutani Infra Achievers 8–5 Carysil Polo), the Navy, Abu Seir and Ladies cups, and earlier Umaid, Jasol Memorial and Vaara Rajye cups. The Hermes result conflicts with [Patrika's 25 December report](https://www.patrika.com/jodhpur-news/jodhpur-bhutan-team-big-win-five-goals-prt-21305343): 8–3.5 versus 8–4.5. Both are retained on the existing row, not duplicated. The club's Sardar Singh entry explicitly dated 2025 is excluded from the 2026 ledger.

[Dawn](https://epaper.dawn.com/DetailImage.php?StoryImage=31_12_2026_019_002) and [The Nation](https://www.nation.com.pk/31-Dec-2026/fg-din-diamond-paints-score-wins-allama-iqbal-polo-cup) report two Lahore matches and three rain-disrupted fixtures settled on penalties, not three 3–1 field results. Their FG/Din–Marinella's CN totals conflict (11–5.5 versus 11–5), as do their scorer breakdowns. [The News](https://www.thenews.pk/print/1457286-three-matches-decided-as-allama-iqbal-polo-resumes) also differs from [The Nation's 30 December report](https://www.nation.com.pk/30-Dec-2026/marinella-s-cn-stun-dp-allama-iqbal-polo-cup-resumes) on two 29 December half-goal totals; the existing rows now show both versions. [E-Pao's 31 December archive, republishing The Sangai Express](https://e-pao.net/GP.asp?src=Sport2..311226.dec26), supplies the remaining men's DGAR quarterfinals: Chingkheihunba PC-A 8–7 Luwangpokpa PC-A in an extra chukka, and AR Polo Team-A 13–3 Paradise PC. Its dateline reads 1 December, inconsistent with the archive and tournament chronology; both rows use a labelled report date, not an assumed match date. Fifteen additions bring the ledger to 230 entries, including the three penalty-only outcomes, **not 230 finals**. The completed Argentine Triple Crown remains unchanged. La Dolfina's auction announcement still supplies no sale outcome; Los Machitos now has an accessible horse-selection site, correcting the older maintenance-page description.

The seven-region review read Pololine, AAP, PoloHUB, Prensa Polo, Polo Times, POLO+10, FIP, PoloCam TV, La Dolfina, Los Machitos, PLYRS, Port Mayaca's winter-schedule page, the UAE Polo Federation and Dubai Gold Cup calendars, Daily Trust's Jos preview, Accra Polo Club's tournament pages, the Australian Polo Federation, Victorian Polo and the HPA's elapsed Windsor listing. USPA's scoreboard returned HTTP 403 with both the web reader and curl; Firstpost's Jodhpur review also returned 403, so neither its text nor search snippets were used to establish a result. The Sangai Express sports index still showed 24 December as its newest sports report. The Port Mayaca page links image-based schedules; no new match score was established from it. Results remain unverified for the Imphal women's final, Cavalier finals, Dubai Christmas final, Jos match scores, Accra Open and Yaloak, plus current Uruguay, Santa Cruz, PLYRS New Year's and Heritage Cup play beyond the explicitly dated results already carried. Accra's Open detail page still labels its fixtures **2025**, despite the current season's directory; those fixtures are not treated as 2026 results. Uruguay's calendar now labels the elapsed 30 December round as unverified, with the next announced round on 2 January. These are coverage gaps, not evidence of a globally quiet day.

Dawn's full report was accessible to the article reader, although a later curl link check returned HTTP 403; the other newly cited result articles returned 200. JavaScriptCore parsing and data-structure checks passed. Browser-canvas inspection timed out on both the local preview and live site, so rendered behavior was not verified in this run.

### Editorial coverage — 30 December 2026, edition No. 35

Reviewed 29–30 December from published edition No. 34 (`392d432`), which matched local `main`, remote `main` and Pages byte for byte. [The Sangai Express via E-Pao](https://e-pao.net/GP.asp?src=Sport2..301226.dec26) reports two 29 December Imphal men's quarterfinals: X-Polo Club 8–6 MPSC-A and MPSC-B 13–2 Luwangpokpa Den Alliance-B. Those additions bring the ledger to 215 entries, not 215 finals. The 2026 Argentine Triple Crown is unchanged.

[FIP](https://www.fippolo.com/coming-tournaments) now lists eight sides for Uruguay, including Australia, and dates the women's championship in Wellington for 24 April–2 May, in line with USPA/NPC. The 4–14 February Uruguay listing still differs from Pololine's earlier 4–12 February report. Added three fixtures from the [AAP autumn schedule](https://www.aapolo.com/noticias/detalle/8820) highlighted by PoloHUB, and covered [La Dolfina's documentary](https://polohub.net/en/news/estreno-caballos-que-hacen-historia-la-dolfina-cria-abre-las-puertas). Prensa Polo supplies [Uruguayan Women's Open venues and lineups](https://prensapolo.com/2026/12/30/ii-abierto-femenino-uruguayo/) and rechecks the [St. Moritz lineup and final day](https://prensapolo.com/2026/12/30/st-moritz-snow-polo-world-cup/). The two elapsed 29 December Jodhpur exhibitions leave the forward calendar without inferred results.

The review also checked Pololine, PoloCam TV, La Dolfina, Los Machitos, Polo Times, POLO+10, Port Mayaca, PLYRS, Pakistan Today, the UAE Polo Federation, Daily Trust, Accra Polo Club, the Australian Polo Federation and Victorian Polo. USPA's scoreboard returned HTTP 403; Port Mayaca and the republished USPA/NPC programme supplied fixture context, not match results. Scores remain unverified for the Imphal women's final, Lahore's Cavalier finals and any play after the 29 December Allama Iqbal reports, late-December Jodhpur, Dubai's Christmas final, Jos, Accra, Yaloak, Windsor, and the current Santa Cruz, PLYRS New Year's and Heritage Cup play. No 30 December results were verified for the men's Uruguayan Open at publication.

### Editorial coverage — 29 December 2026, edition No. 34

Reviewed 28–29 December from edition No. 33 (`3a8ebde`), which matched local `main`, remote `main` and Pages byte for byte. [Peak Point](https://www.peakpoint.pk/en/marinellas-cn-upset-diamond-paints-sheikhoo-steel-as-polo-cup-action-restarts/) and [UrduPoint](https://www.urdupoint.com/daily/livenews/2026-12-29/news-5063269.html) report three non-final matches after Lahore’s rain break. Two published score breakdowns do not reconcile with the stated totals; the dashboard labels those totals as reported. [PoloHUB](https://polohub.net/en/news/plyrs-palm-beach-rings-in-2027-with-the-new-year-cup) identifies Fennec Polo as PLYRS Christmas Cup champion without giving the final score or opponent. These four additions bring the ledger to 213 entries. The completed Argentine Triple Crown is unchanged.

The calendar adds the [Uruguayan Women’s Open and Santa Cruz Cup](https://www.elobservador.com.uy/polideportivo/asi-sera-la-agenda-del-polo-el-verano-2027-mira-las-fechas-confirmadas-y-los-torneos-nacionales-e-internacionales-que-habra-uruguay-n6068011), Punta Polo’s January exhibition, the PLYRS New Year’s Cup and the [U.S. Open Women’s championship](https://www.pololine.com/news/teams-to-play-the-gauntlet-of-polo-and-the-us-open-womens-championship-revealed/). [FIP’s listings](https://www.fippolo.com/coming-tournaments) are shown alongside conflicting dates from Pololine and USPA/NPC; they do not establish complete draws or match schedules. Jos now has a [day-four replay](https://www.youtube.com/watch?v=j-RsMlpLhQY), not verified scores. The elapsed Indian Navy Admiral’s Polo Cup was removed from the calendar without inferring an outcome.

The seven-region review also read Prensa Polo, AAP, Polo Times, POLO+10, PoloCam TV, La Dolfina, Los Machitos, the UAE Polo Federation, Daily Trust, Accra Polo Club, the Australian Polo Federation and Victorian Polo. USPA pages returned HTTP 403; accessible coverage and the republished USPA/NPC schedule supported the U.S. fixture updates. Results remain unverified for the Cavalier Cup, the Imphal championship rounds after 27 December, Jodhpur’s late-December fixtures, Dubai’s Christmas final, Accra, Windsor and Yaloak, as well as Jos match scores.

### Editorial coverage — 28 December 2026, edition No. 33

Reviewed 27–28 December from published edition No. 32 (`53a0902`), which matched local `main`, remote `main` and the cache-busted Pages data byte for byte. [PoloHUB](https://polohub.net/en/news/rn-los-tapiales-indarte-y-cria-opati-arrancaron-ganando-en-el-74) and [Prensa Polo](https://prensapolo.com/2026/12/28/74-abierto-uruguayo-de-polo/) report the 74th Uruguayan Open's first day. The [USPA scoreboard](https://www.uspolo.org/tournaments/scoreboard), read with curl after the web reader returned 403, gives ConcordEquityGroup.com 13–12 AJT/Santa Clara in Wellington's NPC Opening Classic. [E-Pao, republishing The Sangai Express](https://e-pao.net/ge.asp?heading=Sport3&src=281226), confirms the DGAR women's final pairing. Five additions bring the ledger to 209 entries, not 209 finals. Prensa Polo's [Gauntlet 2027](https://prensapolo.com/2026/12/28/usa-fechas-y-equipos-gauntlet-of-polo-2027/) and [Kitzbühel](https://prensapolo.com/2026/12/28/kitzbuhel-24-bendura-bank-snow-polo-world-cup/) previews supply dates and teams. The completed Crown tracker is unchanged.

Gaps remain for the Lahore Allama Iqbal and Cavalier finals (Pakistan Today's sports index showed no report after 25 December), the Rajputana & Central India Cup final, the Dubai Christmas Cup final, Jos opening play, Imphal's men's quarterfinals and the Accra, Windsor and Yaloak results. Pololine, AAP, Polo Times, POLO+10 and FIP homepages showed no newer relevant item. Searches covering Oceania, the Gulf and Africa found no newly verifiable results. These are coverage gaps, not evidence that nothing was played.

### Editorial coverage — 27 December 2026, edition No. 32

Reviewed 26–27 December from published edition No. 31 (`f860041`), which matched local `main`, remote `main`, and the cache-busted Pages data. The Sangai Express reports seven previously unfiled Imphal DGAR matches on [18 December](https://www.thesangaiexpress.com/Encyc/2026/12/19/by-our-staff-reporter-imphal-dec-18-ar-polo-team-launched-their-campaign-in-the-3rd-dgar-womens-polo-champions.html), [20 December](https://www.thesangaiexpress.com/Encyc/2026/12/20/by-our-staff-reporter-imphal-dec-20-viking-salam-struck-a-dramatic-golden-goal-in-the-fifth-chukker-to-hand-mp.html) and [22 December](https://www.thesangaiexpress.com/Encyc/2026/12/23/by-our-staff-reporter-imphal-dec-22-uripok-youth-pc-prevailed-10-0-over-mpsc-to-extend-their-winning-run-to-tw.html). The ledger now has 204 entries, not 204 finals; neither DGAR championship winner is verified. The completed Argentine Triple Crown tracker is unchanged.

[The Nation (Nigeria)](https://thenationonlineng.net/jos-winter-polo-festival-gallops-off-dec-26/amp/) and [Daily Trust](https://dailytrust.com/jos-winter-polo-tournament-promises-eight-days-of-thrilling-action/) establish the Jos festival schedule and venue, not opening play. [Jodhpur Polo](https://www.jodhpurpolo.com/jodhpur-polo-season) lists two additional exhibitions for 28–29 December; the elapsed Rajputana & Central India Cup final is still unverified. [NPC’s opening-day listing](https://nationalpolocenter.ticketspice.com/opening-day-stadium-december-27-2026) gives 3 p.m. local time for the Wellington opener; the separate Heritage Cup final remains listed for 3 January. No result is inferred from a schedule.

The sweep also read Pololine, AAP, PoloHUB, Prensa Polo, La Dolfina, Polo Times, POLO+10, FIP, St. Moritz, the UAE Polo Federation, Accra Polo Club, the Australian Polo Federation and Victorian Polo. The Dubai Christmas Cup, both Lahore events, the Accra Open, Stirling Christmas Cup, Windsor and Yaloak results remain unverified. USPA news and the NPC homepage returned HTTP 403; the republished schedule and NPC ticket listing were accessible. Los Machitos still showed a maintenance notice, and PoloCam TV exposed no public schedule.

### Editorial coverage — 26 December 2026, edition No. 31

Reviewed the 25–26 December gap from published edition No. 30 (`f369847`), which matched local and remote `main` byte for byte. [The Sangai Express](https://www.thesangaiexpress.com/Encyc/2026/12/25/by-our-staff-reporter-imphal-dec-24-x-polo-club-outclassed-upc-a-9-3-today-to-advance-to-the-quarterfinals-of-.html) reports two 24 December DGAR matches in Imphal: X-Polo Club 9–3 UPC-A and AR Polo Team 20–1 Thangmeiband Youth PC. [USPA Polo Network](https://www.youtube.com/watch?v=sWQsXzFakdw) names Stahl Brookshire champion and [identifies Bersa in the final](https://www.youtube.com/watch?v=GdkbWpygerE); the USPA article and scoreboard still return HTTP 403, so the score is withheld. Three additions bring the ledger to 197 entries, not 197 finals. The Argentine Triple Crown tracker is unchanged. The separate military championship is covered as disputed: [FIP](https://www.fippolo.com/post/brazil-claims-the-i-fip-military-international-polo-championship-in-palermo) gives Brazil 9.5–9 over Argentina, while [Imago](https://ar.imago.com.ar/es/deportes/151083) reports Argentina as champion.

[Jodhpur's official programme](https://www.jodhpurpolo.com/jodhpur-polo-season) ends the Rajputana & Central India Cup window on 26 December; the elapsed listing was removed and the second semifinal and final remain unverified. [Dubai's Christmas Polo Cup listing](https://calendar.scoopempire.com/events/dubai/christmas-polo-cup-2026-26-dec-2026/) names the advertised finalists, not a winner. [The Nation's 26 December report](https://www.nation.com.pk/26-Dec-2026/aeon-trisl-reach-cavalier-polo-cup-final) covers Friday's qualifiers, not the Cavalier Cup finals; the Allama Iqbal Cup is verified through 24 December. [Polo in Wellington](https://poloinwellington.com/calendar/) lists the 27 December opener and 3 January Heritage Cup final at NPC Field One, with Port Mayaca hosting the tournament.

The regional sweep also read Pololine, AAP, Prensa Polo, La Dolfina, Polo Times, POLO+10, FIP, St. Moritz, the UAE Polo Federation, Accra Polo Club, the Australian Polo Federation and Victorian Polo. The Accra Open, Stirling Christmas Cup, Windsor and Yaloak results remain unverified. Los Machitos still showed a maintenance notice, and PoloCam TV's public landing page did not provide a schedule. These are coverage gaps, not evidence that nothing happened.

### Editorial coverage — 25 December 2026, edition No. 30

Reviewed 22–25 December from published edition No. 29 (`faf3c60`), including the earlier matches needed to understand active tournaments. Added 27 ledger entries (194 total, not all finals) from [Lahore's Allama Iqbal Cup](https://www.pakistantoday.com.pk/2026/12/25/master-paints-diamondsheikhoo-and-fgdin-strike-winning-blows-in-allama-iqbal-polo-cup), [Cavalier qualifying](https://www.24newshd.tv/25-Dec-2026/aeon-trisl-super-asia-shine-cavalier-polo-cup-semifinals), [Jodhpur](https://www.patrika.com/jodhpur-news/jodhpur-bhutan-team-big-win-five-goals-prt-21305343), the [Aspen opener](https://polohub.net/es/noticias/benetti-claims-the-st-regis-cup-after-an-action-packed-showdown), and [POLO+10's August Sylt report](https://poloplus10.com/newcomer-team-cle-de-peau-beaute-wins-the-28th-berenberg-german-polo-masters/). Aspen's 14–11 championship score stands; the trophy attribution differs between reports. The Crown tracker is unchanged.

The [Jodhpur organizer](https://www.jodhpurpolo.com/jodhpur-polo-season) supplies the remaining December fixtures. The [USPA/NPC schedule](https://hurlinghampolo.com/new-season-new-chapter-national-polo-center-wellington-announces-2027-winter-season-schedule/) retains the 27 December Wellington opener and 3 January Heritage Cup final; Pololine's preview starts on 3 January without reporting a postponement. No previously listed calendar entry elapsed. The [Accra Open stream](https://www.youtube.com/live/Vwlr7pP8Vfk) dates the final to 20 December but does not establish a verified score here. The [Stirling Christmas Cup report](https://polohub.net/en/news/la-christmas-cup-reunio-a-16-equipos-para-abrir-la-temporada-de-polo) lists entries but not winners. Brookshire's USPA report remained HTTP 403, and Windsor, Yaloak and older club results remain unverified. The Gulf sweep found a Ghantoot club feature rather than a new match report. This edition does not infer results from fixture notices, search excerpts or inaccessible coverage.

### Editorial coverage — 22 December 2026, edition No. 29

Clean local `main`, fetched `origin/main`, and cache-busted Pages data matched edition No. 28 (21 December, `9ff4fe1`). The 21–22 December review also revisited unresolved and unfiled earlier finals. [First India News](https://firstindianews.com/breaking-news/jodhpur-27vem-jodhapura-polo-sijana-mem-ecaeca-maharaja-opha-jodhapura-kapa-ka-phainala-1797691452) resolves Jodhpur's final; [PoloHUB](https://polohub.net/es/noticias/la-baguala-ranchillo-se-consagro-campeon-del-abierto-de-polo-de-chile) and [The Aspen Times](https://www.aspentimes.com/news/photos-aspen-world-snow-polo-championship-moves-to-buttermilk/) supply the Chile and Aspen results. Six entries bring the result ledger to 167 matches and titles, not 167 finals. [PoloHUB](https://polohub.net/es/noticias/jeta-castagnola-gano-el-olimpia-de-plata-2026-en-polo) reports Castagnola's award, [Prensa Polo](https://prensapolo.com/2026/12/21/triple-corona-2027-equipos/) reports next season's lineups, and [Gulf Today](https://www.gulftoday.ae/sport/2026/12/21/noon-crowned-champions-of-sultan-bin-zayed-polo-cup) identifies Ghantoot's player awards. The 2026 Crown tracker is complete and unchanged.

The [Wellington schedule as republished by Hurlingham Polo](https://hurlinghampolo.com/new-season-new-chapter-national-polo-center-wellington-announces-2027-winter-season-schedule/) retains the 27 December opener and 3 January Heritage Cup final; no tracked calendar entry elapsed. The HPA Windsor listing and Victorian Polo's Yaloak notice still do not provide results, and Accra's event detail still lacks a 2026 result. The USPA Brookshire report remains HTTP 403 and no directly readable alternative verified its scores. These and the older unresolved outcomes remain gaps, not evidence that no matches occurred.

### Editorial coverage — 21 December 2026, edition No. 28

Clean local `main`, fetched `origin/main`, and the full cache-busted deployed data matched edition No. 27 (18 December), commit `3a3483e`, byte-for-byte at baseline. Pages reports `main` / root, the canonical URL above and no custom domain. Reviewed the full 18–21 December gap, starting with the elapsed Lahore, Dubai, Ghantoot, Jodhpur, Yaloak and Windsor fixtures, and revisited older reporting gaps.

Directly read [Pakistan Today's final report](https://www.pakistantoday.com.pk/2026/12/21/fgdin-thrash-diamond-paints-12-2-to-lift-lahore-open-polo-title), Minute Mirror's 20 December report and [The Nation's semifinals](https://www.nation.com.pk/19-Dec-2026/fg-din-dp-asean-reach-samsung-15th-lahore-open-polo-final). FG/Din beat Diamond Paints/ASEAN 12-2 on 20 December; SQ/FG Din took third place 6-3. Added both finals and both 18 December semifinals without duplicating earlier league games. [Emarat Al Youm](https://www.emaratalyoum.com/sports/local/N7Z4PNJKJBLLDNEUVN5HIZ2VVQ/) confirms Khorshid's 5.5-5 Festive League title over Al Habtoor; the ledger uses the 21 December report date because the report does not date the match. [Emirates 7](https://www.emirates7.com/article/149281), recovered with curl after the web reader returned 403, reports Noon's 5.5-5 win over Bin Drai on the evening before its 20 December publication. Updated both evolving Gulf stories and removed the completed fixtures.

[Pololine](https://www.pololine.com/news/finca-la-rosina-ganador-del-cria-cache-ccc-polo-invitational/) confirms Finca La Rosina's Cría Cache & CCC Polo Invitational title and two subsidiary champions; scores are unreported, not invented. Its [Potrillos report](https://www.pololine.com/news/ellerstina-won-the-copa-potrillos/) supplies Ellerstina's 7-6 Gold Cup and Doña Pacha King's Game's 2-1 Silver Cup on 14 December. [Prensa Polo's retrospective](https://prensapolo.com/2026/12/18/arakur-polo-experience/) dates the Arakur Polo Experience to 13 December, differing from its earlier 14–15 December announcement; updated the existing Ushuaia story without claiming a winner or additional play. A newly located [Lagos Polo Club bulletin](https://lagospolong.com/blog/accra-polo-club-wins-the-ladies-international-polo-tournament) resolves an older women's final: Accra 6-4 Nairobi, with the 6 December report date explicitly distinguished from the unspecified match date. Recounted **161 ledger entries**, including 12 additions, not 161 finals. The three completed Crown cards and their count remain unchanged.

[First India News' 19 December bulletin](https://firstindianews.com/breaking-news/jodhpur-polo-sijana-2026-1797643199) is still a final-day preview, not a result. HPA's Windsor junior listing marks the event passed but supplies no results; VPA's Yaloak page remains an announcement. Removed those elapsed fixtures and labelled their unresolved outcomes. [Accra's 2026–27 calendar](https://accrapoloclub.com/tournaments/) lists its Open for 15–20 December, but the detailed event page retains 2025 fixtures; no result is inferred. Added a qualified gap story and its advertised 1 January President's Cup to the forward calendar.

Also read Pololine news, AAP news and its 17 December winners-magazine landing page (not the linked PDF), Prensa Polo's listing, Polo Times, POLO+10, FIP, IPA, VPA, APF, NSW Polo, Al Habtoor, Polo AlMarsa, Port Mayaca, Royal County of Berkshire, La Dolfina news, Los Machitos and PoloCam. USPA news and the arena final article returned 403, including a direct curl attempt; the brand press page exposes only a territorial redirect notice. Search excerpts are not adopted as score evidence. Jodhpur's organizer and Ghantoot's attempted domain did not resolve; Kenya Polo had a transport failure. Searches revisiting La Fija, Yaloak and Australian Open/Ellerston did not establish new directly verified results. Los Machitos remains under maintenance. USPA arena scores, Jaipur's December finals, Jodhpur's final, Accra Open, Windsor, Yaloak, Mingela/Eynesbury, Australian Open/Ellerston, La Fija and auction outcomes, Qatar dates/play and the exact World Championship dates remain coverage gaps. This is a partial sourced publication, not a quiet-day or comprehensive global/social-feed freshness claim.

Validation used JavaScriptCore to parse both JavaScript files, evaluating only the data object with a window stub. Source arrays/URL shapes, region/category references, duplicate checks, ledger/Crown counts and the changed result/story/calendar relationships passed. All 149 historical ledger rows, Crown cards, drills, forum, watch and source directories were preserved. All 12 newly introduced source URLs resolved to HTTP 200 following redirects. The browser preview rendered edition No. 28, 161 result rows and nine calendar entries; all seven region filters and the all-regions filter matched the data, with three completed Crown cards, the stylesheet and preserved drills/forum present.

### Editorial coverage — 18 December 2026, edition No. 27

Local HEAD, remote `main`, and the cache-busted live data agreed on edition No. 26 (12 December). Recovered an unstaged 15 December draft from the prior refresh, rechecked its claims, and covered the backlog through 18 December. The tracker, wire, ledger, and upcoming calendar now agree on the completed Palermo, Cámara and Abuja events. The ledger contains 149 entries, including 20 additions; these are not all finals.

The [AAP Palermo report](https://www.aapolo.com/noticias/detalle/9365) gives La Natividad La Dolfina a 20-8 win and a second straight Triple Crown; Prensa Polo's 20-7 account remains noted. [AAP](https://www.aapolo.com/noticias/detalle/9325) records Velay's 11-8 Cámara title, with a different finalist name from Prensa Polo. [Daily Trust](https://dailytrust.com/rubicon-edge-stl-to-win-2026-abuja-carnival-polo-presidents-cup/) confirms Rubicon won Abuja's President's Cup on points after an 8-8 draw with STL; the earlier 12-8 opponent discrepancy remains in the wire. [Prensa Polo](https://prensapolo.com/en/2026/12/16/modificaciones-de-handicap-2027/) and Pololine report Argentina's 2027 handicap changes, and [FIP](https://www.fippolo.com/post/fip-holds-2026-general-assembly-and-elects-new-president) announces its new president without settling the exact Uruguay World Championship dates.

[Dawn](https://www.dawn.com/news/2051767) and [Pakistan Today](https://www.pakistantoday.com.pk/2026/12/17/four-teams-seal-semi-final-berths-as-lahore-open-polo-league-stage-concludes) confirm Lahore's league-stage finish, not semifinal results. [First India News](https://firstindianews.com/breaking-news/jodhpur-polo-sijana-2026-mem-maharaja-opha-jodhapura-kapa-ke-phainala-ki-timem-taya-1797609377) reports Jodhpur's semifinals. [Emarat Al Youm](https://www.emaratalyoum.com/sports/local/T4NQKRNI4NCQZFHE43PSCEJ5JM/) confirms the Dubai final pairing; the conflicting Belgravia opening score is withheld. Upcoming fixtures include Ghantoot, Windsor's junior arena tournament, Yaloak, and Yarra Valley. The [Port Mayaca organizer's calendar](https://www.pmpolo.com/2027-polo.html) lists the 16-goal Heritage Cup for 3 January, superseding the earlier December start in the dashboard. The Qatar, Mingela and Ushuaia dates were pruned without inventing results.

USPA's arena result pages and Jaipur's Firstpost reports were access-blocked; the USPA fourth-chukker highlight confirms play but not the final score. Qatar dates and play, Lahore semifinals, Mingela and Eynesbury, La Fija finals, Australian Open and Ellerston, and auction outcomes remain unverified. This edition publishes verified changes without treating those gaps as a quiet day.

### Editorial coverage — 12 December 2026, edition No. 26

Clean local `main`, fetched `origin/main` and the full cache-busted deployed data matched edition No. 25 (11 December), commit `f791350e8d4db9b0e6f336f84ae082037d9ad9dd` at baseline. Pages reports `main` / root, canonical URL unchanged and no custom domain. Reviewed the full gap after the 11 December morning edition through the morning of 12 December, prioritizing the Women's Open final, today's Palermo and Cámara fixtures, La Fija's elapsed programme and unresolved older events.

Directly read [Pololine's 11 December Women's Open final report](https://www.pololine.com/news/la-dolfina-thai-polo-retained-the-womens-argentine-open-and-set-a-record/) and [Prensa Polo's recap](https://prensapolo.com/2026/12/11/la-dolfina-thai-abierto-femenino/): La Dolfina Thai Polo beat La Dolfina II 17-8 for a sixth title; Catalina Lavinia was final MVP. Updated the existing story, added the main final to the ledger and removed the completed calendar fixture, preserving the distinct subsidiary result. Pololine's narrative/awards say Nina Clarkin but its lineup says Carina Clarkin; that naming conflict remains explicit rather than becoming an assumed roster correction. [AAP's Palermo preview](https://www.aapolo.com/noticias/detalle/9365) still advertises 16:30 today, not a champion; the Crown count remains two. The [Cámara bulletin](https://www.aapolo.com/noticias/detalle/9325) still conflicts between 13:00 and 13:30.

Read [Blueprint's 11 December Abuja report](https://blueprint.ng/guards-polo-club-wins-dawule-baba-memorial-cup-after-dramatic-coin-toss/) and [Okay News/NAN's 12 December account](https://www.okaynews.com/guards-polo-dawule-baba-memorial-cup-coin-toss-abuja-2026/). Added the 11 December 5-5 memorial match with Guards explicitly awarded the trophy by coin toss, three FCT Minister's Cup results, and Rubicon's 12-8 President's Cup win. The latter is dated by the report, not an inferred match day. Sunday's advertised Rubicon–STL final is not treated as played; earlier Legislative Shield and FCT results are preserved. Recounted **129 ledger entries, not finals**.

[Prensa Polo's Ushuaia announcement](https://prensapolo.com/2026/12/11/ushuaia-arakur-semana-deporte/) supplies a new story and 14-15 December friendly-match calendar entry. [VPA's 12 December bulletin](https://www.vicpolo.com.au/News/Articles/12-Dec-2026/MINGELA-Sunday-13th-December-Draw-2026) supplies Sunday's Mingela draw notice, not match results or start times from its uninspected spreadsheet. Reread La Fija's 4 December preview: its finals date has elapsed without a verified outcome, so removed the programme from the forward calendar and retained an explicitly dated reporting gap.

[Visit Dubai's official event listing](https://www.visitdubai.com/en/festivals-and-events/dubai-events-calendar/ahpc-festive-league), corroborated by [Few.ae's 2 December report](https://www.few.ae/ahpc-festive-league-brings-polo-to-dubai/), identifies the AHPC Festive League at Al Habtoor for 14-19 December 2026. Replaced the prior nonspecific, unverified festival calendar listing and updated the evolving Dubai story; no match times, daily fixtures or results are inferred.

Also read Pololine news, AAP news and the subsidiary bulletin, Prensa Polo's listing, Polo Times, POLO+10, FIP, Pololine and Radio Viva's conflicting World Championship announcements, IPA, VPA, APF, NSW Polo, Dubai Polo Gold Cup, Al Habtoor's homepage and calendar, Polo AlMarsa, La Dolfina news and auction landing page, Los Machitos and PoloCam. Reread The Nation's Lahore match report and checked for later coverage; no additional directly verified Lahore result was established. USPA news and arena tournament pages and NPC returned HTTP 403; accessible PoloHUB coverage remains an August preview. Search-index arena scores were withheld. Qatar's official site still gives no 2026 dates and its secondary listing returns 403. Los Machitos remains under maintenance; the auction landing page exposes no usable sale outcome. Searches revisiting Eynesbury and Ellerston did not yield new independent result evidence. Australian Open/Ellerston, Eynesbury and auction outcomes, Qatar dates and World Championship date/berth conflicts remain unresolved. This is a partial sourced publication, not a quiet-day or complete global/social-feed freshness claim.

Validation used JavaScriptCore to parse both JavaScript files, evaluating only the data object with a window stub. Source arrays/URL shapes, region/category references, duplicate entries, ledger/Crown counts and the changed result/story/calendar relationships passed structural checks; all historical results and the drills, forum, source and watch directories were preserved. All eight newly added article URLs resolved to HTTP 200. The local preview responded, but the browser canvas's page read and DOM inspection timed out, so no successful rendered-browser check is claimed.

### Previous coverage — 11 December 2026, edition No. 25

Clean local `main`, fetched `origin/main` and the full cache-busted deployed data matched edition No. 24 (10 December), commit `9ba48218a017bd10263ad0b303eec348fe97ac30`. Pages still reports `main` / root, with no custom domain. Reviewed the entire gap through the morning of 11 December, starting with the Women's Open, Cámara and Palermo finals and revisiting older reporting gaps.

Directly read [AAP's updated Women's Open bulletin](https://www.aapolo.com/noticias/detalle/9363): La Ensenada beat Capilla del Señor La Herencia NBP 12-11 on 10 December for the handicap subsidiary title, not the main Open. Added the result, updated the evolving story and removed the completed fixture from the forward calendar. The main final is still advertised for 11 December at 17:00. [AAP's 11 December Palermo preview](https://www.aapolo.com/noticias/detalle/9365) confirms tomorrow's final at 16:30 on ground 1; tracker, story and calendar agree and no champion is asserted. The [Cámara bulletin](https://www.aapolo.com/noticias/detalle/9325) now conflicts internally: 13:00 in the introduction, 13:30 in the fixture block. Retained the agreed 12 December date and ground 2, but flagged the time conflict in both story and calendar.

[Polo Times' 11 December report](https://www.polotimes.co.uk/index.php?pg=35&story=3712) names six St. Moritz teams for 22–24 January 2027; the organizer's site confirms the dates. Added an attributed team announcement and updated the calendar. The now-readable [Prensa Polo Calgary report](https://prensapolo.com/2026/12/04/copa-calgary-2026-alegria/) resolves a previously noted gap: La Familia Rincón Chico and four subsidiary title winners are confirmed. The report supplies no final scores, opponents or match dates; all five ledger rows state the publication date and retain unknowns. Also read its [La Fija programme](https://prensapolo.com/2026/12/04/la-fija-cup-2026/): four finals are advertised for today, not verified as played. Added a fixture story and a qualified calendar entry. Recounted 123 ledger entries, not finals; the Crown count remains two.

Read AAP, Pololine news, Prensa Polo's listing and Women's Open report, Polo Times, POLO+10, FIP, IPA, VPA and its Eynesbury notice, APF, NSW Polo, Dubai Polo Gold Cup, Al Habtoor, Polo AlMarsa, La Dolfina news, Los Machitos and PoloCam. Reread The Guardian's 10 December Abuja report: its three results are already recorded, not duplicated. Searches did not establish an additional directly verifiable Lahore or Abuja result. USPA news and scoreboard and NPC returned HTTP 403; USPA's brand press page exposed only a redirect notice. Accessible PoloHUB arena coverage is an August preview, not current results, so search-index scores were withheld. Qatar's official page confirms a 2026 return but no dates; search alternatives concerned the 2025 debut and were not repurposed as 2026 evidence. Los Machitos remains under maintenance; several landing pages provide little current reporting. Eynesbury, Australian Open/Ellerston and La Dolfina auction outcomes, Qatar dates, the Al Habtoor festival and the World Championship date/berth conflict remain gaps. This is a partial, sourced publication, not a quiet-day or comprehensive global/social-feed freshness claim.

### Previous coverage — 10 December 2026, edition No. 24

Clean local `main`, fetched `origin/main` and the full cache-busted deployed data matched edition No. 23 (9 December), commit `e83159b090aad533dca8656bcdf0042243787d58`. Pages reports `main` / root. Reviewed the full gap through the morning of 10 December, starting with the Women's Open, Cámara, Palermo and unresolved older events.

Directly read Prensa Polo's 8 December Don Ercole final report in Spanish and English: Cría Marmen beat Casa Mendizábal 12-11 on 7 December. Added that final and all four 4 December subsidiary finals. The Spanish prose and fixture list give Kings Lane White 11-10.5 Cría Huayco; the English narrative drops the half-goal, so the original governs. The Nation's 9 and 10 December reports supply three Lahore Open results from 8-9 December. Its latter report shortens SQ/FG Din to FG Din in its first sentence; the headline, scorers and chukka account identify SQ/FG Din, distinct from the opening-day FG/Din lineup. Added a sourced ongoing-tournament story and calendar entry; HUM's 10 December announcement advertises 8-20 December. Okay News/NAN (recovered with curl after a reader timeout) and The Guardian supply three Abuja FCT Minister's Cup results. Those ledger entries explicitly use the 10 December report date, not an inferred match date. Recounted all 117 ledger entries, not finals. The Crown count remains two; AAP still advertises the Women's Open finals for 10-11 December and Cámara for 12 December, with Palermo's final also scheduled for 12 December.

Also read Pololine news, AAP news and individual finals bulletins, Polo Times news and its 7 December Palermo report, POLO+10, FIP, IPA, VPA and its Mingela draw notice, APF, NSW Polo, Dubai Polo Gold Cup, Al Habtoor, Polo AlMarsa, La Dolfina news, Los Machitos and PoloCam. USPA news and its U.S. Open Arena tournament page returned HTTP 403, as did NPC and Qatar's ILoveQatar date listing. Accessible PoloHUB reporting confirms a December Brookshire arena announcement, not current scores or exact dates; search-only scores were not adopted. Several readable landing pages expose little current reporting; Los Machitos remains under maintenance. Eynesbury, Australian Open/Ellerston, La Dolfina auction results, Qatar dates, the Al Habtoor festival and conflicting World Championship announcements remain unresolved. This is a partial, sourced publication, not evidence of a globally quiet day or comprehensive social-feed coverage.

### Previous coverage — 4 December 2026, edition No. 21

Clean local `main`, fetched `origin/main` and cache-busted deployed data matched edition No. 20 (3 December) at baseline. Reviewed the gap after that morning edition through 4 December, starting with Palermo, the Women's Open and the missing Cámara semifinal. Direct AAP and Pololine reports confirm Velay's 13-10 semifinal win and both Women's Open finalists. Added the three 3 December Women's Open qualification scores, Velay's result and two Lahore semifinal scores from The News' 4 December report. The Lahore ledger rows explicitly use the report date because the article does not specify the match date. Recounted the ledger at 81 entries, not finals; the Crown count remains two.

Updated evolving stories in place, removed the elapsed Women's Open round-three calendar entry and added the last qualification round and final. Added Pololine's Copa Don Ercole final-day programme as fixtures only, and the 6 December Lahore finals without inventing their unnamed opponents. AAP's Women's Open prose names Nina Clarkin while its team list names Carina Clarkin; that discrepancy is explicit. Palermo's 5 December decider and 12 December final remain undecided.

Read AAP, Pololine's current news and individual reports, Polo Times' current news, POLO+10, Dubai Polo Gold Cup, Al Habtoor, VPA, NSW Polo, APF, FIP, IPA, La Dolfina news, Prensa Polo's listing, PoloCam and Voice of Nigeria's Abuja report. Direct curl recovered several pages after the web reader failed. Voice of Nigeria corroborates previously recorded Abuja openers; no duplicate result was added. Los Machitos exposed no useful article text. USPA news returned HTTP 403; the brand press page timed out and NPC could not be retrieved. Prensa Polo exposed new La Fija, Calgary and El Ombú headlines, but full reports were not retrieved; those claims are not adopted. Manipur final-report retrieval was incomplete. The Australian Open/Ellerston outcomes, La Dolfina auction outcome, earlier Argentina/Peru qualification question and unverified Gulf dates remain coverage gaps, not quiet-day evidence. No comprehensive global or social-feed freshness is claimed.

### Previous coverage — 3 December 2026, edition No. 20

Local `main`, fetched `origin/main` and cache-busted deployed data matched edition No. 19 (2 December) before this refresh. Reviewed the gap through the morning of 3 December, prioritizing Palermo, the Women's Open and the elapsed Cámara semifinals before the regional sweep. Added Pololine's 2 December La Hache substitution report, the AAP's 10-8 Cámara semifinal result, two Legislative Shield openers from Independent/NAN's 2 December Abuja report, and SQ/FG Din's 7-2 Lahore win from The Nation's 3 December report. VPA's new 3 December bulletin confirms Saturday's Eynesbury draw and 10:30am local start. The results headline is recounted at 75 ledger entries, not 75 finals.

Revisited the unresolved November Al Habtoor event: directly read Al Bayan (15 November), Al Badia (16 November) and Gulf Today (18 November), establishing Habtoor's 7-5 win over Mehran. The ledger labels the report date because Al Badia's final-day heading contradicts its November opening rounds. This is separate from the National Day Cup. The Nation's FG/Din score conflicts with its handicap/scorer arithmetic, so only the unambiguous SQ/FG Din result is added. AAP currently gives only one Cámara semifinal score; the other finalist remains unverified, not upcoming. The announced 7 December final replaces the elapsed semifinal calendar entry.

Also read the current AAP Women's Open report, Polo Times news (including its 3 December article), Pololine's Palm Beach calendar, USPA brand press landing page, FIP, POLO+10, IPA, Dubai Polo Gold Cup, Al Habtoor's homepage, NSW Polo, VPA, La Dolfina news, Los Machitos, Prensa Polo and PoloCam TV. Several readable landing pages expose little article text or stale listings; they are not proof of no news. USPA's November arena report and NPC still return HTTP 403, and search-only scores were not adopted. The Australian Open/Ellerston and La Dolfina auction gaps below remain unresolved. No comprehensive social-feed coverage is claimed.

### Previous backlog review — 2 December 2026, edition No. 19

Reviewed the backlog after the published 8 November edition through the morning of 2 December. Directly read AAP match reports, Pololine's November archive and individual reports, Polo Times, Radio Pakistan, The Nation, Citizen Digital, Ten Furlongs, the Victorian Polo Association, NSW Polo, the Australian Polo Federation, FIP, the Dubai Polo Gold Cup calendar, Polo AlMarsa, Town-Crier, POLO+10, La Dolfina, Los Machitos and the available PoloCam/Ellerston landing pages. Prensa Polo's readable listing exposed no article text.

This is a publication of verified updates, **not a claim of complete global freshness**. USPA news/tournament pages and NPC returned HTTP 403; American arena results remain unverified. No independently verified outcome was established for the Al Habtoor November Tournament, the previously listed La Dolfina auction, the Australian Open or Ellerston finals. The accessible LA POLO Ellerston article displayed an AI-generated notice and was not sufficient independent confirmation. The earlier Argentina/Peru qualification question remains unresolved in this review, last substantiated by the October AAP report.

Elapsed fixtures were removed from the forward calendar without removing historical results. Previously listed Churchill Cup, Al Habtoor festival and Qatar dates are explicitly qualified where current readable official pages did not reconfirm them. The AAP/Pololine discrepancy over the date of La Zeta Kazak–La Aguada is retained rather than silently resolved. Search-only scores, inaccessible social content and scheduled livestreams were not promoted to confirmed results.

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

## Licence

Content summaries and original editorial are © the repository owner. All linked reporting remains the property of its respective publisher.
