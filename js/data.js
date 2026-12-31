/* ============================================================
   GLOBAL POLO DASHBOARD — Data layer
   Every entry carries its primary source. Items that could not
   be independently verified are labelled "unconfirmed" in copy.
   ============================================================ */

window.POLO_DATA = {

  meta: {
    updated: "31 December 2026",
    edition: "No. 36",
    stats: [
      { n: "3",   l: "2026 Crown legs won by La Natividad La Dolfina" },
      { n: "230", l: "Results in the 2026 ledger — not all finals" },
      { n: "40",  l: "Goals — highest-rated team on earth" },
      { n: "Feb 2027", l: "FIP World Cup — Uruguay, confirmed" },
      { n: "7",   l: "Regions tracked" }
    ]
  },

  regions: [
    { id: "arg",    label: "Argentina & S. America" },
    { id: "usa",    label: "USA & N. America" },
    { id: "europe", label: "UK & Europe" },
    { id: "gulf",   label: "Middle East" },
    { id: "asia",   label: "Asia" },
    { id: "africa", label: "Africa" },
    { id: "oceania",label: "Oceania" }
  ],

  /* ---------------- TRIPLE CROWN TRACKER ---------------- */
  crown: {
    legs: [
      {
        name: "133rd Hurlingham Open",
        dates: "22 Sept – 4 Oct 2026 · Hurlingham Club",
        state: "done",
        statusLabel: "Complete",
        champion: "La Natividad La Dolfina",
        scoreline: [
          { team: "La Natividad La Dolfina", goals: "18", win: true },
          { team: "La Hache Polo Team",      goals: "14" }
        ],
        note:
          "Final pushed from Saturday to Sunday 4 Oct on a heavy-rain forecast. Progression 1-1, 3-2, 6-3, 9-3, 11-7, 15-9, 17-12, 18-14. Camilo Castagnola and Poroto Cambiaso scored 6 apiece; Hilario Ulloa top-scored the match with 7 in defeat. Barto Castagnola Jr. took MVP of both tournament and final. Adolfo Cambiaso's 17th Hurlingham title — a record he already owned.",
        source: { name: "Pololine — full final recap", url: "https://www.pololine.com/news/133rd-hurlingham-open-la-natividad-la-dolfina-did-it-again/" }
      },
      {
        name: "86th Tortugas Open",
        dates: "6 Oct – 8 Nov 2026 · Tortugas Country Club",
        state: "done",
        statusLabel: "Complete",
        champion: "La Natividad La Dolfina",
        scoreline: [
          { team: "La Natividad La Dolfina",         goals: "16", win: true },
          { team: "La Hache",    goals: "10" }
        ],
        note:
          "La Natividad La Dolfina beat La Hache 16-10 on 8 November to retain Tortugas and win the second leg of the 2026 Triple Crown. Camilo Castagnola and Poroto Cambiaso scored five each; Bartolomé Castagnola Jr. added six. Poroto received the Francisco E. Dorignac MVP award. This was the combined team's fifth consecutive Triple Crown tournament title since its formation in 2025, not a fifth consecutive Tortugas title. Palermo was subsequently won on 12 December.",
        source: { name: "Pololine — 8 November final report", url: "https://www.pololine.com/news/86th-tortugas-open-no-matter-how-hard-it-is-la-natividad-la-dolfina-did-it-again/" }
      },
      {
        name: "133rd Argentine Open — Palermo",
        dates: "14 Nov – 12 Dec 2026 · Campo Argentino de Polo",
        state: "done",
        statusLabel: "Complete",
        champion: "La Natividad La Dolfina",
        scoreline: [
          { team: "La Natividad La Dolfina", goals: "20", win: true },
          { team: "La Zeta Kazak", goals: "8" }
        ],
        note:
          "AAP and Pololine report a 20-8 final on 12 December, completing the combined team's second consecutive Triple Crown. Prensa Polo's chukka account instead ends 20-7; the organizer's 20-8 is shown pending clarification. Camilo Castagnola was final MVP and scored 11, according to AAP.",
        source: { name: "AAP — final report", url: "https://www.aapolo.com/noticias/detalle/9365" }
      }
    ]
  },

  /* ---------------- THE WIRE ---------------- */
  stories: [
    {
      region: "arg", regionLabel: "Argentina", kind: "Fixtures", kindClass: "",
      date: "30 Dec 2026 report",
      title: "Argentina's autumn calendar runs from Federal League finals to San Luis",
      body:
        "PoloHUB highlights the AAP's 2027 autumn programme, first published on 16 December. It opens with the Federal Polo League finals from 25 February to 6 March, and puts the Copa República Argentina final round from 31 March to 10 April. The 8–12-goal Argentine Interior Championship final round runs 9–15 May at Estancia Grande, San Luis. The AAP says the programme is subject to change.",
      sources: [
        { name: "AAP — official autumn programme", url: "https://www.aapolo.com/noticias/detalle/8820" },
        { name: "PoloHUB — 30 December calendar rundown", url: "https://polohub.net/en/news/mes-a-mes-aap-confirmo-calendario-oficial-temporada-otono-2027" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Media", kindClass: "",
      date: "29 Dec 2026 report",
      title: "La Dolfina film follows its polo ponies from stud to field",
      body:
        "La Dolfina's short documentary with Adolfo Cambiaso follows the club's horses from breeding and foaling through their first work under saddle and polo training. PoloHUB's 29 December report links to the film and breaks down each stage.",
      sources: [{ name: "PoloHUB — documentary and viewing link", url: "https://polohub.net/en/news/estreno-caballos-que-hacen-historia-la-dolfina-cria-abre-las-puertas" }]
    },
    {
      region: "usa", regionLabel: "USA · Palm Beach", kind: "Results / fixtures", kindClass: "result",
      date: "28 Dec 2026 report",
      title: "Fennec Polo win the PLYRS Christmas Cup and return for New Year",
      body:
        "PoloHUB names Fennec Polo as Christmas Cup champions but gives neither the final score nor the opponent. Fennec join 90210 and Packtige in the 4–6-goal New Year’s Cup. PLYRS lists 27 December as the start of the tournament window; PoloHUB gives 29 December. Both list 3 January as the end date, and neither source verifies an opening result.",
      sources: [
        { name: "PoloHUB — Christmas champion and New Year’s Cup teams", url: "https://polohub.net/en/news/plyrs-palm-beach-rings-in-2027-with-the-new-year-cup" },
        { name: "PLYRS — official season schedule", url: "https://www.plyrsclub.com/polo" }
      ]
    },
    {
      region: "usa", regionLabel: "USA · Florida", kind: "Fixtures", kindClass: "",
      date: "27 Dec 2026 lineup reports",
      title: "Ten teams named for the U.S. Open Women’s Polo Championship",
      body:
        "Mia and Myla Cambiaso are on the same La Dolfina roster. Milly Hine and Hazel Jackson join Lost Creek, Hope Arellano plays for 90210 and Candelaria Fernández Araujo for Buena Vibra. The domestic championship runs 25 January–14 February at Port Mayaca and the National Polo Center, with the final on NPC’s U.S. Polo Assn. Field One. It is separate from the FIP Women’s World Championship later in the season.",
      sources: [
        { name: "PoloHUB — ten lineups", url: "https://polohub.net/en/news/u-s-open-women-s-polo-championship-confirmed-lineups-revealed" },
        { name: "Pololine — lineups and tournament dates", url: "https://www.pololine.com/news/teams-to-play-the-gauntlet-of-polo-and-the-us-open-womens-championship-revealed/" },
        { name: "Hurlingham Polo — USPA/NPC schedule", url: "https://hurlinghampolo.com/new-season-new-chapter-national-polo-center-wellington-announces-2027-winter-season-schedule/" }
      ]
    },
    {
      region: "arg", regionLabel: "Uruguay · Punta del Este", kind: "Fixtures", kindClass: "",
      date: "25–30 Dec 2026 reports",
      title: "Five teams named for Uruguay’s Women’s Open; eight for the Santa Cruz Cup",
      body:
        "Prensa Polo reports that the Women’s Open is underway at Punta Polo and El Milagro, with the final scheduled for 4 January at Punta Polo. Savoir, Punta Polo, Acre Polo and Capilla del Señor La Herencia are rated 20 goals; Basani is rated 16. Defending champions Savoir return with Milly Hine and Hazel Jackson. José Ignacio’s Santa Cruz Cup is listed for 26 December–4 January, with eight teams at 10–12 goals. No scores were verified for either event as of 30 December.",
      sources: [
        { name: "Prensa Polo — Women’s Open venues and rosters", url: "https://prensapolo.com/2026/12/30/ii-abierto-femenino-uruguayo/" },
        { name: "PoloHUB — Women’s Open entries", url: "https://polohub.net/es/noticias/ii-abierto-uruguayo-de-polo-femenino-cinco-equipos-veinte" },
        { name: "PoloHUB — Santa Cruz Cup entries", url: "https://polohub.net/es/noticias/llega-una-nueva-edicion-de-la-copa-santa-cruz-y-estos-son-los-equipos" },
        { name: "El Observador — summer tournament dates", url: "https://www.elobservador.com.uy/polideportivo/asi-sera-la-agenda-del-polo-el-verano-2027-mira-las-fechas-confirmadas-y-los-torneos-nacionales-e-internacionales-que-habra-uruguay-n6068011" }
      ]
    },
    {
      region: "arg", regionLabel: "Uruguay · Punta del Este", kind: "Results", kindClass: "result",
      date: "27 Dec results; checked 31 Dec 2026",
      title: "74th Uruguayan Open opens: holders RN Los Tapiales Indarte win by one",
      body:
        "The four-team round robin for the Copa 85 Aniversario AUP began at El Milagro. Defending champions RN Los Tapiales Indarte beat Amadeus 13-12, and Cría Opatí beat JM Investments 13-9. These remain the last verified results here: the scheduled 30 December round has passed without verified scores. Prensa Polo lists the next round on 2 January and the finals at Punta Polo on 4 January 2027. PoloHUB also lists a separate high-handicap exhibition there on 9 January.",
      sources: [
        { name: "PoloHUB — 27 December results", url: "https://polohub.net/en/news/rn-los-tapiales-indarte-y-cria-opati-arrancaron-ganando-en-el-74" },
        { name: "Prensa Polo — format, schedule and teams", url: "https://prensapolo.com/2026/12/28/74-abierto-uruguayo-de-polo/" },
        { name: "PoloHUB — Punta Polo’s January programme", url: "https://polohub.net/es/noticias/punta-polo-se-prepara-para-una-semana-historica-final-del-74-abierto" }
      ]
    },
    {
      region: "usa", regionLabel: "USA · Florida", kind: "Fixtures", kindClass: "",
      date: "28 Dec 2026 report",
      title: "Gauntlet of Polo 2027: 12 teams and three dated legs",
      body:
        "Prensa Polo lists the C.V. Whitney Cup from 27 January to 21 February, the USPA Gold Cup from 24 February to 21 March and the U.S. Open from 24 March to 18 April at the National Polo Center. Pilot, holders of the 2026 Gold Cup and U.S. Open, field Camilo Castagnola and Lorenzo Chavanne. Other entries include Carbonella La Dolfina with Adolfo Cambiaso, Grand Champions with Poroto Cambiaso, Coca Cola, Tamera, Park Place, Dutta Corp., Great Oaks, Clearwater, Flying H, Milla Polo and Las Brisas, which is listed for the Gold Cup and U.S. Open only. Park Place still has an unnamed player.",
      sources: [{ name: "Prensa Polo — 2027 dates and teams", url: "https://prensapolo.com/2026/12/28/usa-fechas-y-equipos-gauntlet-of-polo-2027/" }]
    },
    {
      region: "europe", regionLabel: "Austria · Kitzbühel", kind: "Fixtures", kindClass: "",
      date: "28 Dec 2026 report",
      title: "Kitzbühel sets eight teams for the 24th Snow Polo World Cup",
      body:
        "The Bendura Bank Snow Polo World Cup runs 14–17 January 2027, preceded by the third medium-goal Kitzbühel Polo Cup from 7 to 10 January. The eight announced three-player teams are Bendura Bank, Bentley, Engel & Völkers, AIX, Intocast, Allianz, Azerbaijan and Polo Club Kitzbühel; Engel & Völkers still has one place to be named. Prensa Polo, the official media partner, plans to stream all 12 matches.",
      sources: [{ name: "Prensa Polo — dates and teams", url: "https://prensapolo.com/2026/12/28/kitzbuhel-24-bendura-bank-snow-polo-world-cup/" }]
    },
    {
      region: "africa", regionLabel: "Nigeria · Jos", kind: "Fixtures", kindClass: "",
      date: "26 Dec 2026 – 2 Jan 2027 (scheduled)",
      title: "Jos Winter Polo Festival: day-four replay available",
      body:
        "The Jos Polo Club schedule reported by The Nation runs from Boxing Day to 2 January. Daily Trust names the General Hassan Usman Katsina Polo Ground as the venue and lists the Governor’s, NASCO and President’s cups among the trophies. Paragon Studio’s day-four stream has a 29 December replay; fixture scores and opening-day results remain unverified.",
      sources: [
        { name: "The Nation (Nigeria) — festival dates", url: "https://thenationonlineng.net/jos-winter-polo-festival-gallops-off-dec-26/amp/" },
        { name: "Daily Trust — venue and cup preview", url: "https://dailytrust.com/jos-winter-polo-tournament-promises-eight-days-of-thrilling-action/" },
        { name: "Paragon Studio — day-four replay", url: "https://www.youtube.com/watch?v=j-RsMlpLhQY" }
      ]
    },
    {
      region: "asia", regionLabel: "India · Imphal", kind: "Results", kindClass: "result",
      date: "31 Dec 2026 report; match dateline inconsistent",
      title: "Imphal DGAR: Chingkheihunba PC-A and AR Polo Team-A complete the semifinal field",
      body:
        "E-Pao’s 31 December archive, republishing The Sangai Express, reports Chingkheihunba PC-A beating Luwangpokpa PC-A 8-7 on L Kokeshwor’s extra-chukka golden goal, and AR Polo Team-A beating Paradise PC 13-3. They join X-Polo Club and MPSC-B in the men’s semifinals. The page’s dateline says 1 December, inconsistent with its archive date and tournament chronology; the ledger uses the report date, not an inferred match date. Assam Rifles and Ibudhou Pakhangba PC remain the last confirmed women’s finalists; their final date and result are unverified.",
      sources: [
        { name: "E-Pao (from The Sangai Express) — remaining quarterfinals; inconsistent dateline", url: "https://e-pao.net/GP.asp?src=Sport2..311226.dec26" },
        { name: "E-Pao (from The Sangai Express) — 29 December men’s quarterfinals", url: "https://e-pao.net/GP.asp?src=Sport2..301226.dec26" },
        { name: "E-Pao (from The Sangai Express) — 27 December league finale", url: "https://e-pao.net/ge.asp?heading=Sport3&src=281226" },
        { name: "The Sangai Express — 18 December matches", url: "https://www.thesangaiexpress.com/Encyc/2026/12/19/by-our-staff-reporter-imphal-dec-18-ar-polo-team-launched-their-campaign-in-the-3rd-dgar-womens-polo-champions.html" },
        { name: "The Sangai Express — 20 December matches", url: "https://www.thesangaiexpress.com/Encyc/2026/12/20/by-our-staff-reporter-imphal-dec-20-viking-salam-struck-a-dramatic-golden-goal-in-the-fifth-chukker-to-hand-mp.html" },
        { name: "The Sangai Express — 22 December matches", url: "https://www.thesangaiexpress.com/Encyc/2026/12/23/by-our-staff-reporter-imphal-dec-22-uripok-youth-pc-prevailed-10-0-over-mpsc-to-extend-their-winning-run-to-tw.html" },
        { name: "The Sangai Express — 24 December matches", url: "https://www.thesangaiexpress.com/Encyc/2026/12/25/by-our-staff-reporter-imphal-dec-24-x-polo-club-outclassed-upc-a-9-3-today-to-advance-to-the-quarterfinals-of-.html" }
      ]
    },
    {
      region: "gulf", regionLabel: "UAE · Dubai", kind: "Result gap", kindClass: "",
      date: "26 Dec 2026 fixture listing",
      title: "Dubai Christmas Polo Cup final was billed as Lamar vs Tarah",
      body:
        "The final-day listing at Dubai Polo & Equestrian Club named Lamar Polo and Tarah Polo for the title match and Bin Drai Polo and Equiti Polo for the earlier game. The advertised date has passed; neither match result is verified. This is separate from Al Habtoor’s Festive League.",
      sources: [{ name: "Scoop Empire — final-day listing and flyer", url: "https://calendar.scoopempire.com/events/dubai/christmas-polo-cup-2026-26-dec-2026/" }]
    },
    {
      region: "asia", regionLabel: "Pakistan · Lahore", kind: "Results", kindClass: "result",
      date: "30 Dec matches; reported 31 Dec 2026",
      title: "Allama Iqbal Cup: two wins on the field, three fixtures settled on penalties",
      body:
        "Diamond Paints/Sheikhoo Steel beat Army 8-4 on 30 December, Raja Samiullah scoring all eight. FG/Din beat Marinella’s CN, but Dawn gives 11-5.5 and The Nation 11-5; scorer totals also differ, so neither score is treated as settled. Rain forced three other fixtures to penalty shootouts: Master Paints over Marinella’s CN, Din/FG over FG/Din, and Diamond Paints over Diamond Paints/Sheikhoo Steel, all 3-1 on penalties, not field scores. Earlier 29 December totals also conflict: The News gives 5.5-3 and 10.5-3 where The Nation and earlier reports give 5-3 and 10-3. The ledger preserves both versions. Din/FG and FG/Din are separate teams; none of these matches is reported as the title final.",
      sources: [
        { name: "Dawn — 30 December play, half-goal score and shootouts", url: "https://epaper.dawn.com/DetailImage.php?StoryImage=31_12_2026_019_002" },
        { name: "The Nation — 30 December play; conflicting FG/Din score", url: "https://www.nation.com.pk/31-Dec-2026/fg-din-diamond-paints-score-wins-allama-iqbal-polo-cup" },
        { name: "The News — 29 December half-goal totals", url: "https://www.thenews.pk/print/1457286-three-matches-decided-as-allama-iqbal-polo-resumes" },
        { name: "The Nation — conflicting 29 December totals", url: "https://www.nation.com.pk/30-Dec-2026/marinella-s-cn-stun-dp-allama-iqbal-polo-cup-resumes" },
        { name: "The Nation — opening-day results", url: "https://www.nation.com.pk/23-Dec-2026/mp-fg-din-dp-shine-alama-iqbal-polo-cup" },
        { name: "Pakistan Today — 24 December triple-header", url: "https://www.pakistantoday.com.pk/2026/12/25/master-paints-diamondsheikhoo-and-fgdin-strike-winning-blows-in-allama-iqbal-polo-cup" },
        { name: "Peak Point — 29 December match report", url: "https://www.peakpoint.pk/en/marinellas-cn-upset-diamond-paints-sheikhoo-steel-as-polo-cup-action-restarts/" },
        { name: "UrduPoint — 29 December match report", url: "https://www.urdupoint.com/daily/livenews/2026-12-29/news-5063269.html" }
      ]
    },
    {
      region: "asia", regionLabel: "Pakistan · Lahore", kind: "Results", kindClass: "result",
      date: "Last play confirmed 25 Dec 2026",
      title: "Cavalier Cup: final was scheduled for 27 December; result unverified",
      body:
        "Technimen Agha and Aeon & Trisl qualified for the main final, while Lotto Carpets Singapore and Super Asia reached the subsidiary final. The club’s announcement, reported by Daily Times, scheduled the main final for 27 December. That date has passed; neither final was verified as of 29 December.",
      sources: [
        { name: "The Nation — opening matches", url: "https://www.nation.com.pk/23-Dec-2026/total-nutrition-technimen-agha-excel-cavalier-polo-cup" },
        { name: "Pakistan Today — Thursday qualifiers", url: "https://www.pakistantoday.com.pk/2026/12/25/lotto-carpets-singapore-sweep-into-subsidiary-final-of-cavalier-developers-polo-cup" },
        { name: "24NewsHD — Friday qualifiers", url: "https://www.24newshd.tv/25-Dec-2026/aeon-trisl-super-asia-shine-cavalier-polo-cup-semifinals" },
        { name: "The Nation — 26 December report on Friday’s qualifiers", url: "https://www.nation.com.pk/26-Dec-2026/aeon-trisl-reach-cavalier-polo-cup-final" },
        { name: "Daily Times — Lahore Polo Club’s announced final date", url: "https://dailytimes.com.pk/1599766/cavalier-polo-cup-2026-commences-on-tuesday-at-lahore-polo-club/" }
      ]
    },
    {
      region: "asia", regionLabel: "India · Jodhpur", kind: "Results", kindClass: "result",
      date: "30 Dec final; reported 31 Dec 2026",
      title: "Vimal Arion Achievers win Jodhpur’s Golden Jubilee Cup 7-5.5",
      body:
        "Jodhpur Polo and Patrika confirm Vimal Arion Achievers’ 7-5.5 Golden Jubilee Cup final win over V Polo on 30 December. Patrika names Felipe Bargalló season MVP with 46 goals, not specifically final MVP. The club’s results page also closes the Rajputana & Central India Cup: Bhutani Infra Achievers beat Carysil Polo 8-5 in the 26 December final. Jodhpur beat Navy Central Academy 6-4 on 28 December; on 29 December Vimal Arion Achievers beat Carysil Polo 5-4.5 for the Abu Seir Cup and Mandore Knights beat Mehran Warriors 8-5 for the Ladies Cup. Newly verified earlier results are Karni Polo Academy 9-5 Balsamand Lake Palace in the 10 December Umaid final, Vimal Arion Achievers 11-5 Carysil/Chandna in the 17 December Jasol Memorial Cup, and Christmas Cavaliers 9-7 Santa’s Steeds in the 25 December Vaara Rajye Cup. The 24 December Hermes score remains disputed: the club gives Bhutani 8-3.5 Jodhpur, Patrika 8-4.5. The season is complete; the club’s Sardar Singh entry dated 2025 is not added as a 2026 result.",
      sources: [
        { name: "Jodhpur Polo — official 2026 cup results; Hermes score differs", url: "https://www.jodhpurpolo.com/tournament" },
        { name: "Patrika — Golden Jubilee final and season awards, 31 December", url: "https://www.patrika.com/jodhpur-news/jodhpur-vimal-aryan-achievers-win-golden-jubilee-21379478" },
        { name: "Patrika — opening result", url: "https://www.patrika.com/jodhpur-news/jodhpur-bhutani-infra-achievers-defeat-navy-academy-prt-21265474" },
        { name: "ETV Bharat — Tuesday results and Wednesday fixture", url: "https://www.etvbharat.com/hi/state/jodhpur-polo-2026-victory-for-jaipur-against-jodhpur-carisil-polo-beats-navy-central-academy-rjs26122206735" },
        { name: "First India News — Army Commander’s Cup", url: "https://firstindianews.com/breaking-news/jodhpur-27vem-jodhapura-polo-sijana-2026-ke-tahata-aja-khela-gaya-armi-kamandarsa-kapa-ka-pradarsana-maica-1798035115" },
        { name: "Patrika — first semifinal and second semifinal preview", url: "https://www.patrika.com/jodhpur-news/jodhpur-bhutan-team-big-win-five-goals-prt-21305343" },
        { name: "Jodhpur Polo — official season programme", url: "https://www.jodhpurpolo.com/jodhpur-polo-season" }
      ]
    },
    {
      region: "arg", regionLabel: "Uruguay · Punta del Este", kind: "Tournament", kindClass: "",
      date: "17–23 Dec 2026",
      title: "Stirling Polo’s Christmas Cup opens the Punta del Este season",
      body:
        "PoloHUB lists 16 teams across low- and medium-handicap divisions in the 17–23 December tournament. Its report does not name a winner in either division; no final score is verified.",
      sources: [{ name: "PoloHUB — dates and division entries", url: "https://polohub.net/en/news/la-christmas-cup-reunio-a-16-equipos-para-abrir-la-temporada-de-polo" }]
    },
    {
      region: "europe", regionLabel: "Germany · Sylt", kind: "Archive result", kindClass: "result",
      date: "2 Aug 2026; republished 23 Dec",
      title: "Sylt archive: Clé de Peau Beauté beat Berenberg 7-6",
      body:
        "POLO+10’s December feature reports the August German Polo Masters final at Keitum-Siidik, not a December fixture. König Sylt took third 6-4.5 over Different Fashion Sylt & Blackforest Polo, and Burckhardt’s Glide won the fifth-place playoff 8-3 over PONY Club Kampen.",
      sources: [{ name: "POLO+10 — August match report", url: "https://poloplus10.com/newcomer-team-cle-de-peau-beaute-wins-the-28th-berenberg-german-polo-masters/" }]
    },
    {
      region: "usa", regionLabel: "USA · Florida", kind: "Result", kindClass: "result",
      date: "27 Dec 2026",
      title: "ConcordEquityGroup.com edge AJT/Santa Clara 13-12 in Wellington’s opener",
      body:
        "The USPA scoreboard records the NPC Opening Classic at the National Polo Center as final: ConcordEquityGroup.com 13, AJT/Santa Clara 12. The scoreboard gives no lineups or scorers. Polo in Wellington puts the 3 January Heritage Cup final on U.S. Polo Assn. Field One at NPC, with Port Mayaca managing the tournament; December Heritage Cup play is not verified here.",
      sources: [
        { name: "USPA — scoreboard, 27 December final", url: "https://www.uspolo.org/tournaments/scoreboard" },
        { name: "National Polo Center — opening-day ticket listing", url: "https://nationalpolocenter.ticketspice.com/opening-day-stadium-december-27-2026" },
        { name: "Polo in Wellington — opener and Heritage Cup final venue", url: "https://poloinwellington.com/calendar/" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina · Palermo", kind: "Disputed result", kindClass: "",
      date: "17–18 Dec 2026 reports",
      title: "Reports differ on the inaugural FIP Military International title",
      body:
        "FIP’s match report gives Brazil a 9.5-9 win over Argentina at Palermo and says the United States beat Argentina II for third. Imago reports Argentina as champion and gives no score. The title conflict remains unresolved; no championship result has been added to the ledger.",
      sources: [
        { name: "FIP — organizer’s final report", url: "https://www.fippolo.com/post/brazil-claims-the-i-fip-military-international-polo-championship-in-palermo" },
        { name: "Imago — conflicting championship report", url: "https://ar.imago.com.ar/es/deportes/151083" }
      ]
    },
    {
      region: "usa", regionLabel: "Coverage desk", kind: "Access gaps", kindClass: "hot",
      date: "22 Dec 2026",
      title: "Chile, Aspen and Jodhpur finals enter the ledger",
      body:
        "La Baguala Ranchillo won the Chilean Open, Piaget won the Aspen championship final and V Polo won the Maharaja of Jodhpur Cup. Argentina's Camilo Castagnola received the Olimpia de Plata for polo. Aspen's trophy naming is disputed; Windsor, Yaloak and Accra Open scores remain unverified.",
      sources: [
        { name: "PoloHUB — Chilean Open final", url: "https://polohub.net/es/noticias/la-baguala-ranchillo-se-consagro-campeon-del-abierto-de-polo-de-chile" },
        { name: "The Aspen Times — St. Regis Cup final", url: "https://www.aspentimes.com/news/photos-aspen-world-snow-polo-championship-moves-to-buttermilk/" },
        { name: "First India News — Jodhpur final", url: "https://firstindianews.com/breaking-news/jodhpur-27vem-jodhapura-polo-sijana-mem-ecaeca-maharaja-opha-jodhapura-kapa-ka-phainala-1797691452" },
        { name: "PoloHUB — Castagnola's Olimpia award", url: "https://polohub.net/es/noticias/jeta-castagnola-gano-el-olimpia-de-plata-2026-en-polo" }
      ]
    },
    {
      region: "arg", regionLabel: "Chile", kind: "Results", kindClass: "result",
      date: "19–20 Dec 2026; subsidiary reported 17 Dec",
      title: "La Baguala Ranchillo win the Chilean Open 13-12",
      body:
        "Victorino Ruiz Jorba scored on the last play to beat Pedernales in the main final at Club de Polo y Equitación San Cristóbal. Standing Rock beat Andes by APEX 10-8 in the separate 12-goal final. PoloHUB reports an 8-5 deficit with two chukkas left; POLO+10 and Hurlingham Polo report an 8-8 tie entering the last chukka and agree on the final score. Los Castaños beat Almahue por Banana Republic 9-8 for the subsidiary cup.",
      sources: [
        { name: "PoloHUB — main final score and deciding goal", url: "https://polohub.net/es/noticias/la-baguala-ranchillo-se-consagro-campeon-del-abierto-de-polo-de-chile" },
        { name: "PoloHUB — main and Serie A finals programme", url: "https://polohub.net/es/noticias/todo-listo-para-la-gran-definicion-del-abierto-de-chile-2026" },
        { name: "PoloHUB — Standing Rock's 12-goal final", url: "https://polohub.net/es/noticias/standing-rock-claims-the-12-goal-title-in-chile" },
        { name: "POLO+10 — 12-goal final and last-chukka score", url: "https://poloplus10.com/standing-rock-win-12-goal-chilean-open/" },
        { name: "Hurlingham Polo — 12-goal final report", url: "https://hurlinghampolo.com/standing-rock-wins-the-12-goal-chilean-open/" },
        { name: "PoloHUB — Los Castaños' subsidiary final", url: "https://polohub.net/es/noticias/los-castanos-cerro-una-temporada-de-pelicula-con-la-copa-subsidiaria" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Awards", kindClass: "",
      date: "21 Dec 2026",
      title: "Camilo Castagnola wins the 2026 Olimpia de Plata for polo",
      body:
        "Argentina's sports journalists' association presented Castagnola with the discipline's silver award in Buenos Aires. His La Natividad La Dolfina teammates Poroto Cambiaso and Bartolomé Castagnola Jr. were the other polo nominees.",
      sources: [{ name: "PoloHUB — award and nominees", url: "https://polohub.net/es/noticias/jeta-castagnola-gano-el-olimpia-de-plata-2026-en-polo" }]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Lineups", kindClass: "",
      date: "Reported 21 Dec 2026",
      title: "Prensa Polo reports eight lineups for the 2027 Argentine Triple Crown",
      body:
        "The reigning champions La Natividad La Dolfina are set to retain their 40-goal foursome. La Hache keeps its lineup and rises to 37 goals under the new handicaps; La Fija is listed as a new 32-goal entry. The outlet says official team names will be confirmed later. These are next-season lineups, not new results for the 2026 tracker.",
      sources: [{ name: "Prensa Polo — reported 2027 lineups", url: "https://prensapolo.com/2026/12/21/triple-corona-2027-equipos/" }]
    },
    {
      region: "usa", regionLabel: "USA · Aspen", kind: "Results", kindClass: "result",
      date: "18 Dec; reported 19 Dec 2026",
      title: "Piaget beat Benetti 14-11 in Aspen; reports differ on trophy name",
      body:
        "Jason Crowder, Alejandro Novillo Astrada and Ken Mayer won the championship final at Buttermilk Ski Area after drought forced a move from Rio Grande Park. The Aspen Times also records Aspen Valley Polo Club beating St. Regis in the separate High Alpine Cup, without giving a score. Trophy naming conflicts: PoloHUB's 17 December report says Grant Ganzi's Benetti 'took home the St. Regis Cup' by beating Nacho Figueras' St. Regis in Thursday's opening match (no score given), whereas The Aspen Times applies the St. Regis Cup name to Friday's Piaget-Benetti final. Both results are listed; which game carried that trophy is unresolved.",
      sources: [
        { name: "The Aspen Times — final score and photo report", url: "https://www.aspentimes.com/news/photos-aspen-world-snow-polo-championship-moves-to-buttermilk/" },
        { name: "PoloHUB — Benetti's opening-match win, 17 December", url: "https://polohub.net/es/noticias/benetti-claims-the-st-regis-cup-after-an-action-packed-showdown" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Result", kindClass: "result",
      date: "Reported 21 Dec 2026; event 16–19 Dec",
      title: "Finca La Rosina win the Cría Cache & CCC Polo Invitational",
      body:
        "Pololine names Finca La Rosina champions over La Hache at El Trébol in Capitán Sarmiento. La Campana–La Victoria took the Lusqtoff Cup over Haras Solís, while Cría Cache won the Municipalidad de Capitán Sarmiento Cup over CCC Polo. Tuni de Narváez was final MVP. The report supplies no final scores; all three ledger entries retain that omission.",
      sources: [{ name: "Pololine — three titles and awards", url: "https://www.pololine.com/news/finca-la-rosina-ganador-del-cria-cache-ccc-polo-invitational/" }]
    },
    {
      region: "arg", regionLabel: "Argentina · Pilar", kind: "Youth / results", kindClass: "result",
      date: "14 Dec; reported 18 Dec 2026",
      title: "Ellerstina take Potrillos Gold; Doña Pacha King's Game win Silver",
      body:
        "Ellerstina beat El Overo 7-6 for the Potrillos Gold Cup at the AAP headquarters in Pilar, with Lorenzo Nero named MVP. Doña Pacha King's Game beat Cría Jas 2-1 in the Silver Cup final; Ramón Benoit received that division's MVP award. These youth titles are separate from Ellerstina's senior-season results.",
      sources: [{ name: "Pololine — 14 December youth finals", url: "https://www.pololine.com/news/ellerstina-won-the-copa-potrillos/" }]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Handicaps", kindClass: "hot",
      date: "16 Dec 2026",
      title: "Panelo, Lavinia and Hine rise to 10 in Argentina's 2027 handicaps",
      body:
        "Argentina's new ratings take effect on 1 January 2027. Tomás Panelo rises to 10 goals in the open ratings, while Pablo Mac Donough and Facundo Pieres move to nine. Catalina Lavinia and Milly Hine both rise to 10 in the women's ratings, putting La Dolfina Thai Polo in line to field a 40-goal side if its lineup stays intact.",
      sources: [
        { name: "Prensa Polo — changes and effective date", url: "https://prensapolo.com/en/2026/12/16/modificaciones-de-handicap-2027/" },
        { name: "Pololine — women's handicaps and 40-goal lineup", url: "https://www.pololine.com/news/ladies-polo-milly-hine-and-catalina-lavinia-are-10-goalers/" },
        { name: "Pololine — open handicaps", url: "https://www.pololine.com/news/tomas-panelo-the-brand-new-10-goaler-in-argentina/" }
      ]
    },
    {
      region: "arg", regionLabel: "Global · Buenos Aires", kind: "Governance", kindClass: "",
      date: "Reported 15 Dec 2026",
      title: "FIP elects Peter Prendeville as president",
      body:
        "The Federation of International Polo announced that Australia's Peter Prendeville succeeds Switzerland's Piero Dillier for a two-year term. Its assembly report reconfirms Uruguay as host of the February 2027 World Championship but does not settle the conflicting exact dates.",
      sources: [
        { name: "FIP — General Assembly report", url: "https://www.fippolo.com/post/fip-holds-2026-general-assembly-and-elects-new-president" },
        { name: "Federación Mexicana de Polo — assembly report", url: "https://fmp.org.mx/fmp-en-asamblea-general-fip-en-argentina/" }
      ]
    },
    /* ---- ARGENTINA ---- */
    {
      region: "arg", regionLabel: "Argentina", kind: "Calendar shake-up", kindClass: "hot",
      date: "2026 season", accent: "var(--clay)",
      title: "Argentina reversed the Triple Crown for 2026 — Hurlingham went first",
      body:
        "The order every polo follower knows — Tortugas, Hurlingham, Palermo — was flipped this year. Hurlingham opened the season on 22 September, Tortugas follows, Palermo closes. The AAP also handed both Qualification Tournament winners a Tortugas berth on top of their Palermo one, pushing the Triple Crown from 44 matches to 52.",
      sources: [
        { name: "Pololine — AAP 2026 calendar", url: "https://www.pololine.com/news/the-aap-revealed-the-complete-calendar-of-the-upcoming-2026-spring-season-in-argentina/" },
        { name: "Pololine — Hurlingham opens the Crown", url: "https://www.pololine.com/articles/the-133rd-hurlingham-open-opens-the-2026-triple-crown/" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Result", kindClass: "result",
      date: "4 Oct 2026",
      title: "La Natividad La Dolfina go back-to-back at Hurlingham",
      body:
        "The 40-goal side — two Cambiasos, two Castagnolas, all on 10 — were 9-3 up by the fourth and never let the margin close. Barto Castagnola Jr. swept MVP of the tournament and MVP of the final, and his horses took two of the three pony awards.",
      score: [
        { team: "La Natividad La Dolfina", goals: "18", win: true },
        { team: "La Hache Polo Team",      goals: "14" }
      ],
      sources: [{ name: "Pololine", url: "https://www.pololine.com/news/133rd-hurlingham-open-la-natividad-la-dolfina-did-it-again/" }]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Result", kindClass: "result",
      date: "8 Nov 2026", accent: "var(--clay)",
      title: "Tortugas complete: La Natividad La Dolfina beat La Hache 16-10",
      body:
        "The rain-delayed championship ended on Sunday 8 November with a 16-10 win for La Natividad La Dolfina. The teams were level at 8-8 after five chukkas before the champions pulled away. Bartolomé Castagnola Jr. scored six, Camilo Castagnola and Poroto Cambiaso five each; Poroto was the Francisco E. Dorignac MVP. This was the combined team's fifth straight Triple Crown tournament title, not five Tortugas titles or five complete Triple Crowns. The zone games and deciders remain in the historical ledger; the final is no longer an upcoming fixture.",
      sources: [
        { name: "Pololine — full final report", url: "https://www.pololine.com/news/86th-tortugas-open-no-matter-how-hard-it-is-la-natividad-la-dolfina-did-it-again/" },
        { name: "Olé — final and title sequence", url: "https://www.ole.com.ar/polo/abierto-tortugas-natividad-dolfina-vencio-hache-sigue-afilada_0_49ko82qOZC.html" },
        { name: "Pololine — La Hache and Las Monjitas to decide League B", url: "https://www.pololine.com/news/86th-tortugas-open-la-hache-and-las-monjitas-to-decide-league-b/" },
        { name: "AAP — official Zone A result and 31 Oct fixture", url: "https://aapolo.com/noticias/detalle/9310" },
        { name: "Pololine — La Hache and La Irenita victorious", url: "https://www.pololine.com/news/86th-tortugas-open-la-hache-and-la-irenita-claimed-impressive-wins/" },
        { name: "Pololine — Ellerstina and La Natividad remain unbeaten", url: "https://www.pololine.com/news/86th-tortugas-open-ellerstina-indios-chapaleufu-and-la-natividad-la-dolfina-remain-unbeaten/" },
        { name: "El Ciudadano — La Natividad 17-7 La Ensenada", url: "https://elciudadano.com.ar/contenido/24293/polo-la-natividad-la-dolfina-volvio-a-ganar-en-tortugas-se-metio-en-la-semifinal" },
        { name: "Prensa Polo — 27-7", url: "https://prensapolo.com/en/2026/10/19/la-natividad-la-dolfina-don-ercole/" },
        { name: "Polohub — La Hache 19-12", url: "https://polohub.net/es/noticias/la-hache-debuta-en-el-abierto-de-tortugas-con-una-victoria-por-19-12" },
        { name: "Polohub — Las Monjitas 16-15", url: "https://polohub.net/es/noticias/las-monjitas-supera-a-hiper-polo-16-15-en-un-partido-que-se-definio" },
        { name: "Polohub — Ellerstina 16-11 Don Ercole", url: "https://polohub.net/es/noticias/ellerstina-indios-chapaleufu-vista-vence-a-don-ercole-larrainvial-y" },
        { name: "Los Andes — La Natividad La Dolfina 18-10 Ellerstina", url: "https://www.losandes.com.ar/deportes/polo-la-natividad-la-dolfina-aplasto-ellerstina-y-es-finalista-del-abierto-tortugas-n6012610" },
        { name: "El Ciudadano — 19th straight win, Zone A decider", url: "https://elciudadano.com.ar/contenido/24434/polo-la-natividad-la-dolfina-logro-su-19o-triunfo-al-hilo-y-es-finalista-del-abi" },
        { name: "Alternativa en Papel — the tiebreak explained", url: "https://alternativaenpapel.com.ar/2026/11/01/triple-empate-diferencia-de-gol-y-final-la-hache-y-un-pase-agonico-a-tortugas/" },
        { name: "AAP — official Zone B decider recap and tiebreak", url: "https://www.aapolo.com/noticias/detalle/9318" },
        { name: "Pololine — new final date announced", url: "https://www.pololine.com/news/new-date-set-for-the-86th-tortugas-open/" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Sponsorship", kindClass: "",
      date: "2 Nov 2026",
      title: "La Hache brings in Yellowrose Polo Ranch as alliance sponsor for Tortugas and Palermo",
      body:
        "La Hache Polo Team announced an alliance with Yellowrose Polo Ranch, the Punta del Este outfit founded in 1996 by Jorge \"Corcho\" Rodríguez, for Tortugas and Palermo. The announcement concerned the 34-goal lineup of Hilario and Carlos María Ulloa with Benjamín and Tomás Panelo. The subsequent Tortugas final was played on 8 November, ending in a 16-10 defeat; the sponsorship announcement is archived here, not a new final fixture.",
      sources: [
        { name: "Pololine — subsequent final result", url: "https://www.pololine.com/news/86th-tortugas-open-no-matter-how-hard-it-is-la-natividad-la-dolfina-did-it-again/" },
        { name: "Infobae", url: "https://www.infobae.com/deportes/2026/11/02/la-hache-y-yellowrose-se-unen-para-jugar-tortugas-y-palermo/" },
        { name: "Cadena 3", url: "https://www.cadena3.com/noticia/deportes/la-hache-y-yellowrose-polo-se-unen-para-brillar-en-tortugas-y-palermo_609433" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Result", kindClass: "result",
      date: "6 Oct 2026",
      title: "Tortugas opening day: Ellerstina and La Ensenada take Zone A honours",
      body:
        "Facundo Pieres top-scored with 10 in Ellerstina Indios Chapaleufú's 18-10 win over La Zeta Kazak — a match that put brothers Facundo and Gonzalo against their brother Nicolás, playing for Kazak. In the other Zone A opener, La Ensenada beat Don Ercole 17-13, Jerónimo del Carril and Diego Cavanagh the standouts. La Natividad La Dolfina had the bye. The opening-day results — now well superseded by six further matches across both zones — are recorded here for the archive.",
      score: [
        { team: "Ellerstina Indios Chapaleufú", goals: "18", win: true },
        { team: "La Zeta Kazak",                goals: "10" }
      ],
      sources: [
        { name: "Prensa Polo — fixtures", url: "https://prensapolo.com/abierto-tortugas/" },
        { name: "Olé", url: "https://www.ole.com.ar/polo/suspension-lluvia-ver-abierto-tortugas_0_0kOBYlWeZG.html" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Result", kindClass: "result",
      date: "12 Dec 2026",
      title: "La Natividad La Dolfina complete a second consecutive Triple Crown at Palermo",
      body:
        "AAP and Pololine report La Natividad La Dolfina beat La Zeta Kazak 20-8 on 12 December to complete the combined team's second straight Triple Crown. Prensa Polo's chukka-by-chukka account instead ends 20-7; the organizer's score is shown pending clarification. AAP names Camilo Castagnola final MVP with 11 goals. Adolfo Cambiaso equalled Juan Carlos Harriott's record of 20 Palermo titles. La Zeta Kazak became the first qualifier to reach the final. Earlier league results remain in the ledger.",
      score: [
        { team: "La Natividad La Dolfina", goals: "20", win: true },
        { team: "La Zeta Kazak", goals: "8" }
      ],
      sources: [
        { name: "AAP — 12 December final and awards", url: "https://www.aapolo.com/noticias/detalle/9365" },
        { name: "Pololine — 20-8 final report", url: "https://www.pololine.com/es/noticias/bicampeones-la-natividad-la-dolfina-volvio-a-conquistar-el-abierto-argentino/" },
        { name: "Prensa Polo — conflicting 20-7 chukka account", url: "https://prensapolo.com/en/2026/12/12/la-natividad-la-dolfina-bicampeon-palermo/" },
        { name: "Pololine — 5 December decider report", url: "https://www.pololine.com/news/133rd-argentine-polo-open-la-natividad-la-dolfina-will-go-for-their-second-consecutive-triple-crown/" },
        { name: "Pololine — La Ensenada 17-16 Don Ercole", url: "https://www.pololine.com/news/la-ensenada-beat-don-ercole-and-qualified-for-the-2027-triple-crown/" },
        { name: "Pololine — 6 December league finale", url: "https://www.pololine.com/news/hiper-and-ellerstina-indios-chapaleufu-victorious-in-the-last-league-games-of-the-133rd-argentine-polo-open/" },
        { name: "AAP — 5 Dec decider (F9 P2)", url: "https://www.aapolo.com/noticias/detalle/9353" },
        { name: "Pololine — 2 December replacement report", url: "https://www.pololine.com/news/la-haches-benjamin-panelo-is-injured-and-will-miss-the-league-decider-against-la-natividad-la-dolfina/" },
        { name: "AAP — first finalist confirmed", url: "https://www.aapolo.com/noticias/detalle/9348" },
        { name: "AAP — La Zeta Kazak 18-11 La Aguada (date discrepancy)", url: "https://www.aapolo.com/noticias/detalle/9347" },
        { name: "Pololine — 29 November round and next fixtures", url: "https://www.pololine.com/news/133rd-argentine-polo-open-la-zeta-kazak-are-through-the-final-and-made-history/" },
        { name: "Pololine — 28 November Zone A results", url: "https://www.pololine.com/news/la-hache-and-la-natividad-la-dolfina-will-search-for-a-spot-in-the-final-of-the-argentine-open/" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Handicaps", kindClass: "",
      date: "2026 list",
      title: "Nero down to 9, Mía Cambiaso up to 10, and a reshuffle after UAE folded",
      body:
        "Juan Martín Nero dropped 10→9 and Jerónimo del Carril 9→8; Antonio Heguy rose 8→9, with Lorenzo Chavanne, Lucas Criado Jr., Paco de Narváez, Beltrán Laulhé and Felipe Vercellino all to 8. Mía Cambiaso went to 10 in the women's game. The UAE Polo Team's disappearance scattered its players: Nero and Monteverde to Las Monjitas, Tomás Panelo to La Hache, Polito Pieres to La Irenita.",
      sources: [{ name: "Living Sports", url: "https://www.livingsports.com/news/team-shake-ups-and-handicap-changes-redefine-the-2026-argentine-polo-landscape" }]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Breeding", kindClass: "",
      date: "Checked 31 Dec 2026",
      title: "La Dolfina auction: official announcement corrects the date to 12 November; outcome still unverified",
      body:
        "La Dolfina's own 15 October announcement scheduled the 2026 annual breeding auction for 12 November, correcting the 11 November date carried in an earlier edition. This is advance notice, not an auction result: no independently verified sale outcome was established in this review. The elapsed event stays out of the upcoming calendar. Los Machitos' site is now accessible with a 2026 horse selection and 2026–27 stallion information; it is no longer a maintenance page, but supplies no result for La Dolfina's auction.",
      sources: [
        { name: "La Dolfina — 2026 auction announcement", url: "https://ladolfina.com/blogs/news/12-de-noviembre-remate-anual-2026" },
        { name: "Los Machitos", url: "https://losmachitos.com/en/home" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Women / result", kindClass: "result",
      date: "11 Dec 2026",
      title: "Women's Open complete: La Dolfina Thai Polo retain the title with a 17-8 final win",
      body:
        "La Dolfina Thai Polo beat La Dolfina II 17-8 on Palermo's ground 2 on Friday 11 December to retain the Argentine Women's Open and win a sixth title. Millie Hine scored six and Catalina Lavinia five; Lavinia was final MVP and Myla Cambiaso received the Fair Play award. Both finalists had arrived unbeaten, but the champions led 9-4 at halftime and 13-7 after five chukkas. Pololine's narrative and awards identify Nina Clarkin while its lineup table says Carina Clarkin, repeating the earlier naming conflict; no roster correction is inferred. This is the main Open championship, distinct from La Ensenada's 12-11 handicap subsidiary win over Capilla del Señor La Herencia NBP at Pilar on 10 December. Both finals are complete and leave the upcoming calendar; qualification results remain in the historical ledger.",
      sources: [
        { name: "Pololine — 11 December final, score and awards; Clarkin naming conflict", url: "https://www.pololine.com/news/la-dolfina-thai-polo-retained-the-womens-argentine-open-and-set-a-record/" },
        { name: "Prensa Polo — final recap and awards", url: "https://prensapolo.com/2026/12/11/la-dolfina-thai-abierto-femenino/" },
        { name: "AAP — 7 December qualification results", url: "https://www.aapolo.com/noticias/detalle/9360" },
        { name: "AAP — 10 December subsidiary final and main-final notice", url: "https://www.aapolo.com/noticias/detalle/9363" },
        { name: "AAP — third-round scores, finalists and next fixtures", url: "https://www.aapolo.com/noticias/detalle/9350" },
        { name: "Pololine — finalists and 11 December final", url: "https://www.pololine.com/news/two-la-dolfina-teams-will-play-the-final-of-the-x-argeentine-womens-open/" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Result", kindClass: "result",
      date: "11 Nov 2026",
      title: "Balanz Capital win the fourth Copa La Hache, 15-10",
      body:
        "Balanz Capital beat La Dolfina Marqués de Riscal 15-10 in the final at La Hache Polo Club, General Rodríguez, on 11 November. Camilo 'Jeta' Castagnola was final MVP. Lac Erika, ridden by Lucas Criado Jr., received the Argentine-bred award; Rolinga Monaguilla, ridden by Lorenzo Chavanne, was Best Playing Pony. The tournament is complete, superseding our opening-day preview.",
      sources: [
        { name: "Pololine — final, published 12 November", url: "https://www.pololine.com/news/balanz-capital-won-the-copa-la-hache/" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Result", kindClass: "result",
      date: "15–27 Nov 2026",
      title: "Epona, Savoir and Bajaj win November titles at Los Machitos and Minuto Siete",
      body:
        "Epona came from behind to beat Roxbury Riders 8-6 in the Copa RUS Los Machitos final on 15 November, with Fermín MacDonough named MVP. Two separate finals followed at Minuto Siete on 27 November: Savoir beat UAE El Overo 6-5 for the Pink Polo Cup, Mora Castagnola scoring five and taking MVP; Bajaj beat Global Port 11-9 for the Copa La Martina, with Patricio Gaynor named MVP. These are distinct tournaments, separate from the Argentine Women's Open.",
      sources: [
        { name: "Pololine — Copa RUS Los Machitos final", url: "https://www.pololine.com/news/epone-the-champions-of-the-copa-rus-los-machitos/" },
        { name: "Pololine — Pink Polo Cup final", url: "https://www.pololine.com/news/savoir-polo-the-winners-of-the-pink-polo-cup/" },
        { name: "Pololine — Copa La Martina final", url: "https://www.pololine.com/news/bajaj-polo-claimed-the-copa-la-martina/" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Result", kindClass: "result",
      date: "12 Dec 2026",
      title: "Velay win the Cámara de Diputados with an 11-8 final victory",
      body:
        "Velay beat La Dolfina 11-8 on Palermo's ground 2 on 12 December. AAP records nine goals for Facundo Sola and names Félix Esaín final MVP. Prensa Polo's account calls the losing side La Dolfina II, while AAP's tournament bulletin distinguishes the finalist La Dolfina from a separate La Dolfina II; the organizer's identification is used here.",
      sources: [
        { name: "AAP — final, teams and awards", url: "https://www.aapolo.com/noticias/detalle/9325" },
        { name: "Prensa Polo — final report and team-name discrepancy", url: "https://prensapolo.com/en/2026/12/12/copa-camara-de-diputados-velay/" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Result", kindClass: "result",
      date: "4–7 Dec; reported 8 Dec 2026",
      title: "Don Ercole Cup: Cría Marmen beat Casa Mendizábal 12-11 for gold",
      body:
        "Prensa Polo's 8 December recap confirms Cría Marmen won the Don Ercole Conte Gold Cup final 12-11 over Casa Mendizábal on 7 December at General Rodríguez; Oswaldo Mendonça was tournament MVP. Four subsidiary finals were played on 4 December: Kazak beat El Refugio 13-6, The Taquito beat Eastern 9-8 in an extra chukka, Kings Lane White beat Cría Huayco 11-10.5, and Roxbury Riders beat Kings Lane Black 8-5. The Spanish report and score list agree on 11-10.5; its English narrative drops the half-goal, although the English fixture list retains it. The original governs here. This resolves the previously unverified finals; the tournament is complete and stays out of the upcoming calendar.",
      sources: [
        { name: "Prensa Polo — 8 December final report and scores, Spanish original", url: "https://prensapolo.com/2026/12/08/don-ercole-cup-by-prensa-polo/" },
        { name: "Prensa Polo — English version, half-goal discrepancy in prose", url: "https://prensapolo.com/en/2026/12/08/don-ercole-cup-by-prensa-polo/" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Result", kindClass: "result",
      date: "5–7 Dec 2026",
      title: "Pilar club finals: Ellerstina, La Aguada, Don Tancredi and Centauros take titles",
      body:
        "AAP records Ellerstina's 20-4 Donovan final win over Tortugas and El Caraya Polo Champagne's 7-6 Pando win over Lincoln on 5 December. On 6 December La Aguada beat Trenque Lauquen 14-13 for Rooney gold; Centauros beat Pilarchico III 11-10 for silver. On 7 December La Aguada beat La Fija La Solución 13-11 for the Juan D. Nelson trophy; Don Tancredi beat La Dolfina Oriental 16-12 for the Estímulo and Centauros beat La Irenita 10-9 for the Cacique. These are separate club competitions, not Palermo or Cámara results.",
      sources: [
        { name: "AAP — Donovan and Pando finals", url: "https://www.aapolo.com/noticias/detalle/9356" },
        { name: "AAP — Rooney finals", url: "https://www.aapolo.com/noticias/detalle/9357" },
        { name: "AAP — Juan D. Nelson final", url: "https://www.aapolo.com/noticias/detalle/9358" },
        { name: "AAP — Estímulo and Cacique finals", url: "https://www.aapolo.com/noticias/detalle/9359" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Result", kindClass: "result",
      date: "8 Dec 2026",
      title: "Sojo and Pía Pando finals: Ellerstina, La Irenita, Indios Chapaleufú and Jockey Club win",
      body:
        "Ellerstina beat La Fija FC 15-13 for the Guillermo Sojo Cup at Pilar; La Irenita beat Magual 10-8 for the subsidiary Alfredo Lalor Cup. In the separate women's Pía Pando tournament, Indios Chapaleufú beat La Varzea 11-7 for gold and Jockey Club beat La Sommertina 8-7 in an extra chukka for silver, Juana Borthaburu scoring the golden goal. Luján Heguy and May Sommer were the Pía Pando finals' MVPs. These are not Argentine Women's Open titles.",
      sources: [
        { name: "AAP — Sojo and Lalor finals", url: "https://www.aapolo.com/noticias/detalle/9361" },
        { name: "AAP — Pía Pando finals", url: "https://www.aapolo.com/noticias/detalle/9362" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Result / backlog resolved", kindClass: "result",
      date: "Reported 4 Dec 2026",
      title: "Calgary Cup: La Familia Rincón Chico lead five title winners at Alegría",
      body:
        "Prensa Polo's now-readable 4 December report confirms La Familia Rincón Chico won the 2026 Calgary Cup at Alegría Polo Club, General Rodríguez, with Teo Neufforge named tournament MVP. Haras Dos Lunas won the Altos del Polo Cup, La Liófila Cría Candelita the Laboratorio Induvet Cup, Gauchito Gil the Pura Sangre Cup and Odevo the Rabieta Cup. The article gives no final scores, opponents or match dates; those fields remain explicitly unknown rather than being inferred from photographs or the publication date. This closes a previously noted reporting gap, not five newly played matches today.",
      sources: [
        { name: "Prensa Polo — 4 December Calgary title report, Spanish original", url: "https://prensapolo.com/2026/12/04/copa-calgary-2026-alegria/" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Result gap", kindClass: "",
      date: "Checked 12 Dec; last announcement 4 Dec 2026",
      title: "La Fija Cup: 11 December finals date elapsed; outcomes remain unverified",
      body:
        "Prensa Polo's 4 December announcement scheduled eight teams in two round-robin zones from 3 to 11 December, ending with the La Fija, Sol de Mayo, Burnet and Cavalier cup finals. That date has elapsed. The report reread on 12 December is still an advance announcement, not confirmation of finalists, play or winners. No result is added to the ledger and the elapsed programme leaves the upcoming calendar. This is a reporting gap, not an assertion that the finals were postponed or that nothing happened.",
      sources: [
        { name: "Prensa Polo — La Fija dates and four-cup programme", url: "https://prensapolo.com/2026/12/04/la-fija-cup-2026/" }
      ]
    },
    {
      region: "arg", regionLabel: "Argentina", kind: "Event report", kindClass: "",
      date: "13 Dec; reported 18 Dec 2026",
      title: "Arakur Polo Experience brings three teams to Ushuaia",
      body:
        "Prensa Polo's follow-up reports the first Arakur Polo Experience at Campo Yagán on 13 December, with three teams of local and Buenos Aires players. That differs from its earlier announcement of friendlies on 14-15 December. The retrospective establishes an event took place, but gives no winner or scores and does not confirm additional play on the previously advertised dates.",
      sources: [
        { name: "Prensa Polo — retrospective dates event to 13 December", url: "https://prensapolo.com/2026/12/18/arakur-polo-experience/" },
        { name: "Prensa Polo — Ushuaia dates, venue and announced participants", url: "https://prensapolo.com/2026/12/11/ushuaia-arakur-semana-deporte/" },
        { name: "Tiempo Fueguino — local report on the programme", url: "https://www.tiempofueguino.com/semana-del-deporte-en-ushuaia-la-feria-del-domingo-tendra-entrada-libre/" }
      ]
    },
    {
      region: "usa", regionLabel: "USA · Texas", kind: "Results", kindClass: "result",
      date: "13 Dec 2026 broadcast post",
      title: "USPA Polo Network confirms Stahl’s second straight arena title",
      body:
        "USPA Polo Network’s 13 December celebration post names Stahl as the 2026 U.S. Open Arena Polo champion, while its fourth-chukker highlight identifies Bersa in the final. The full USPA report and scoreboard remain inaccessible, so the final score is withheld.",
      sources: [
        { name: "USPA Polo Network — championship celebration", url: "https://www.youtube.com/watch?v=sWQsXzFakdw" },
        { name: "USPA Polo Network — Bersa in the final", url: "https://www.youtube.com/watch?v=GdkbWpygerE" }
      ]
    },
    {
      region: "europe", regionLabel: "Switzerland", kind: "Team announcement", kindClass: "",
      date: "11–30 Dec 2026 reports",
      title: "St. Moritz names six teams for the 22–24 January Snow Polo World Cup",
      body:
        "Six teams are listed for the 42nd Snow Polo World Cup on 22–24 January 2027: Azerbaijan Land of Fire, Flexjet, Investec, MACKAGE, Perrier-Jouët and St. Moritz Top of the World. Prensa Polo’s 30 December preview lists Alfredo Bigatti with Azerbaijan, David ‘Pelón’ Stirling with Flexjet, Beltrán Laulhé with MACKAGE and Sapo Caset with St. Moritz. Practice is advertised for 21 January and the finals for Sunday 24 January.",
      sources: [
        { name: "Prensa Polo — full lineups and finals date", url: "https://prensapolo.com/2026/12/30/st-moritz-snow-polo-world-cup/" },
        { name: "Polo Times — six teams and rosters, 11 December", url: "https://www.polotimes.co.uk/index.php?pg=35&story=3712" },
        { name: "Snow Polo St. Moritz — official 2027 dates", url: "https://www.snowpolo-stmoritz.com/" }
      ]
    },
    {
      region: "europe", regionLabel: "Spain", kind: "Result", kindClass: "result",
      date: "15 Nov 2026",
      title: "PX win the Copa Sotoestates to close Sotogrande's autumn tour",
      body:
        "PX beat Quinto Elemento Adrenalina 9-5.5 in the 15 November final, closing the Iberian Polo Tour de Otoño. Pelayo Berazadi scored five and was MVP; JNA Floresta was Best Playing Pony. Earlier in the series, Pololine's 10 November report records Los Schatzies beating PX in the Open de Andalucía; its malformed headline score is not copied into the ledger as a new verified score.",
      sources: [
        { name: "Pololine — Copa Sotoestates final", url: "https://www.pololine.com/news/px-won-the-copa-sotoestates-the-last-tournament-of-the-iberian-polo-tour-de-otono/" },
        { name: "Pololine — Open de Andalucía report", url: "https://www.pololine.com/news/los-schatzies-won-the-open-de-andalucia/" }
      ]
    },
    {
      region: "europe", regionLabel: "Spain", kind: "Result", kindClass: "result",
      date: "15–18 Oct 2026",
      title: "Los Schatzies edge Adrenalina by half a goal at Sotogrande's autumn opener",
      body:
        "Los Schatzies beat Adrenalina 10-9.5 in the final of the Copa de Otoño II at Ayala Polo Club, part of the Iberian Polo Tour's autumn season in Sotogrande. Luis Domecq top-scored for the winners with two; Adrenalina's Nicolás Ruiz Guiñazú was the match's leading scorer with three.",
      score: [
        { team: "Los Schatzies", goals: "10",   win: true },
        { team: "Adrenalina",    goals: "9½" }
      ],
      sources: [{ name: "Pololine", url: "https://www.pololine.com/news/los-schatzies-won-the-copa-de-otono-ii-at-ayala-polo-club/" }]
    },
    {
      region: "europe", regionLabel: "Spain", kind: "Result", kindClass: "result",
      date: "22–25 Oct 2026",
      title: "Quinto Elemento Adrenalina win the Memorial Conde de la Maza at Ayala Polo Club",
      body:
        "Quinto Elemento Adrenalina — Nicolás Ruiz Guiñazú, Nicolás López Fuentes, Martijn Van Scherpenzeel and Philipp Gesell, rated 7 goals and receiving half a goal on handicap — beat Schatzies Polo 9.5-6 in the final, played across 22–25 October at Ayala Polo Club in Sotogrande. The 8-goal Schatzies lineup of Jella Herzer, Juan Gavira, Luis Domecq and Clement Delfosse stayed in touch after trailing 4.5-1 in the first chukka, but Quinto Elemento Adrenalina pulled away again after half-time. Pololine describes the result as opening the Iberian Polo Tour's autumn season, even though the already-reported Copa de Otoño II at the same club ran earlier, 15–18 October — the two are evidently separate legs of the same autumn tour rather than a strict chronological sequence.",
      score: [
        { team: "Quinto Elemento Adrenalina", goals: "9½", win: true },
        { team: "Schatzies Polo",              goals: "6" }
      ],
      sources: [
        { name: "Pololine", url: "https://www.pololine.com/news/quinto-elemento-adrenalina-the-winners-of-the-memorial-conde-de-la-maza/" },
        { name: "Sotogrande Guide — tournament dates", url: "https://www.sotogrande.guide/events/iberian-polo-tour-memorial-conde-de-la-maza" }
      ]
    },
    {
      region: "asia", regionLabel: "Pakistan", kind: "Result", kindClass: "result",
      date: "26 Oct 2026",
      title: "Robson International win Lahore Smart City Polo in Pink on a Mikayil Sami six-goal haul",
      body:
        "Robson International beat Diamond Paints 6-5 in the final of the Lahore Smart City Polo in Pink Tournament 2026 at Lahore Polo Club, with Raja Mikayil Sami scoring every one of his team's goals — including the decider in the fourth chukka that completed a comeback from two down. Raja Jalal Arsalan (3) and Bilal Haye (2) scored for Diamond Paints. The breast-cancer-awareness tournament drew a record 14 teams, including players from England, the Netherlands and Iran; in the subsidiary final, Newage Cables/Master Paints beat Platinum Homes 6-4½.",
      score: [
        { team: "Robson International", goals: "6", win: true },
        { team: "Diamond Paints",       goals: "5" }
      ],
      sources: [{ name: "The Nation", url: "https://www.nation.com.pk/26-Oct-2026/mikayil-stars-robson-lift-lsc-polo-pink-title" }]
    },
    {
      region: "arg", regionLabel: "Uruguay", kind: "Result", kindClass: "result",
      date: "Jan 2026",
      title: "Río Negro Los Tapiales take the 73rd Uruguayan Open",
      body:
        "Uruguay runs on a summer calendar entirely separate from Argentina's spring Triple Crown. The 73rd Abierto Uruguayo ran 2–10 January, with Río Negro Los Tapiales beating Cría Opatí 11-9, and the country staged its first-ever women's Abierto Uruguayo alongside it. Reported via regional outlets rather than confirmed at federation level.",
      sources: [{ name: "Montevideo Portal", url: "https://www.montevideo.com.uy/Tiempo-libre/Polo-en-Punta-del-Este-2026-torneos-historicos-y-test-match-internacional-uc947692" }]
    },

    /* ---- USA ---- */
    {
      region: "usa", regionLabel: "United States", kind: "Result", kindClass: "result",
      date: "26 Apr 2026",
      title: "Pilot take a third U.S. Open, and the Gauntlet splits two ways",
      body:
        "Pilot — Curtis Pilot, Mackenzie Weisz, Lorenzo Chavanne, Camilo Castagnola — beat BTA 15-10 at the National Polo Center, after taking the USPA Gold Cup 10-6 a month earlier. The Dutta Corp had opened the series with a first C.V. Whitney Cup, 14-9. No side has swept all three legs since Pilot did it in the inaugural 2019 Gauntlet.",
      score: [
        { team: "Pilot", goals: "15", win: true },
        { team: "BTA",   goals: "10" }
      ],
      sources: [
        { name: "Prensa Polo — US Open", url: "https://prensapolo.com/en/2026/04/27/us-open-polo-championship-gauntlet-2026/" },
        { name: "Pololine — Whitney Cup", url: "https://www.pololine.com/news/cv-whitney-cup-the-dutta-corp-claimed-the-first-leg-of-the-gauntlet-of-polo/" }
      ]
    },
    {
      region: "usa", regionLabel: "United States", kind: "Result", kindClass: "result",
      date: "13 Sept 2026",
      title: "IGEA win the East Coast Open on a golden goal at Greenwich",
      body:
        "Raúl 'Gringo' Colombres settled it 10-9 against FlyHouse to close the 20-goal championship. Cristián 'Magoo' Laprida took MVP. The tournament also marked U.S. Polo Assn.'s first sponsorship of Greenwich Polo Club, which has hosted the event since 2005.",
      score: [
        { team: "IGEA",     goals: "10", win: true },
        { team: "FlyHouse", goals: "9" }
      ],
      sources: [{ name: "U.S. Polo Assn.", url: "https://www.uspa.com/press-releases/u-s-polo-assn-celebrates-new-partnership-with-the-historic-greenwich-polo-club-at-the-2026-east-coast-open-presented-by-audi" }]
    },
    {
      region: "usa", regionLabel: "United States", kind: "Handicaps", kindClass: "hot",
      date: "28 Apr 2026",
      title: "Chavanne jumps 7 to 9 in a single cycle — Cambiaso and Ulloa come off 10",
      body:
        "The 18-year-old's double of USPA Gold Cup and U.S. Open with Pilot produced the handicap story of the American year. In the same bulletin, Adolfo Cambiaso and Hilario Ulloa both went 10→9 and Francisco Elizalde 9→8, while Lucio Fernández Ocampo rose 5→7 and Mackenzie Weisz 6→7.",
      sources: [
        { name: "Pololine", url: "https://www.pololine.com/news/the-uspa-revealed-the-new-handicaps/" },
        { name: "Prensa Polo", url: "https://prensapolo.com/en/2026/04/29/las-modificaciones-de-handicap-de-usa-luego-del-cierre-de-temporada/" }
      ]
    },
    {
      region: "usa", regionLabel: "United States", kind: "Women", kindClass: "",
      date: "15 Feb 2026",
      title: "Victory Eastern Hay take the U.S. Open Women's — Hine's third straight",
      body:
        "Hazel Jackson scored four and took MVP as Victory Eastern Hay beat La Dolfina 7-5 at the National Polo Center. Millie Hine added three for a third consecutive title. Mía and Myla Cambiaso scored two each in defeat. Jackson, Hine and Hope Arellano are the game's three 10-goal women in the USPA list.",
      score: [
        { team: "Victory Eastern Hay", goals: "7", win: true },
        { team: "La Dolfina",          goals: "5" }
      ],
      sources: [{ name: "U.S. Polo Assn.", url: "https://www.uspa.com/press-releases/supported-by-u-s-polo-assn-the-2026-u-s-open-womens-polo-championship-r" }]
    },
    {
      region: "usa", regionLabel: "United States", kind: "Result", kindClass: "result",
      date: "30 Aug 2026",
      title: "Klentner Ranch run away with the Pacific Coast Open",
      body:
        "A fourth title for the family operation, 16-9 over defending champions La Karina at Santa Barbara, with 67 goals scored across six matches. Ignacio 'Nachi' Viana took MVP.",
      score: [
        { team: "Klentner Ranch", goals: "16", win: true },
        { team: "La Karina",      goals: "9" }
      ],
      sources: [{ name: "Santa Barbara Independent", url: "https://www.independent.com/2026/08/31/klentner-ranch-rides-away-with-the-pacific-coast-open-title/" }]
    },
    {
      region: "usa", regionLabel: "United States", kind: "Looking ahead", kindClass: "",
      date: "Schedules checked 30 Dec 2026",
      title: "Port Mayaca lists its 16-goal Heritage Cup for 3 January",
      body:
        "Port Mayaca hosts the 12–16-goal Heritage Cup. The USPA/NPC schedule lists 3 December–3 January, with the final at NPC’s U.S. Polo Assn. Field One; December match results have not been verified. This is separate from the 27 December NPC opener. FIP now lists 24 April–2 May for the Women’s World Championship in Wellington, matching the USPA/NPC schedule, and names Argentina, Australia, Brazil, Germany, Italy and the United States.",
      sources: [
        { name: "Port Mayaca Polo Club — 2027 winter schedule", url: "https://www.pmpolo.com/2027-polo.html" },
        { name: "Polo in Wellington — Heritage Cup host and final venue", url: "https://poloinwellington.com/calendar/" },
        { name: "Hurlingham Polo — USPA/NPC schedule", url: "https://hurlinghampolo.com/new-season-new-chapter-national-polo-center-wellington-announces-2027-winter-season-schedule/" },
        { name: "FIP — upcoming championships", url: "https://www.fippolo.com/coming-tournaments" }
      ]
    },
    {
      region: "usa", regionLabel: "United States", kind: "Broadcast", kindClass: "",
      date: "2026",
      title: "Chris Fowler fronts ESPN's polo coverage for the first time",
      body:
        "ESPN and ESPN2 carried both the USPA Gold Cup and U.S. Open finals live, with Fowler hosting alongside Kenny Rice and Hall of Famer Adam Snow — an expansion of the landmark 2022 agreement between USPA Global and the network.",
      sources: [{ name: "U.S. Polo Assn.", url: "https://uspa.com/press-releases/uspa-global-and-espn-expand-relationship-with-chris-fowler-for-2026-high" }]
    },
    {
      region: "usa", regionLabel: "United States", kind: "Governance", kindClass: "",
      date: "13 Oct 2026",
      title: "Resolved: the USPA's Tim Kelly/Leighton Jordan transition, confirmed",
      body:
        "A previous edition of this page flagged an unconfirmed USPA leadership change, with a March 2026 release naming Stewart Armstrong as Chairman and later releases naming Tim Kelly in that role instead. The USPA's own 13 October announcement, corroborated by its October 2026 organisational chart, now dates and explains the transition: at a Special Meeting of the Board of Governors on 8 September 2026, Tim Kelly — the sitting President — was elected Chairman of the Board, and Leighton Jordan, a longtime Northeastern Circuit Governor, was elected President to complete the current term through fall 2028. Separately, new Outdoor Polo Rules and Tournament Conditions took effect 1 January 2026, with equine welfare cited as a driver.",
      sources: [
        { name: "USPA — Leighton Jordan elected President", url: "https://www.uspolo.org/news-social/news/leighton-jordan-elected-president-of-the-united-states-polo-association" },
        { name: "USPA — 2026 Organizational Chart (October)", url: "https://d3uxdg7queknzi.cloudfront.net/assets/pdf/2026-USPA-Org-Chart-October.pdf" }
      ]
    },
    {
      region: "usa", regionLabel: "United States", kind: "Milestone", kindClass: "",
      date: "26 Nov 2026 report",
      title: "Polo Hall of Fame: Smicklas and Gerry lead the 2027 honours; Biddle and Scherer receive Iglehart awards",
      body:
        "The Town-Crier's November report distinguishes the honours: Dale Smicklas and Robert Gerry Jr. enter the Hall of Fame; Tom Biddle Sr. receives the Iglehart Award, with Allan Scherer honoured posthumously in that category. Disney, owned and played by Jesse Bray, and Yarara, owned and played by Michael Phipps, are the Horses to Remember honorees. The 38th induction ceremony and awards dinner is scheduled for 12 February 2027. This corrects our earlier headline's inaccurate count rather than announcing a second set of inductees.",
      sources: [
        { name: "Town-Crier — honorees, categories and ceremony", url: "https://gotowncrier.com/2026/11/museum-of-polo-announces-its-2027-hall-of-fame-inductees/" },
        { name: "Museum of Polo — press release", url: "https://polomuseum.org/museum-of-polo-announces-upcoming-2027-hall-of-fame-inductees/" },
        { name: "USPA — 2027 inductees announced", url: "https://www.uspolo.org/news-social/news/2027-museum-of-polo-and-hall-of-fame-inductees-announced" }
      ]
    },
    {
      region: "usa", regionLabel: "United States", kind: "Result", kindClass: "result",
      date: "11 Oct 2026",
      title: "Amasé edge the East Coast Open Women's at New Bridge",
      body:
        "An 11-10 win over Sirius in Aiken to close the 14–18 goal championship, with Hazel Jackson anchoring the Amasé lineup alongside Izzy Brocket, Olivia Uechtritz and Aspen Tinto. No MVP or Best Playing Pony award could be found in any published source. The exact final date is given variously as 11 or 12 October; the pre-announced schedule said the 11th.",
      score: [
        { team: "Amasé", goals: "11", win: true },
        { team: "Sirius", goals: "10" }
      ],
      sources: [{ name: "USPA tournament page", url: "https://www.uspolo.org/calendar/tournaments/east-coast-open-womens-polo-championship" }]
    },
    {
      region: "usa", regionLabel: "United States", kind: "Result", kindClass: "result",
      date: "4 Oct 2026",
      title: "Icon Global take the Association Cup in overtime",
      body:
        "A 9-8 win over Red Mare at New Bridge, unbeaten through the tournament. Tommy Collingwood, Charlie Caldwell, Olivia Uechtritz and Steve Tipler played for the winners; Team USPA's Hope Arellano was in the Red Mare lineup. Well corroborated, though the USPA's own page could not be read directly.",
      score: [
        { team: "Icon Global / Tipler Law", goals: "9", win: true },
        { team: "Red Mare",                 goals: "8" }
      ],
      sources: [{ name: "USPA tournament page", url: "https://www.uspolo.org/calendar/tournaments/association-cup" }]
    },
    {
      region: "usa", regionLabel: "United States", kind: "Result", kindClass: "result",
      date: "18 Oct 2026",
      title: "Ursulus edge Buchalter in a high-scoring send-off for OC Polo Club",
      body:
        "A $15,000 purse and the final edition at the California venue before the tournament moves to Brookshire Arena, Texas in 2027. Ursulus Polo, led by 10-goaler Marissa Wells, beat Buchalter 31-29 in Sunday's final — a very high-scoring arena finish even by the format's standards. Reported via the USPA's own scoreboard, which could not be independently read directly; no secondary outlet carrying box-score detail could be found.",
      score: [
        { team: "Ursulus Polo", goals: "31", win: true },
        { team: "Buchalter",    goals: "29" }
      ],
      sources: [
        { name: "Polohub", url: "https://polohub.net/uspa-womens-arena-open-2026-a-landmark-moment-for-womens-arena-polo/" },
        { name: "USPA scoreboard", url: "https://www.uspolo.org/tournaments/scoreboard" }
      ]
    },
    {
      region: "usa", regionLabel: "United States", kind: "Anniversary", kindClass: "",
      date: "2026 season",
      title: "Newport turns 150, and Brazil comes back",
      body:
        "America's oldest polo club, founded 1876, marked a Diamond Jubilee season. Brazil returned to Newport on 27 June after an 11-year absence, and the rained-out Turkish Airlines finals were replayed on 3 October with a 50-pony parade. Reported locally rather than confirmed at club level.",
      sources: [{ name: "What's Up Newp", url: "https://whatsupnewp.com/2026/09/newport-polos-rained-out-finale-gets-a-saturday-encore-with-a-50-pony-parade/" }]
    },

    /* ---- EUROPE ---- */
    {
      region: "europe", regionLabel: "England", kind: "Result", kindClass: "result",
      date: "14 Jun 2026",
      title: "Balanz Capital win the Cartier Queen's Cup unbeaten, on debut",
      body:
        "17-7 over Aureus at Guards, after surviving a 12-11 overtime semi-final against Dubai on a Lorenzo Chavanne penalty. Jeta Castagnola scored seven in the final and took MVP; his mare Machitos Mamushka was Best Playing Pony. Cartier's 14th consecutive year as title sponsor.",
      score: [
        { team: "Balanz Capital", goals: "17", win: true },
        { team: "Aureus",         goals: "7" }
      ],
      sources: [{ name: "Guards Polo Club", url: "https://www.guardspoloclub.com/tournaments/cartier-queens-cup-season-2026" }]
    },
    {
      region: "europe", regionLabel: "England", kind: "Result", kindClass: "result",
      date: "19 Jul 2026",
      title: "Gaston take a first British Open — and a Heguy family final",
      body:
        "9-8 over Dubai for the Cowdray Gold Cup, with cousins on opposite sides: Cruz Heguy for Gaston, Antonio Heguy for Dubai, sons of Eduardo 'Ruso' and Alberto 'Pepe'. Cruz took MVP.",
      score: [
        { team: "Gaston", goals: "9", win: true },
        { team: "Dubai",  goals: "8" }
      ],
      sources: [{ name: "Cowdray Park Polo Club", url: "https://cowdraypolo.co.uk/" }]
    },
    {
      region: "europe", regionLabel: "England", kind: "International", kindClass: "",
      date: "25 Jul 2026",
      title: "England beat Uruguay for the Coronation Cup",
      body:
        "14-8 on International Day at Guards, with Louis Hine, Oliver Cudmore, Ned Hine and Tomás Beresford. Young England and Young Argentina also met for the Whitbread Trophy with the series level at 1-1.",
      score: [
        { team: "England", goals: "14", win: true },
        { team: "Uruguay", goals: "8" }
      ],
      sources: [{ name: "Hurlingham Polo Association", url: "https://hurlinghampolo.com/past-winners-of-the-coronation-cup/" }]
    },
    {
      region: "europe", regionLabel: "Spain", kind: "Result", kindClass: "result",
      date: "29 Aug 2026",
      title: "Dubai claim a fifth Sotogrande Gold Cup",
      body:
        "16-9 over Sainte Mesme in the high-handicap Copa de Oro at Santa María Polo Club. Bartolomé Castagnola scored six for a third personal title, 16-year-old Pedro Chavanne added four, and Gonzalo Ferrari took MVP. P1 Cars El Bambú won the medium and Vamos Korea the low.",
      score: [
        { team: "Dubai",        goals: "16", win: true },
        { team: "Sainte Mesme", goals: "9" }
      ],
      sources: [{ name: "Andalucia.com — Sotogrande log", url: "https://www.andalucia.com/sotogrande/polo/tournaments/2026" }]
    },
    {
      region: "europe", regionLabel: "France", kind: "Result", kindClass: "result",
      date: "30 Aug 2026",
      title: "Talandracas take the Deauville Coupe d'Or",
      body:
        "9-7 over Barrière Polo Team to close the Barrière Deauville Polo Cup. Lucas Criado swept MVP and Best Playing Pony on the mare Lac Chapera.",
      score: [
        { team: "Talandracas",        goals: "9", win: true },
        { team: "Barrière Polo Team", goals: "7" }
      ],
      sources: [{ name: "Prensa Polo", url: "https://prensapolo.com/en/2026/08/31/la-coupe-dor-deauville/" }]
    },
    {
      region: "europe", regionLabel: "France", kind: "Result", kindClass: "result",
      date: "Sept 2026",
      title: "Chantilly crowns a 16-year-old MVP",
      body:
        "Kazak beat Akasha 10-9 for the Open de France Barnes, and Leon Donoso became the youngest MVP in the tournament's history at 16. In the women's Open de France, Why Not beat Augustinus Bader, with Hazel Jackson named best professional and her own mare El Overo Z7 Michinga taking the pony award.",
      score: [
        { team: "Kazak",  goals: "10", win: true },
        { team: "Akasha", goals: "9" }
      ],
      sources: [{ name: "Cheval Mag", url: "https://www.chevalmag.com/sports/open-de-france-de-polo-2026-kazak-et-why-not-simposent-a-chantilly/" }]
    },
    {
      region: "europe", regionLabel: "Italy", kind: "New event", kindClass: "hot",
      date: "30 May 2026",
      title: "FIP launches a European Arena Championship in the Villa Borghese",
      body:
        "A first edition staged at Piazza di Siena alongside CSIO Rome, with France beating England 4-3 on a Clement Delfosse golden goal and Switzerland taking third over Italy 7-3. FISE president Marco Di Paola reported over 5,000 spectators across four nights and said the event is intended to become a fixture of the European calendar.",
      score: [
        { team: "France",  goals: "4", win: true },
        { team: "England", goals: "3" }
      ],
      sources: [
        { name: "FISE (official)", url: "https://www.fise.it/sport/polo/news-polo/archivio-news-polo/22126-fip-arena-polo-european-championship,-la-prima-edizione-va-alla-francia-argento-inghilterra,-italia-quarta-%20di-paola-%E2%80%9Cevento-innovativo,-successo-straordinario.html" },
        { name: "Prensa Polo", url: "https://prensapolo.com/en/2026/06/01/fip-european-arena-polo-championship-2026-roma/" }
      ]
    },
    {
      region: "europe", regionLabel: "Switzerland", kind: "Snow polo", kindClass: "",
      date: "25 Jan 2026",
      title: "Standing Rock win on the frozen lake at St. Moritz",
      body:
        "6-4.5 over Flexjet in the 41st Snow Polo World Cup, Raúl Laplacette taking MVP with a late run. At Kitzbühel a week earlier, Allianz beat Team Pommery 8-6.5; at Courmayeur, Team Fieracavalli won on debut 7-5. The 42nd St. Moritz edition is confirmed for 22–24 January 2027.",
      score: [
        { team: "Standing Rock", goals: "6",   win: true },
        { team: "Flexjet",       goals: "4.5" }
      ],
      sources: [
        { name: "Pololine", url: "https://www.pololine.com/news/standing-rock-the-winners-of-the-41st-snow-polo-world-cup-st-moritz/" },
        { name: "Snow Polo St. Moritz (official)", url: "https://www.snowpolo-stmoritz.com/1/tournament-2025/42nd-snow-polo-world-cup-st-moritz-2027/" }
      ]
    },
    {
      region: "europe", regionLabel: "FIP", kind: "Confirmed", kindClass: "hot",
      date: "Schedules checked 30 Dec 2026",
      title: "FIP now lists eight teams for the Uruguay World Championship",
      body:
        "FIP’s current listing includes Australia alongside Argentina, Brazil, Pakistan, Spain, Switzerland, Uruguay and the United States. It gives 4–14 February 2027, in line with Radio Viva’s launch report. Pololine’s 4 December report gave 4–12 February. A complete draw and the final-day fixture remain unverified.",
      sources: [
        { name: "FIP — upcoming championships and team list", url: "https://www.fippolo.com/coming-tournaments" },
        { name: "Uruguay Presidency — national-interest declaration", url: "https://www.gub.uy/presidencia/institucional/normativa/resolucion-sn026-se-declara-interes-nacional-xiii-campeonato-mundial-polo" },
        { name: "Radio Viva — 3 December launch report", url: "https://radiovivafm.uy/presentaron-mundial-polo-2027-ocho-selecciones-y-190-caballos-llegaran-a-maldonado/" },
        { name: "Pololine — 4 December championship announcement", url: "https://www.pololine.com/news/uruguay-will-host-the-xiii-fip-world-polo-championship/" },
        { name: "Radio Pakistan — qualification confirmed", url: "https://www.radio.gov.pk/16-11-2026/pakistan-qualify-for-13th-polo-world-cup" },
        { name: "The Nation — unbeaten Abuja campaign", url: "https://www.nation.com.pk/17-Nov-2026/pakistan-qualify-13th-polo-world-cup-beating-nigeria" },
        { name: "FIP (official)", url: "https://www.fippolo.com/post/switzerland-qualifies-for-the-xiii-fip-world-polo-championship" },
        { name: "Asociación Uruguaya de Polo calendar", url: "https://polohub.net/es/noticias/la-asociacion-uruguaya-de-polo-publica-el-calendario-completo-de-su-te" },
        { name: "AAP — Lima result", url: "https://www.aapolo.com/index.php/noticias/detalle/9291" }
      ]
    },
    {
      region: "europe", regionLabel: "England", kind: "Safety", kindClass: "",
      date: "2026 rules",
      title: "The HPA now requires eye protection as well as a certified helmet",
      body:
        "Sports glasses, goggles or a face guard are mandatory for all players, alongside a tightened list of accepted helmet standards — PAS015:2011 with CE mark, VG1, UTAC/CRITT, NOCSAE and EN1384 — with the older PAS015:1998 and SNELL E2001 no longer accepted. Rule wording taken from the HPA's published document via secondary reading; exact clause unconfirmed.",
      sources: [{ name: "HPA helmet rules (PDF)", url: "https://www.hpa-polo.co.uk/download/2026-Helmet-Rules-for-HPA-website-v18.pdf" }]
    },
    {
      region: "europe", regionLabel: "England", kind: "Controversy", kindClass: "hot",
      date: "Ongoing",
      title: "A royal-adjacent polo club is sitting on 500,000 cubic metres of waste soil",
      body:
        "The Royal County of Berkshire Polo Club, home of the Prince of Wales Trophy, has since 2013 taken an estimated 500,000 cubic metres of waste soil containing brick and plastic onto its Winkfield grounds. Bracknell Forest Council issued an enforcement notice with a January 2027 deadline, then withdrew it in 2026 after the club proposed practice pitches and wetland habitat — with no commitment to remove the material. Originally reported by The Times.",
      sources: [{ name: "GB News (syndicated)", url: "https://www.europesays.com/uk/871052/" }]
    },
    {
      region: "europe", regionLabel: "Switzerland", kind: "Milestone", kindClass: "",
      date: "Aug 2026",
      title: "Pierandrea Müller becomes the highest-rated player the Alps have produced",
      body:
        "Raised to +5 in Argentina — a mark no player from the German-speaking polo world has previously held — and from 3 to 4 in England in the same summer. An economics student at the Universidad Católica Argentina, he reached the Abierto de Tortugas final, played the 28-goal Abierto de Pilar Chico, and won the New Zealand Open in February.",
      sources: [{ name: "POLO+10", url: "https://poloplus10.com/pierandrea-mueller-polo-star-alps-handicap-5/" }]
    },

    {
      region: "europe", regionLabel: "England", kind: "Result gap", kindClass: "",
      date: "Checked 21 Dec; fixture 19–20 Dec 2026",
      title: "Windsor junior arena dates elapsed; results not verified",
      body:
        "The HPA's Royal County of Berkshire Polo Club listing now marks the 19-20 December event as passed, but gives no results. It advertised separate groups for ages 8-12 rated zero or below and ages 13-15 rated one or below on arena handicaps. The elapsed fixture leaves the upcoming calendar; no winner or postponement is inferred.",
      sources: [{ name: "HPA — Junior Arena Tournament fixture", url: "https://hpa-polo.co.uk/event/junior-arena-tournament-3/" }]
    },

    /* ---- MIDDLE EAST ---- */
    {
      region: "gulf", regionLabel: "UAE", kind: "Result", kindClass: "result",
      date: "Reported 21 Dec 2026", accent: "var(--clay)",
      title: "Khorshid beat Al Habtoor 5.5-5 for Dubai's Festive League title",
      body:
        "Emarat Al Youm's 21 December report confirms Khorshid beat Al Habtoor 5.5-5, with the half-goal handicap advantage decisive. Manuel Perez was tournament MVP. The report does not specify the final's match date, so the ledger labels its publication date; the earlier fixture was 19 December. The consolation outcome and conflicting Bhansali–Belgravia opening score remain withheld. This 4-goal title is separate from the Churchill, National Day and 2027 Gold Cup events.",
      sources: [
        { name: "Emarat Al Youm — final score and MVP, 21 December", url: "https://www.emaratalyoum.com/sports/local/N7Z4PNJKJBLLDNEUVN5HIZ2VVQ/" },
        { name: "Emarat Al Youm — semifinal and 19 December final pairing", url: "https://www.emaratalyoum.com/sports/local/T4NQKRNI4NCQZFHE43PSCEJ5JM/" },
        { name: "Emarat Al Youm — opening matches", url: "https://www.emaratalyoum.com/sports/local/HAUMS7MPPNFXVEXAAKB3R4MAAQ/" },
        { name: "Visit Dubai — official AHPC Festive League dates and venue", url: "https://www.visitdubai.com/en/festivals-and-events/dubai-events-calendar/ahpc-festive-league" },
        { name: "Few.ae — 2 December Festive League announcement", url: "https://www.few.ae/ahpc-festive-league-brings-polo-to-dubai/" },
        { name: "Gulf Today — Churchill Cup final report", url: "https://www.gulftoday.ae/sport/2026/12/07/al-habtoor-crowned-winners-of-sir-winston-churchill-polo-cup-2026" },
        { name: "Al Habtoor — recap with conflicting final copy", url: "https://www.alhabtoorpoloclub.com/news/553/habtoor-polo-claims-victory-at-the-sir-winston-churchill-cup-2026" },
        { name: "Al Bayan — November title, 7-5", url: "https://www.albayan.ae/sports/miscellaneous-news/1565252" },
        { name: "Gulf Today — November League final", url: "https://www.gulftoday.ae/sport/2026/11/18/habtoor-polo-overcome-mehran-in-thriller-at-ahpc-league" },
        { name: "Ten Furlongs — National Day Cup final", url: "https://tenfurlongsmagazine.com/index.php/news/habtoor-polo-beat-mehran-polo-to-win-uae-national-day-cup" },
        { name: "Dubai Polo Gold Cup (official calendar)", url: "https://www.dubaipologoldcup.com/" },
        { name: "UAE Human Journey — 2026-27 season, 15 events confirmed", url: "https://blog.uaehumanjourney.com/en/2026/10/23/al-habtoor-polo-season-2026-2027-features-15-exciting-events-led-by-the-dubai-gold-cup-series/" },
        { name: "Al Habtoor Polo Club — Halloween Cup 2026 final recap", url: "https://www.alhabtoorpoloclub.com/news/550/habtoor-polo-claim-the-halloween-cup-2026-title!" }
      ]
    },
    {
      region: "gulf", regionLabel: "UAE", kind: "Reported result", kindClass: "result",
      date: "5 Dec; reported 7 Dec 2026",
      title: "Churchill Cup: Habtoor's 7-6.5 win reported; club recap conflicts",
      body:
        "Gulf Today reports Habtoor beating Bhansali 7-6.5 for the 2026 Sir Winston Churchill Cup, with Juan Cruz Guevara named MVP. The club's report dated 5 December names the same finalists and title in its headings but then switches to Mehran and an 11-4.5 National Day Cup score in the final narrative. The ledger explicitly attributes 7-6.5 to Gulf Today rather than treating the club's conflicting copy as score confirmation. Both reports name El Basha as subsidiary winner; the club gives 11-8.5 over Russ. Its inconsistent Bhansali semifinal score is withheld. The Churchill Cup is no longer an upcoming event; the National Day result remains a separate ledger entry.",
      sources: [
        { name: "Gulf Today — 7 December, Habtoor 7-6.5 Bhansali", url: "https://www.gulftoday.ae/sport/2026/12/07/al-habtoor-crowned-winners-of-sir-winston-churchill-polo-cup-2026" },
        { name: "Al Habtoor — 5 December recap, internally conflicting main final", url: "https://www.alhabtoorpoloclub.com/news/553/habtoor-polo-claims-victory-at-the-sir-winston-churchill-cup-2026" }
      ]
    },
    {
      region: "gulf", regionLabel: "UAE", kind: "Result", kindClass: "result",
      date: "15–18 Nov 2026 reports",
      title: "November League: Habtoor beat Mehran 7-5, a separate title from National Day",
      body:
        "Al Bayan's 15 November report and Gulf Today's 18 November report both record Habtoor beating Mehran 7-5 for the November title at Al Habtoor Polo Club. Gulf Today also records Mahra beating Bangash-MV 7.5-7 in the subsidiary final. The exact final date is not established here: Al Badia's recap lists 10 and 12 November opening rounds but labels the final day 31 October, an internal chronology conflict. The ledger therefore uses a labelled report date, not an invented match date. This closes the earlier unverified November outcome without confusing it with the 28 November National Day Cup.",
      sources: [
        { name: "Al Bayan — 15 November title report", url: "https://www.albayan.ae/sports/miscellaneous-news/1565252" },
        { name: "Gulf Today — 18 November final report", url: "https://www.gulftoday.ae/sport/2026/11/18/habtoor-polo-overcome-mehran-in-thriller-at-ahpc-league" },
        { name: "Al Badia — recap with conflicting final-day date", url: "https://albadiamagazine.com/2026/11/16/habtoor-polo-club-were-crowned-tournament-champions/" }
      ]
    },
    {
      region: "gulf", regionLabel: "UAE", kind: "Result", kindClass: "result",
      date: "28 Nov 2026",
      title: "Habtoor beat Mehran 11-4.5 to win the UAE National Day Cup",
      body:
        "Habtoor led throughout the final at Al Habtoor Polo Club, opening a 9-2.5 advantage by the second chukka before winning 11-4.5. Khalaf Al Habtoor was MVP; Canaria, ridden by Juan Cruz Guevara, was Best Playing Pony. Team VC beat PBS 11-6.5 in the separate subsidiary final. The National Day Cup is complete and has been removed from the upcoming calendar.",
      score: [
        { team: "Habtoor Polo", goals: "11", win: true },
        { team: "Mehran Polo", goals: "4.5" }
      ],
      sources: [
        { name: "Ten Furlongs — 1 December final report", url: "https://tenfurlongsmagazine.com/index.php/news/habtoor-polo-beat-mehran-polo-to-win-uae-national-day-cup" },
        { name: "Al Habtoor — official final report", url: "https://www.alhabtoorpoloclub.com/news/552/habtoor-polo-crowned-winners-of-the-uae-national-day-cup-2026" }
      ]
    },
    {
      region: "gulf", regionLabel: "UAE", kind: "Result", kindClass: "result",
      date: "31 Oct 2026",
      title: "Sheikha Alia Al Maktoum leads Ghantoot to the 17th Pink Polo Festival title",
      body:
        "Ghantoot Polo Team beat Elite Polo Team 8-3 in the final of the 17th Pink Polo Festival at Ghantoot Racing & Polo Club, Abu Dhabi, held under the patronage of Sheikh Falah bin Zayed Al Nahyan. Sheikha Alia Al Maktoum, who captained the winning side, took Player of the Match. The breast-cancer-awareness fixture again partnered with Burjeel Breast Centre and Burjeel Cancer Institute, which provided free screening on site.",
      score: [
        { team: "Ghantoot Polo Team", goals: "8", win: true },
        { team: "Elite Polo Team",    goals: "3" }
      ],
      sources: [{ name: "Gulf Today", url: "https://www.gulftoday.ae/sport/2026/11/03/ghantoot-polo-team-crowned-winners-as-pink-polo-festival-kicks-off-new-season" }]
    },
    {
      region: "gulf", regionLabel: "UAE", kind: "Result", kindClass: "result",
      date: "14 Feb 2026",
      title: "Dubai Wolves end UAE Polo's six-year grip on the Gold Cup",
      body:
        "An 11-8 win at Al Habtoor unseated the six-time defending champions. Felix Esain took MVP and his mare Only Caravina the pony award. Habtoor Polo beat Ghantoot in the Bentley Cup the same day, and went on to add the Polo Masters and the Dubai Cup later in the season.",
      score: [
        { team: "Dubai Wolves by Thera", goals: "11", win: true },
        { team: "UAE Polo",              goals: "8" }
      ],
      sources: [
        { name: "Gulf Today", url: "https://www.gulftoday.ae/sport/2026/02/16/dubai-wolves-by-thera-overcome-uae-polo-to-clinch-dubai-gold-cup" },
        { name: "POLO+10", url: "https://poloplus10.com/dubai-wolves-by-thera-claim-a-phenomenal-victory-in-the-dubai-gold-cup-2026-final/" }
      ]
    },
    {
      region: "gulf", regionLabel: "Saudi Arabia", kind: "Result", kindClass: "result",
      date: "17 Jan 2026",
      title: "AlUla Desert Polo puts Vision 2030 money behind the sport",
      body:
        "Team Defender beat Team AlUla 9-8 in the fifth edition, played at the AlFursan Equestrian Village with Pablo Mac Donough, Pelón Stirling, Nacho Figueras and Lia Salvo in the field alongside HRH Prince Salman bin Sultan. The Royal Commission for AlUla holds hosting rights through a partnership with SURJ Sports Investment, a Public Investment Fund subsidiary.",
      score: [
        { team: "Team Defender", goals: "9", win: true },
        { team: "Team AlUla",    goals: "8" }
      ],
      sources: [
        { name: "POLO+10", url: "https://poloplus10.com/alula-desert-polo-2026/" },
        { name: "Hurlingham Polo", url: "https://hurlinghampolo.com/alula-desert-polo-2026/" }
      ]
    },
    {
      region: "gulf", regionLabel: "UAE · Ghantoot", kind: "Result", kindClass: "result",
      date: "19 Dec; reported 20 Dec 2026",
      title: "Noon edge Bin Drai 5.5-5 to win the Sultan bin Zayed Cup",
      body:
        "Emirates 7 and Gulf Today report Noon's 5.5-5 victory over Bin Drai on 19 December at Ghantoot Racing & Polo Club. Six teams contested the 8-goal tournament. Gulf Today names Bautista Alberdi Best Professional Player and Rashid Alabbar Best Amateur Player. This is distinct from Khorshid's Festive League title in Dubai.",
      sources: [
        { name: "Emirates 7 — 20 December final report", url: "https://www.emirates7.com/article/149281" },
        { name: "Gulf Today — final and player awards", url: "https://www.gulftoday.ae/sport/2026/12/21/noon-crowned-champions-of-sultan-bin-zayed-polo-cup" },
        { name: "Emarat Al Youm — earlier Ghantoot final announcement", url: "https://www.emaratalyoum.com/sports/local/2MD46SZ4IZHWJLIVZRMPDDV3AM/" }
      ]
    },
    {
      region: "gulf", regionLabel: "Qatar", kind: "Result gap", kindClass: "",
      date: "Checked 18 Dec 2026",
      title: "Polo AlMarsa: previously listed Qatar dates elapsed without verified play",
      body:
        "Polo AlMarsa's official site still announces a 2026 return to Old Doha Port following the December 2025 inaugural event, but does not give dates. The previously listed 10–12 December dates have passed without independently verified play or a result in this review. A 2026 women's roster remains unverified.",
      sources: [
        { name: "Polo AlMarsa", url: "https://poloalmarsa.com/" },
        { name: "Qatar Tribune — women's team confirmed", url: "https://www.qatar-tribune.com/article/252004/nation/four-golds-among-seven-event-show-prizes-for-polo-almarsa" },
        { name: "ILoveQatar.net — 2026 dates", url: "https://www.iloveqatar.net/events/sports/polo-almarsa-qatar-2026" }
      ]
    },

    /* ---- ASIA ---- */
    {
      region: "asia", regionLabel: "Pakistan", kind: "Result", kindClass: "result",
      date: "20 Dec; reported 21 Dec 2026",
      title: "FG/Din dominate Lahore Open final 12-2",
      body:
        "FG/Din beat Diamond Paints/ASEAN 12-2 in Sunday's final at Lahore Polo Club. Marcos Rivarola scored five and Mumtaz Abbas Niazi three. SQ/FG Din took third place with a 6-3 subsidiary win over Diamond Paints/Sheikhoo Steel. The Nation confirms the 18 December semifinals: FG/Din 6-4 SQ/FG Din and ASEAN 6-5 Sheikhoo. The tournament is complete; the earlier Dawn/The News disagreement over ASEAN's 14 December opponent remains explicit in the historical ledger.",
      sources: [
        { name: "Pakistan Today — main and subsidiary finals, 21 December", url: "https://www.pakistantoday.com.pk/2026/12/21/fgdin-thrash-diamond-paints-12-2-to-lift-lahore-open-polo-title" },
        { name: "Minute Mirror — 20 December final report", url: "https://minutemirror.com.pk/fg-din-down-diamond-paints-asean-to-lift-samsung-15th-lahore-open-polo-trophy-677014/" },
        { name: "The Nation — Friday semifinal results, reported 19 December", url: "https://www.nation.com.pk/19-Dec-2026/fg-din-dp-asean-reach-samsung-15th-lahore-open-polo-final" },
        { name: "Dawn — 16 December league finish and semifinal announcement", url: "https://www.dawn.com/news/2051767" },
        { name: "Pakistan Today — league results and semifinalists", url: "https://www.pakistantoday.com.pk/2026/12/17/four-teams-seal-semi-final-berths-as-lahore-open-polo-league-stage-concludes" },
        { name: "Dawn — 14 December matches", url: "https://www.dawn.com/news/2051269" },
        { name: "The News — 14 December opponent listed as Barry's Polo", url: "https://www.thenews.pk/print/1454294-narrow-victories-for-diamond-paints-asean-sheikhoo-steel-in-lahore-polo" },
        { name: "The Nation — 13 December matches", url: "https://www.nation.com.pk/14-Dec-2026/sq-fg-din-dp-sheikhoo-fg-din-win-lahore-open-polo" },
        { name: "The Nation — 8 December opening matches", url: "https://www.nation.com.pk/09-Dec-2026/mp-biocos-fg-din-win-samsung-15th-lahore-open-polo-openers" },
        { name: "The Nation — 9 December match and team-name discrepancy", url: "https://www.nation.com.pk/10-Dec-2026/hamza-s-five-goal-blitz-steers-sq-fg-din-win-samsung-15th-lahore-open-polo" },
        { name: "HUM — partnership announcement and 8-20 December dates", url: "https://www.hmagpak.com/10-Dec-2026/samsung-partners-lahore-polo-club-15th-lahore-open-polo-championship" }
      ]
    },
    {
      region: "asia", regionLabel: "India · Rajasthan", kind: "Result", kindClass: "result",
      date: "19 Dec 2026",
      title: "V Polo beat Jodhpur 8-6 for the Maharaja of Jodhpur Cup",
      body:
        "First India News and Kotputli News report V Polo's two-goal win at the Maharaja Gajsingh Sports Foundation ground. First India credits Santiago Marambio with five goals for V Polo. The final joins the two semifinal results already in the ledger.",
      sources: [
        { name: "First India News — 19 December final report", url: "https://firstindianews.com/breaking-news/jodhpur-27vem-jodhapura-polo-sijana-mem-ecaeca-maharaja-opha-jodhapura-kapa-ka-phainala-1797691452" },
        { name: "Kotputli News — final score corroboration", url: "https://www.kotputlinews.in/news/indian-air-force-displays-ultimate-aerial-might-at-jodhpur-polo-season-2026" },
        { name: "First India News — semifinal results", url: "https://firstindianews.com/breaking-news/jodhpur-polo-sijana-2026-mem-maharaja-opha-jodhapura-kapa-ke-phainala-ki-timem-taya-1797609377" }
      ]
    },
    {
      region: "asia", regionLabel: "Pakistan", kind: "Result", kindClass: "result",
      date: "6 Dec 2026; reported 7 Dec",
      title: "Corps Commander Cup: FG/Din beat Honda/Sheikhoo Steel 8-7 for the title",
      body:
        "The Nation and Pakistan Today report FG/Din's 8-7 win over Honda/Sheikhoo Steel in Sunday's 6 December final at Jinnah Polo Fields. Hamza Mawaz Khan scored five and was player of the final; Mian Abbas Mukhtar scored the winner after FG/Din trailed 5-7 in the last chukka. AOS/Rijas/Guard Group beat Master Paints/Newage 7-4 in the subsidiary final. This resolves the missing final results and opponents in our previous edition; the elapsed fixture is removed from the calendar. The earlier semifinals and SQ/FG Din's 7-2 win remain in the ledger, while the inconsistent earlier FG/Din group score stays withheld.",
      sources: [
        { name: "The Nation — 7 December finals report", url: "https://www.nation.com.pk/07-Dec-2026/hamza-s-heroics-help-fg-din-win-14th-corps-commander-polo-cup" },
        { name: "Pakistan Today — main and subsidiary finals", url: "https://www.pakistantoday.com.pk/2026/12/07/fgdin-edge-hondasheikhoo-steel-in-thrilling-8-7-finish-to-lift-corps-commander-polo-cup" },
        { name: "The News — semifinal results and 6 December finals", url: "https://www.thenews.pk/print/1452211-honda-sheikhoo-in-main-final-of-corps-commander-polo" },
        { name: "The Nation — earlier round and score discrepancy", url: "https://www.nation.com.pk/03-Dec-2026/fg-din-sq-fg-din-score-wins-corps-commander-polo-cup" }
      ]
    },
    {
      region: "asia", regionLabel: "Pakistan / Nigeria", kind: "Qualification", kindClass: "result",
      date: "Confirmed 16 Nov 2026",
      title: "Pakistan take Abuja's World Cup berth after a 9-5 win over Nigeria",
      body:
        "Pakistan qualified unbeaten from the four-team Zone E tournament in Abuja, beating Nigeria 9-5 after victories against Iran and India. Radio Pakistan confirmed qualification on 16 November; The Nation followed on 17 November. The berth is for the February 2027 World Championship in Uruguay, not a world title. Search reports disagree over handicap half-goals in the earlier Iran and India games, so those scores are not added as verified results.",
      sources: [
        { name: "Radio Pakistan — 16 November bulletin", url: "https://www.radio.gov.pk/16-11-2026/pakistan-qualify-for-13th-polo-world-cup" },
        { name: "The Nation — 17 November report", url: "https://www.nation.com.pk/17-Nov-2026/pakistan-qualify-13th-polo-world-cup-beating-nigeria" }
      ]
    },
    {
      region: "asia", regionLabel: "India", kind: "Heritage", kindClass: "",
      date: "2026 season",
      title: "The Army still carries Indian polo",
      body:
        "The Indian Polo Association, founded 1892, shares its registered office with 'B' Squadron, 61 Cavalry at Delhi Cantt — a neat illustration of how far the Army underwrites the grounds, horses and player pipeline. The Calcutta Polo Club, the world's oldest, still runs the Ezra Cup.",
      sources: [{ name: "Indian Polo Association", url: "https://www.ipa.co.in/" }]
    },
    {
      region: "asia", regionLabel: "India", kind: "Result", kindClass: "result",
      date: "18 Oct 2026",
      title: "PBG-Udai end a two-decade wait as Delhi's Baroda Cup concludes",
      body:
        "The Baroda Cup Polo 2026 closed at the Army Equestrian Centre, Delhi, under the patronage of H.H. Princess Asha Raje Gaekwad. Team Andaaz — Ryan Kidwai, Swastik Devgun, Ojaswi Khaneja and Major Romick Sharma — took the Baroda Cup presentation over Crown Vet. In the tournament's other championship, PBG-Udai, led by captain Deepak Udar and fielding President's Bodyguard trooper Dafadar Sukhjit Singh, beat Thunderbolt to win the regiment's 8-goal trophy for the first time in roughly two decades. No scores were published for either final. The result opens Delhi's fall season, which the Indian Polo Association's Army Polo and Riding Centre runs through to the President's Polo Cup in late November.",
      sources: [
        { name: "myKhel", url: "https://www.mykhel.com/more-sports/baroda-cup-polo-2026-concludes-in-delhi-team-andaaz-pbg-udai-take-top-honours-456847.html" },
        { name: "Firstpost", url: "https://www.firstpost.com/sports/pbg-udar-baroda-cup-trophy-polo-in-delhi-enters-new-chapter-14054298.html" }
      ]
    },
    {
      region: "asia", regionLabel: "India", kind: "Controversy", kindClass: "hot",
      date: "2 Nov 2026",
      title: "A doping row engulfs India's squad for the Abuja World Cup playoffs",
      body:
        "Naveen Singh, left off India's seven-man squad for the 9–16 November FIP Zone E Playoffs in Abuja, has written to the Indian Polo Association alleging irregularities in selection — chiefly that a player not on the original shortlist of 12, who missed the coaching camp and practice sessions, and who returned a positive NADA test for cocaine last year, was nonetheless picked. Naveen says an IPA executive committee member confirmed a panel had barred the player from international selection for two years, a ban he says was never enforced, after the IPA itself imposed only a three-month suspension despite NADA rules allowing up to three years. National coach Col. NS Sandhu defended the selection, saying the player's ban had run its course and he was eligible, and dismissed the affair as manufactured controversy. Reported via a single wire source (PTI, carried by Rediff); no response from the player named in the allegations, who Naveen did not identify publicly, could be found.",
      sources: [{ name: "Rediff / PTI", url: "https://www.rediff.com/sports/report/snubbed-indian-player-questions-polo-world-cup-selection/20261102.htm" }]
    },
    {
      region: "asia", regionLabel: "India", kind: "Result", kindClass: "result",
      date: "23 Mar 2026",
      title: "Jaipur take an 11th Indian Open",
      body:
        "Jaipur Optiemus Achievers beat Jindal Panther 12-9, Alejo Aramburu scoring eight. HH Maharaja Sawai Padmanabh Singh, Pratap Singh Kanota and Daniel Otamendi completed the scoring. India's game remains underpinned by the Army — the 61st Cavalry at Delhi Cantt shares an address with the Indian Polo Association itself, and the Calcutta Polo Club, the world's oldest, still runs the Ezra Cup.",
      score: [
        { team: "Jaipur Optiemus Achievers", goals: "12", win: true },
        { team: "Jindal Panther",            goals: "9" }
      ],
      sources: [{ name: "The News Mill", url: "https://thenewsmill.com/2026/03/jaipur-optiemus-achievers-win-indian-open-polo-championship-12-9-against-jindal-panther/" }]
    },
    {
      region: "asia", regionLabel: "Pakistan", kind: "Result", kindClass: "result",
      date: "9 Mar 2026",
      title: "FG Polo take the Quaid-e-Azam Gold Cup in Lahore",
      body:
        "A 10-8 win over Master Paints/Diamond Paints in the 63rd National Open. Raja Mikayial Sami scored five and was named best Pakistani player; Facundo Retamar Carnero top-scored the tournament. Earlier in the season the Punjab Polo Cup reached its 97th edition — billed as Pakistan's oldest continuously held sporting event at 141 years.",
      score: [
        { team: "FG Polo",                      goals: "10", win: true },
        { team: "Master Paints / Diamond Paints", goals: "8" }
      ],
      sources: [{ name: "The Nation", url: "https://www.nation.com.pk/09-Mar-2026/fg-polo-clinch-63rd-allied-bank-national-open-polo-trophy" }]
    },
    {
      region: "asia", regionLabel: "Pakistan", kind: "Result", kindClass: "result",
      date: "25 Oct 2026",
      title: "Team Asean take the Serena Polo Cup in Islamabad",
      body:
        "A 10–6.5 win over Team HN at the Islamabad Club Polo Grounds, in a final organised by Serena Hotels under its Sports Diplomacy Initiative. Eulogio led Team Asean's scoring with four goals, with Maisam Baloch, Haider Asad and Abdullah Faisal adding two apiece; Ibrahim Khalil and Saqib Khakwani scored two each for Team HN, who were credited a half-goal handicap. The closing ceremony was attended by the US, Polish and Japanese diplomatic missions in Islamabad.",
      score: [
        { team: "Team Asean", goals: "10", win: true },
        { team: "Team HN",    goals: "6½" }
      ],
      sources: [{ name: "The Nation", url: "https://www.nation.com.pk/25-Oct-2026/team-asean-crowned-serena-polo-cup-2026-champions" }]
    },
    {
      region: "asia", regionLabel: "Thailand & Malaysia", kind: "Result", kindClass: "result",
      date: "2026 season",
      title: "Thai Polo marks 20 years; Malaysia plays under royal patronage",
      body:
        "The B.Grimm Thai Polo Open reached its 20th anniversary on 24 January at Pattaya, with Thai Polo winning the HRH Princess Maha Chakri Sirindhorn Cup against teams from Hong Kong, China and Germany. In Malaysia, Samudera and Sri Bendahara took the two Cahaya Cup divisions in June, with trophies presented by the Sultan of Pahang. Worth correcting a persistent listing error: the King's Cup Elephant Polo has not been staged since 2018.",
      sources: [
        { name: "Royal Malaysian Polo Association", url: "https://rmpa.org.my/cahaya-cup-2026/" },
        { name: "Thai Polo Open coverage", url: "https://www.newssummedup.com/summary/Thai-Polo-marks-20th-anniversary-with-Princesss-Cup-B-Grimm-Thai-Polo-Open-victory-rhhd2a" }
      ]
    },
    {
      region: "asia", regionLabel: "China", kind: "Business", kindClass: "",
      date: "2026",
      title: "Ralph Lauren plants a flag in Beijing as Tianjin's great white elephant sits empty",
      body:
        "Sunny Times Polo Club in Yanqing, Beijing, hosted an inaugural Ralph Lauren Polo Cup — a luxury brand entering Chinese polo for the first time — alongside the Beijing Metropolitan Polo Cup. Coverage has been society-page rather than sporting, with no published scores. Meanwhile the Tianjin Goldin Metropolitan Polo Club, once China's marquee venue, has been effectively defunct since its owner's 2022 bankruptcy.",
      sources: [{ name: "Sunny Times / Visit Beijing", url: "https://r.visitbeijing.com.cn/attraction/36" }]
    },

    /* ---- AFRICA ---- */
    {
      region: "africa", regionLabel: "Nigeria · Lagos", kind: "Women / result", kindClass: "result",
      date: "Reported 6 Dec 2026; match date unspecified",
      title: "Accra women beat Nairobi 6-4 for the Lagos international title",
      body:
        "Lagos Polo Club's own journal names Accra Polo Club winners of its 2026 Ladies International Polo Tournament after a 6-4 final against Nairobi Polo Club. The bulletin is dated 6 December but does not state the match date; the ledger uses the report date. This is a separate event from the Accra Open in Ghana.",
      sources: [{ name: "Lagos Polo Club — women's final report", url: "https://lagospolong.com/blog/accra-polo-club-wins-the-ladies-international-polo-tournament" }]
    },
    {
      region: "africa", regionLabel: "Ghana", kind: "Result gap / fixture", kindClass: "",
      date: "Final 20 Dec; checked 25 Dec 2026",
      title: "Accra Open final streamed 20 Dec; winner unverified",
      body:
        "Accra Polo Club's 2026-27 calendar lists the Accra Open for 15-20 December, and a livestream identified as the 2026 final began on 20 December at the club. The club's detail page still shows December 2025 fixtures. The 2026 finalists, winner and score are not verified here. The club lists its next President's Cup for 1 January 2027, with dawn play followed by brunch.",
      sources: [
        { name: "The Titan (YouTube) — 20 December final live stream", url: "https://www.youtube.com/live/Vwlr7pP8Vfk" },
        { name: "Accra Polo Club — 2026-27 dates and President's Cup", url: "https://accrapoloclub.com/tournaments/" },
        { name: "Accra Open — detail page retains 2025 fixtures", url: "https://accrapoloclub.com/tournaments/accra-open/" }
      ]
    },
    {
      region: "africa", regionLabel: "Ghana", kind: "Result", kindClass: "result",
      date: "10 Oct 2026",
      title: "Dad's Army take the Accra Trustees' Cup by half a goal",
      body:
        "A 6-5½ win over DSGHOB in the final, Dantani Sahnoon named MVP and presented with his trophy by Accra Polo Club trustees chairman Alhaji Yusif Ibrahim. Brothers Edward and Gerald Osei Boakye Jnr, with South African Rattray, led a late DSGHOB charge that fell just short. The Pink Polo Trophy, which funds breast-cancer screening and education in Ghana, follows from 27 October.",
      score: [
        { team: "Dad's Army / African Polistas", goals: "6",  win: true },
        { team: "DSGHOB",                        goals: "5½" }
      ],
      sources: [{ name: "MyJoyOnline", url: "https://www.myjoyonline.com/dads-army-african-polistas-crowned-champions-of-2026-accra-polo-club-trustees-cup/" }]
    },
    {
      region: "asia", regionLabel: "India", kind: "Result", kindClass: "result",
      date: "Oct – Nov 2026",
      title: "Jaipur sweeps the autumn block — Sawai Man Guard, Kanota and now the Birla Cup",
      body:
        "Team Jaipur took the Sawai Man Guard Cup 9-7 over Team Sternhagen, Padmanabh Singh and Martin Carlos Donovan leading the way — reported by the Indian press but not independently confirmable. Jaipur followed up by winning the Gen Amar Singh Kanota Cup 7-4 over Mayfair Polo Team at the Rajasthan Polo Club, Padmanabh Singh scoring four, with Angad Kalaan and South African Lance Watson adding the rest. A third title followed on 24 October: Team Jaipur beat Team Mayfair Polo 8-6 under floodlights at the Rajasthan Polo Club to take the B.M. Birla Cup, Padmanabh Singh again the top scorer with five; Devvrath Singh Jhalamand, on the losing side, was named the tournament's most valuable player. The Jaipur season closes 25 October, while Delhi's season — opened 12 October — runs to 22 November.",
      score: [
        { team: "Team Jaipur", goals: "8", win: true },
        { team: "Team Mayfair Polo", goals: "6" }
      ],
      sources: [
        { name: "Times of India", url: "https://timesofindia.indiatimes.com/city/jaipur/annual-sept-jaipur-polo-season-2026-padmanabh-singh-martin-carlos-donovan-help-team-jaipur-beat-team-sternhagen-9-7-in-sawai-man-guard-cup-final/articleshow/134859504.cms" },
        { name: "News18 — Kanota Cup", url: "https://www.news18.com/sports/hh-maharaja-padmanabh-singh-stars-as-jaipur-polo-clinch-kanota-cup-title-ws-l-9605741.html" },
        { name: "Times of India — B.M. Birla Cup", url: "https://timesofindia.indiatimes.com/city/jaipur/padmanabh-singh-excels-as-team-jaipur-lift-bm-birla-cup-beating-team-mayfair-polo-8-6-in-final/articleshow/135176535.cms" },
        { name: "Indian Polo Association", url: "https://www.ipa.co.in/" }
      ]
    },
    {
      region: "africa", regionLabel: "South Africa", kind: "Result", kindClass: "result",
      date: "16 May 2026",
      title: "Team USA win the Nedbank International at Inanda",
      body:
        "A 13-8 win in Sandton on the seventh American tour of South Africa since 1974. Steve Krueger, who had captained the USA through the FIP Zone A qualifier in Florida two weeks earlier, took MVP again.",
      score: [
        { team: "USA",          goals: "13", win: true },
        { team: "South Africa", goals: "8" }
      ],
      sources: [{ name: "Sandton Times", url: "https://sandtontimes.co.za/2026-nedbank-international-polo/" }]
    },
    {
      region: "africa", regionLabel: "South Africa", kind: "Result", kindClass: "result",
      date: "14 Nov 2026",
      title: "South Africa and England draw the Standard Bank Test 6-6",
      body:
        "The 14 November international at Val de Vie Estate ended 6-6, with no outright winner. England captain Matt Perry received MVP. Polo Times' 16 November report records the draw, independently echoed by a 19 November South African report. This supersedes our fixture preview; no champion has been invented for the results ledger.",
      sources: [
        { name: "Polo Times — 16 November match report", url: "https://www.polotimes.co.uk/index.php?pg=35&story=3707" },
        { name: "Mzansi Urban Report — 19 November recap", url: "https://mzansiurbanreport.com/2026/11/19/val-de-vie-polo-test-ends-level-at-6-6/" }
      ]
    },
    {
      region: "africa", regionLabel: "Morocco", kind: "International", kindClass: "",
      date: "10 May 2026",
      title: "Morocco beat the USA to win their own trophy — with Saudi Arabia in the field",
      body:
        "The 6th Mohammed VI International Polo Trophy, under royal patronage across Rabat and Asilah, finished Morocco 9-5 USA, with Portugal third. Six nations competed — Morocco, USA, Hungary, Saudi Arabia, Portugal and France — making it a rare fixture where a Gulf national side plays on African soil.",
      score: [
        { team: "Morocco", goals: "9", win: true },
        { team: "USA",     goals: "5" }
      ],
      sources: [{ name: "Morocco World News", url: "https://www.moroccoworldnews.com/2026/05/296710/the-win-crowned-an-impressive-campaign-for-morocco-which-opened-the-tournament-with-a-win-over-hungary-before-defeating-portugal-in-the-following-round/" }]
    },
    {
      region: "africa", regionLabel: "Nigeria & Kenya", kind: "Result", kindClass: "result",
      date: "2026 season",
      title: "Lagos stages Africa's biggest meeting; Nairobi enters a sixth sponsored season",
      body:
        "The NPA Lagos International ran 27 January to 15 February at Ikoyi — around 30 teams, 120 players and 480 horses, with Lagos STL taking the Majekodunmi Cup. In Kaduna, the Access Bank–UNICEF Charity Shield drew 20-plus teams for children's education programmes. Kenya's season opened in June; Nairobi Hospital beat Tusker Malt 5-2 for the Trustees Cup, with Kenya Breweries renewing sponsorship for a sixth year.",
      sources: [
        { name: "Nigeria Polo Association", url: "https://npa-polo.ng/" },
        { name: "Kenya Online News", url: "https://www.kenyaonlinenews.com/nairobi-polo-scene-gears-up-for" }
      ]
    },
    {
      region: "africa", regionLabel: "Kenya", kind: "Result", kindClass: "result",
      date: "25 Oct 2026",
      title: "Standing Rock win Nairobi's own Pink Polo Tournament",
      body:
        "A 10-7 win over Mercedes Black in the grand final at Nairobi Polo Club on Sunday 25 October, the second day of a two-day breast-cancer-awareness fixture newly backed by Mercedes-Benz/CFAO Mobility Kenya as official car sponsor. Tom Boddie scored four for Standing Rock; Jamie Excell led Mercedes Black's reply with three. It is a separate event from the UAE's Ghantoot-hosted Pink Polo Festival, which Ghantoot Polo Team won the same week.",
      score: [
        { team: "Standing Rock", goals: "10", win: true },
        { team: "Mercedes Black", goals: "7" }
      ],
      sources: [
        { name: "Citizen TV Kenya", url: "https://www.youtube.com/watch?v=DN2iubB1QcQ" },
        { name: "SJAK — sponsorship announcement", url: "https://www.sjak.co.ke/2026/10/28/mercedes-bmercedes-benz-by-cfao-mobility-kenya-sponsors-pink-polo-tournament/" }
      ]
    },
    {
      region: "africa", regionLabel: "Nigeria", kind: "Correction", kindClass: "hot",
      date: "25 Oct 2026",
      title: "Correction: El-Amin's 2026 Georgian Cup was a 10-10 draw and a 17th title, not a 12-4 win and a 16th",
      body:
        "Historical correction retained: the 12-4 Georgian Cup win and 16th title previously reported here belonged to 2025. The 25 October 2026 final was reported as El-Amin 10-10 Malcomais (also rendered Malcomines), with El-Amin awarded a 17th title. The earlier Guardian and Sporting Tribune accounts cite the teams' previous meeting; Guardian's 4 November follow-up instead describes an award on a toss and also calls the match the Argentine Ambassador's Cup. The conflicting tournament numbering and method of award remain unresolved; the historical ledger preserves that uncertainty. Separately, the 9–16 November Abuja Zone E qualifying window has elapsed: Pakistan qualified for Uruguay after beating Nigeria 9-5, confirmed by Radio Pakistan on 16 November and The Nation on 17 November. It is no longer an upcoming Nigerian fixture.",
      sources: [
        { name: "Radio Pakistan — Abuja qualification result", url: "https://www.radio.gov.pk/16-11-2026/pakistan-qualify-for-13th-polo-world-cup" },
        { name: "The Nation — Pakistan unbeaten in Abuja", url: "https://www.nation.com.pk/17-Nov-2026/pakistan-qualify-13th-polo-world-cup-beating-nigeria" },
        { name: "Guardian Nigeria — El-Amin wins 17th Georgian Cup, 106th edition, 10-10 draw", url: "https://guardian.ng/news/kaduna-international-polo-el-amin-wins-georgian-cup/" },
        { name: "Sporting Tribune — El-Amin win Georgian Cup on a draw", url: "https://sportingtribune.com/kaduna-international-polo-defending-champions-el-amin-win-georgian-cup/" },
        { name: "Blueprint — El-Amin win record 17th title, clarifies 2025 vs. 2026 finals", url: "https://blueprint.ng/polo-kadunas-el-amin-win-record-17th-title-in-firstbank-sponsored-georgian-cup/" },
        { name: "Guardian Nigeria — 4 Nov follow-up: \"107th anniversary\", decided on a toss, other cup winners", url: "https://guardian.ng/sport/kaduna-international-polo-tournament-el-amin-earns-17th-georgian-cup-title-takes-argentine-ambassadors-cup/" },
        { name: "Punch — FIP Zone E Playoffs", url: "https://punchng.com/nigeria-to-host-zone-e-playoffs-of-the-xiii-fip-world-polo-championship-in-abuja/" },
        { name: "Sports247 — Abuja preparations", url: "https://www.sports247.ng/nigeria-targets-sports-tourism-boost-as-abuja-prepares-for-world-polo-championship-qualifiers/" }
      ]
    },

    {
      region: "africa", regionLabel: "Kenya / Nigeria", kind: "Result", kindClass: "result",
      date: "8 Nov 2026",
      title: "Lagos retain the Simon Kuseyo Memorial Cup on penalties",
      body:
        "Lagos Polo Club and Nairobi Polo Club finished 3-3 before Lagos won the penalty count 3-0 to retain the memorial trophy in Nairobi. Citizen Digital's 9 November report identifies Lagos captain Sayyu Dantata and records both the drawn match and separate shoot-out. The elapsed 7–8 November fixture has been removed from the upcoming calendar; 3-0 is not presented as the match score.",
      sources: [{ name: "Citizen Digital — match and penalty result", url: "https://citizen.digital/article/lagos-polo-club-edge-nairobi-polo-to-win-simon-kuseyo-cup-n393602" }]
    },
    {
      region: "africa", regionLabel: "Nigeria", kind: "Result", kindClass: "result",
      date: "13 Dec 2026",
      title: "Rubicon take Abuja President's Cup after 8-8 draw with STL",
      body:
        "Rubicon drew 8-8 with STL on 13 December and won the President's Cup on round-robin points, according to Guardian Nigeria and Daily Trust. The other finals were Team Shaibu 6-2 Team Oloyede, Musaco I 5.5-5 Brickmore, AMS 1-0 MIRA and Asokoro 1-0 Wuse. Reports conflict on Rubicon's earlier 12-8 opponent: Guardian and Daily Trust name Mangal Cement, while Blueprint and Okay News name Max Air; the earlier ledger entry remains attributed to the latter reports, not silently merged. Guards' earlier memorial cup was awarded by coin toss after a 5-5 draw.",
      sources: [
        { name: "Guardian Nigeria — 13 December finals", url: "https://guardian.ng/sport/2026-abuja-int-polo-tournament-rubicon-edge-stl-to-win-presidents-cup/" },
        { name: "Daily Trust — President's Cup and other finals", url: "https://dailytrust.com/rubicon-edge-stl-to-win-2026-abuja-carnival-polo-presidents-cup/" },
        { name: "Blueprint — 11 December memorial cup, FCT matches and President's Cup report", url: "https://blueprint.ng/guards-polo-club-wins-dawule-baba-memorial-cup-after-dramatic-coin-toss/" },
        { name: "Okay News / NAN — 12 December report; distinguishes cups and match-date gap", url: "https://www.okaynews.com/guards-polo-dawule-baba-memorial-cup-coin-toss-abuja-2026/" },
        { name: "Okay News / NAN — three second-leg matches; published 10 December", url: "https://www.okaynews.com/qayatawa-7e-group-abuja-polo-fct-ministers-cup/" },
        { name: "The Guardian — 10 December match report", url: "https://guardian.ng/sport/other/qayatawa-polo-team-win-on-fct-ministers-cup-debut/" },
        { name: "Daily Trust — 8 December first-leg finals report", url: "https://dailytrust.com/stl-edge-max-air-to-win-legislative-cup-as-abuja-polo-first-leg-ends/" },
        { name: "Okay News — 6 December date and finals", url: "https://www.okaynews.com/stl-max-air-legislative-shield-abuja-polo/" },
        { name: "Independent / NAN — opening results", url: "https://independent.ng/stl-edges-rubicon-8%c2%bd-6-as-max-air-darmana-others-feature-in-abuja-carnival-polo-matches/" }
      ]
    },
    /* ---- OCEANIA ---- */
    {
      region: "oceania", regionLabel: "Australia", kind: "Fixtures / result gap", kindClass: "",
      date: "Checked 21 Dec; last announcement 15 Dec 2026",
      title: "Victoria: Yaloak dates elapsed; Yarra Valley anniversary next",
      body:
        "Yaloak's advertised 19-20 December Christmas polo dates have passed; VPA's 15 December announcement still supplies no results. The elapsed event leaves the upcoming calendar. Yarra Valley's 75th anniversary tournament remains advertised for 9-10 January 2027 at Vallex Polo Field in Coldstream. Mingela's 12-13 December and Eynesbury's 5-6 December outcomes also remain unverified; draw notices are not results.",
      sources: [
        { name: "VPA — Yaloak Christmas Polo announcement", url: "https://www.vicpolo.com.au/News/Articles/15-Dec-2026/Yaloak-Christmas-Polo-19th-and-20th-December-2026" },
        { name: "VPA — Yarra Valley anniversary tournament", url: "https://www.vicpolo.com.au/News/Articles/15-Dec-2026/Yarra-Valley-75th-Anniversary-Tournament-9th-to-10th-January-2027" },
        { name: "VPA — 12 December Sunday draw notice, not results", url: "https://www.vicpolo.com.au/News/Articles/12-Dec-2026/MINGELA-Sunday-13th-December-Draw-2026" },
        { name: "VPA — 9 December Mingela draw notice", url: "https://www.vicpolo.com.au/News/Articles/9-Dec-2026/Mingela-Saturday-12th-December-Draw-2026" },
        { name: "VPA — Mingela dates and grades", url: "https://www.vicpolo.com.au/News/Articles/7-Dec-2026/Mingela-Polo-Tournament-12th-and-13th-December" },
        { name: "VPA — Eynesbury Sunday notice, not results", url: "https://www.vicpolo.com.au/News/Articles/5-Dec-2026/EPC-Sunday-Draw" },
        { name: "VPA — 3 December draw and Saturday start time", url: "https://www.vicpolo.com.au/News/Articles/3-Dec-2026/Draw-for-Saturday-5th-December" },
        { name: "VPA — Melbourne Polo Cup results, 9 November", url: "https://www.vicpolo.com.au/News/Articles/9-Nov-2026/Melbourne-Polo-Cup-Results" },
        { name: "VPA — 21 November cancellation", url: "https://www.vicpolo.com.au/News/Articles/21-Nov-2026/Eynesbury-Tournament-cancelled" },
        { name: "VPA — 5–6 December announcement", url: "https://www.vicpolo.com.au/News/Articles/1-Dec-2026/EPC-Tournament-5th-and-6th-December-2026" }
      ]
    },
    {
      region: "oceania", regionLabel: "New Zealand", kind: "Result", kindClass: "result",
      date: "15 Feb 2026",
      title: "Standing Rock take the New Zealand Open at Clevedon",
      body:
        "16-13 over The Brinks at Auckland Polo Club, Jimbo Fewster scoring 12 of his team's goals for MVP. The same team name won the Snow Polo World Cup at St. Moritz three weeks earlier with a different roster — a common arrangement in high-goal polo, where a patron's brand travels between circuits.",
      score: [
        { team: "Standing Rock", goals: "16", win: true },
        { team: "The Brinks",    goals: "13" }
      ],
      sources: [
        { name: "Polo Times", url: "http://www.polotimes.co.uk/index.php?pg=35&story=3623" },
        { name: "Franklin Times", url: "https://franklintimes.co.nz/polo-champions-revealed/" }
      ]
    },
    {
      region: "oceania", regionLabel: "Australia", kind: "Gap", kindClass: "",
      date: "Status checked 2 Dec 2026",
      title: "Australian Open and Ellerston outcomes remain unverified in this review",
      body:
        "The Australian Open's previously listed 20 September finals day and Ellerston's 29 March Kerry Packer Challenge Cup and 25 October Spring Trophy finals are elapsed fixtures, not proof of play or an outcome. This review did not independently verify their winners and scores. NSW Polo's prior Spring Trophy listing named Gardenvale and Wright Pastoral, but a fixture or stream link is not a result. An accessible LA POLO article offers an outcome; its page also displays an AI-generated notice, and no independent federation confirmation was established here, so that score is not promoted into the verified ledger. This is a coverage gap, not a claim that no result has been published anywhere.",
      sources: [
        { name: "Australian Polo Federation", url: "https://www.australianpolo.com.au/" },
        { name: "Ellerston TV", url: "https://tv.ellerston.com/" },
        { name: "NSW Polo — current news reviewed", url: "https://www.nswpolo.com.au/" },
        { name: "NSW Polo — Ellerston Spring Trophy final schedule", url: "https://www.nswpolo.com.au/News/Articles/24-Oct-2026/Ellerston-Spring-Trophy-and-Archibald-Cudmore-Trophy-Finals-Sunday-25-October" }
      ]
    },
    {
      region: "oceania", regionLabel: "Global", kind: "New event", kindClass: "hot",
      date: "13 Sept 2026",
      title: "FIP stages its first official Beach Polo World Cup — in Azerbaijan",
      body:
        "Elite Polo Club beat St. Moritz 6-4 at Sea Breeze on the Caspian, with Red Star of the UK third over Moscow Polo Club. Raúl Laplacette, who had already taken MVP on the ice at St. Moritz in January, was named best player on the sand.",
      score: [
        { team: "Elite Polo Club (Azerbaijan)", goals: "6", win: true },
        { team: "St. Moritz (Switzerland)",     goals: "4" }
      ],
      sources: [{ name: "Sea Breeze", url: "https://seabreeze.az/ru/news/v-sea-breeze-zaversilsa-pervyj-beach-polo-world-cup-v-azerbajdzane" }]
    }
  ],

  /* ---------------- RESULTS LEDGER ---------------- */
  results: [
    { date: "Reported 31 Dec 2026", event: "3rd DGAR Men's Polo Championship (quarterfinal; match dateline inconsistent)", region: "India · Imphal", winner: "Chingkheihunba PC-A", score: "8–7 (extra chukka)", runnerUp: "Luwangpokpa PC-A",
      sources: [{ name: "E-Pao (from The Sangai Express) — 31 December archive", url: "https://e-pao.net/GP.asp?src=Sport2..311226.dec26" }] },
    { date: "Reported 31 Dec 2026", event: "3rd DGAR Men's Polo Championship (quarterfinal; match dateline inconsistent)", region: "India · Imphal", winner: "AR Polo Team-A", score: "13–3", runnerUp: "Paradise PC",
      sources: [{ name: "E-Pao (from The Sangai Express) — 31 December archive", url: "https://e-pao.net/GP.asp?src=Sport2..311226.dec26" }] },
    { date: "30 Dec 2026", event: "Maharaja of Jodhpur Golden Jubilee Cup (final)", region: "India · Jodhpur", winner: "Vimal Arion Achievers", score: "7–5.5", runnerUp: "V Polo",
      sources: [{ name: "Jodhpur Polo — official cup results", url: "https://www.jodhpurpolo.com/tournament" }, { name: "Patrika — final report", url: "https://www.patrika.com/jodhpur-news/jodhpur-vimal-aryan-achievers-win-golden-jubilee-21379478" }] },
    { date: "30 Dec 2026", event: "Allama Iqbal Polo Cup (non-final; score disputed)", region: "Pakistan · Lahore", winner: "FG/Din", score: "11–5.5 (Dawn); 11–5 (Nation)", runnerUp: "Marinella’s CN",
      sources: [{ name: "Dawn — half-goal total", url: "https://epaper.dawn.com/DetailImage.php?StoryImage=31_12_2026_019_002" }, { name: "The Nation — conflicting total", url: "https://www.nation.com.pk/31-Dec-2026/fg-din-diamond-paints-score-wins-allama-iqbal-polo-cup" }] },
    { date: "30 Dec 2026", event: "Allama Iqbal Polo Cup (non-final)", region: "Pakistan · Lahore", winner: "Diamond Paints/Sheikhoo Steel", score: "8–4", runnerUp: "Army",
      sources: [{ name: "Dawn — Wednesday matches", url: "https://epaper.dawn.com/DetailImage.php?StoryImage=31_12_2026_019_002" }, { name: "The Nation — Wednesday matches", url: "https://www.nation.com.pk/31-Dec-2026/fg-din-diamond-paints-score-wins-allama-iqbal-polo-cup" }] },
    { date: "30 Dec 2026", event: "Allama Iqbal Polo Cup (rain-disrupted fixture; penalty shootout, not field score)", region: "Pakistan · Lahore", winner: "Master Paints", score: "3–1 penalties", runnerUp: "Marinella’s CN",
      sources: [{ name: "Dawn — penalty shootouts", url: "https://epaper.dawn.com/DetailImage.php?StoryImage=31_12_2026_019_002" }, { name: "The Nation — penalty shootouts", url: "https://www.nation.com.pk/31-Dec-2026/fg-din-diamond-paints-score-wins-allama-iqbal-polo-cup" }] },
    { date: "30 Dec 2026", event: "Allama Iqbal Polo Cup (rain-disrupted fixture; penalty shootout, not field score)", region: "Pakistan · Lahore", winner: "Din/FG", score: "3–1 penalties", runnerUp: "FG/Din",
      sources: [{ name: "Dawn — penalty shootouts", url: "https://epaper.dawn.com/DetailImage.php?StoryImage=31_12_2026_019_002" }, { name: "The Nation — penalty shootouts", url: "https://www.nation.com.pk/31-Dec-2026/fg-din-diamond-paints-score-wins-allama-iqbal-polo-cup" }] },
    { date: "30 Dec 2026", event: "Allama Iqbal Polo Cup (rain-disrupted fixture; penalty shootout, not field score)", region: "Pakistan · Lahore", winner: "Diamond Paints", score: "3–1 penalties", runnerUp: "Diamond Paints/Sheikhoo Steel",
      sources: [{ name: "Dawn — penalty shootouts", url: "https://epaper.dawn.com/DetailImage.php?StoryImage=31_12_2026_019_002" }, { name: "The Nation — penalty shootouts", url: "https://www.nation.com.pk/31-Dec-2026/fg-din-diamond-paints-score-wins-allama-iqbal-polo-cup" }] },
    { date: "29 Dec 2026", event: "3rd DGAR Men's Polo Championship (quarterfinal)", region: "India · Imphal", winner: "X-Polo Club", score: "8–6", runnerUp: "MPSC-A",
      sources: [{ name: "E-Pao (from The Sangai Express) — men’s quarterfinal report", url: "https://e-pao.net/GP.asp?src=Sport2..301226.dec26" }] },
    { date: "29 Dec 2026", event: "3rd DGAR Men's Polo Championship (quarterfinal)", region: "India · Imphal", winner: "MPSC-B", score: "13–2", runnerUp: "Luwangpokpa Den Alliance-B",
      sources: [{ name: "E-Pao (from The Sangai Express) — men’s quarterfinal report", url: "https://e-pao.net/GP.asp?src=Sport2..301226.dec26" }] },
    { date: "29 Dec 2026", event: "Abu Seir Cup (exhibition)", region: "India · Jodhpur", winner: "Vimal Arion Achievers", score: "5–4.5", runnerUp: "Carysil Polo",
      sources: [{ name: "Jodhpur Polo — official cup results", url: "https://www.jodhpurpolo.com/tournament" }] },
    { date: "29 Dec 2026", event: "Jodhpur International Ladies Polo Cup", region: "India · Jodhpur", winner: "Mandore Knights", score: "8–5", runnerUp: "Mehran Warriors",
      sources: [{ name: "Jodhpur Polo — official cup results", url: "https://www.jodhpurpolo.com/tournament" }] },
    { date: "29 Dec 2026", event: "Allama Iqbal Polo Cup (non-final; score disputed; The News names winners Marinela’s Kitchen)", region: "Pakistan · Lahore", winner: "Marinella’s CN", score: "5–3 (Nation); 5.5–3 (The News)", runnerUp: "Diamond Paints/Sheikhoo Steel",
      sources: [{ name: "The Nation — whole-goal total", url: "https://www.nation.com.pk/30-Dec-2026/marinella-s-cn-stun-dp-allama-iqbal-polo-cup-resumes" }, { name: "The News — conflicting half-goal total and team name", url: "https://www.thenews.pk/print/1457286-three-matches-decided-as-allama-iqbal-polo-resumes" }, { name: "Peak Point — earlier reported total", url: "https://www.peakpoint.pk/en/marinellas-cn-upset-diamond-paints-sheikhoo-steel-as-polo-cup-action-restarts/" }, { name: "UrduPoint — earlier report", url: "https://www.urdupoint.com/daily/livenews/2026-12-29/news-5063269.html" }] },
    { date: "29 Dec 2026", event: "Allama Iqbal Polo Cup (non-final)", region: "Pakistan · Lahore", winner: "Master Paints", score: "7–6", runnerUp: "Diamond Paints",
      sources: [{ name: "Peak Point — match report", url: "https://www.peakpoint.pk/en/marinellas-cn-upset-diamond-paints-sheikhoo-steel-as-polo-cup-action-restarts/" }, { name: "UrduPoint — match report", url: "https://www.urdupoint.com/daily/livenews/2026-12-29/news-5063269.html" }] },
    { date: "29 Dec 2026", event: "Allama Iqbal Polo Cup (non-final; score disputed)", region: "Pakistan · Lahore", winner: "Din/FG", score: "10–3 (Nation); 10.5–3 (The News)", runnerUp: "Army",
      sources: [{ name: "The Nation — whole-goal total", url: "https://www.nation.com.pk/30-Dec-2026/marinella-s-cn-stun-dp-allama-iqbal-polo-cup-resumes" }, { name: "The News — conflicting half-goal total", url: "https://www.thenews.pk/print/1457286-three-matches-decided-as-allama-iqbal-polo-resumes" }, { name: "Peak Point — earlier reported total", url: "https://www.peakpoint.pk/en/marinellas-cn-upset-diamond-paints-sheikhoo-steel-as-polo-cup-action-restarts/" }, { name: "UrduPoint — earlier report", url: "https://www.urdupoint.com/daily/livenews/2026-12-29/news-5063269.html" }] },
    { date: "Reported 28 Dec 2026", event: "PLYRS Christmas Cup (title; score and opponent unreported)", region: "USA · Palm Beach", winner: "Fennec Polo", score: "—", runnerUp: "—",
      sources: [{ name: "PoloHUB — names Christmas Cup champion", url: "https://polohub.net/en/news/plyrs-palm-beach-rings-in-2027-with-the-new-year-cup" }] },
    { date: "28 Dec 2026", event: "Indian Navy Admiral's Polo Cup (exhibition)", region: "India · Jodhpur", winner: "Jodhpur", score: "6–4", runnerUp: "Navy Central Academy",
      sources: [{ name: "Jodhpur Polo — official cup results", url: "https://www.jodhpurpolo.com/tournament" }] },
    { date: "27 Dec 2026", event: "74th Uruguayan Open (round robin)", region: "Uruguay · Punta del Este", winner: "RN Los Tapiales Indarte", score: "13–12", runnerUp: "Amadeus",
      sources: [{ name: "PoloHUB — 27 December results", url: "https://polohub.net/en/news/rn-los-tapiales-indarte-y-cria-opati-arrancaron-ganando-en-el-74" }] },
    { date: "27 Dec 2026", event: "74th Uruguayan Open (round robin)", region: "Uruguay · Punta del Este", winner: "Cría Opatí", score: "13–9", runnerUp: "JM Investments",
      sources: [{ name: "PoloHUB — 27 December results", url: "https://polohub.net/en/news/rn-los-tapiales-indarte-y-cria-opati-arrancaron-ganando-en-el-74" }] },
    { date: "27 Dec 2026", event: "NPC Opening Classic", region: "USA · Wellington", winner: "ConcordEquityGroup.com", score: "13–12", runnerUp: "AJT/Santa Clara",
      sources: [{ name: "USPA — scoreboard", url: "https://www.uspolo.org/tournaments/scoreboard" }] },
    { date: "27 Dec 2026", event: "3rd DGAR Women's Polo Championship (league)", region: "India · Imphal", winner: "AR Polo Team", score: "7–3", runnerUp: "Uripok Youth PC",
      sources: [{ name: "E-Pao (from The Sangai Express) — league finale", url: "https://e-pao.net/ge.asp?heading=Sport3&src=281226" }] },
    { date: "27 Dec 2026", event: "3rd DGAR Women's Polo Championship (league)", region: "India · Imphal", winner: "Ibudhou Pakhangba PC", score: "7–1", runnerUp: "MPSC Polo Team",
      sources: [{ name: "E-Pao (from The Sangai Express) — league finale", url: "https://e-pao.net/ge.asp?heading=Sport3&src=281226" }] },
    { date: "26 Dec 2026", event: "Rajputana & Central India Cup (final)", region: "India · Jodhpur", winner: "Bhutani Infra Achievers", score: "8–5", runnerUp: "Carysil Polo",
      sources: [{ name: "Jodhpur Polo — official cup results", url: "https://www.jodhpurpolo.com/tournament" }] },
    { date: "25 Dec 2026", event: "Bhanwar Baijilal Vaara Rajye Polo Cup (exhibition)", region: "India · Jodhpur", winner: "Christmas Cavaliers", score: "9–7", runnerUp: "Santa’s Steeds",
      sources: [{ name: "Jodhpur Polo — official cup results", url: "https://www.jodhpurpolo.com/tournament" }] },
    { date: "25 Dec 2026", event: "Cavalier Developers Polo Cup (main-final qualifier)", region: "Pakistan · Lahore", winner: "Aeon & Trisl", score: "3.5–3", runnerUp: "Pebble Breaker",
      sources: [{ name: "24NewsHD — Friday qualifiers", url: "https://www.24newshd.tv/25-Dec-2026/aeon-trisl-super-asia-shine-cavalier-polo-cup-semifinals" }] },
    { date: "25 Dec 2026", event: "Cavalier Developers Polo Cup (main-final qualifier)", region: "Pakistan · Lahore", winner: "Aeon & Trisl", score: "3.5–3", runnerUp: "AOS/Rijas/Guard Group",
      sources: [{ name: "24NewsHD — Friday qualifiers", url: "https://www.24newshd.tv/25-Dec-2026/aeon-trisl-super-asia-shine-cavalier-polo-cup-semifinals" }] },
    { date: "25 Dec 2026", event: "Cavalier Developers Polo Cup (main-final qualifier)", region: "Pakistan · Lahore", winner: "AOS/Rijas/Guard Group", score: "3–2", runnerUp: "Pebble Breaker",
      sources: [{ name: "24NewsHD — Friday qualifiers", url: "https://www.24newshd.tv/25-Dec-2026/aeon-trisl-super-asia-shine-cavalier-polo-cup-semifinals" }] },
    { date: "25 Dec 2026", event: "Cavalier Developers Polo Cup (subsidiary-final qualifier)", region: "Pakistan · Lahore", winner: "Super Asia", score: "6–1", runnerUp: "Guard Group",
      sources: [{ name: "24NewsHD — Friday qualifiers", url: "https://www.24newshd.tv/25-Dec-2026/aeon-trisl-super-asia-shine-cavalier-polo-cup-semifinals" }] },
    { date: "25 Dec 2026", event: "Cavalier Developers Polo Cup (subsidiary-final qualifier)", region: "Pakistan · Lahore", winner: "Super Asia", score: "5–2", runnerUp: "Platinum Homes",
      sources: [{ name: "24NewsHD — Friday qualifiers", url: "https://www.24newshd.tv/25-Dec-2026/aeon-trisl-super-asia-shine-cavalier-polo-cup-semifinals" }] },
    { date: "24 Dec 2026", event: "Allama Iqbal Polo Cup", region: "Pakistan · Lahore", winner: "Master Paints", score: "10–4.5", runnerUp: "Army",
      sources: [{ name: "Pakistan Today — Thursday triple-header", url: "https://www.pakistantoday.com.pk/2026/12/25/master-paints-diamondsheikhoo-and-fgdin-strike-winning-blows-in-allama-iqbal-polo-cup" }] },
    { date: "24 Dec 2026", event: "Allama Iqbal Polo Cup", region: "Pakistan · Lahore", winner: "Diamond/Sheikhoo", score: "7–6", runnerUp: "Din/FG",
      sources: [{ name: "Pakistan Today — Thursday triple-header", url: "https://www.pakistantoday.com.pk/2026/12/25/master-paints-diamondsheikhoo-and-fgdin-strike-winning-blows-in-allama-iqbal-polo-cup" }] },
    { date: "24 Dec 2026", event: "Allama Iqbal Polo Cup", region: "Pakistan · Lahore", winner: "FG/Din", score: "6–4", runnerUp: "Diamond Paints",
      sources: [{ name: "Pakistan Today — Thursday triple-header", url: "https://www.pakistantoday.com.pk/2026/12/25/master-paints-diamondsheikhoo-and-fgdin-strike-winning-blows-in-allama-iqbal-polo-cup" }] },
    { date: "24 Dec 2026", event: "Cavalier Developers Polo Cup (subsidiary-final qualifier)", region: "Pakistan · Lahore", winner: "Zacky Farms Reapers", score: "4.5–4", runnerUp: "The Nurpur Bandobast",
      sources: [{ name: "Pakistan Today — Thursday qualifiers", url: "https://www.pakistantoday.com.pk/2026/12/25/lotto-carpets-singapore-sweep-into-subsidiary-final-of-cavalier-developers-polo-cup" }] },
    { date: "24 Dec 2026", event: "Cavalier Developers Polo Cup (subsidiary-final qualifier)", region: "Pakistan · Lahore", winner: "Lotto Carpets Singapore", score: "4–2.5", runnerUp: "Zacky Farms Reapers",
      sources: [{ name: "Pakistan Today — Thursday qualifiers", url: "https://www.pakistantoday.com.pk/2026/12/25/lotto-carpets-singapore-sweep-into-subsidiary-final-of-cavalier-developers-polo-cup" }] },
    { date: "24 Dec 2026", event: "Cavalier Developers Polo Cup (subsidiary-final qualifier)", region: "Pakistan · Lahore", winner: "Lotto Carpets Singapore", score: "3–1.5", runnerUp: "The Nurpur Bandobast",
      sources: [{ name: "Pakistan Today — Thursday qualifiers", url: "https://www.pakistantoday.com.pk/2026/12/25/lotto-carpets-singapore-sweep-into-subsidiary-final-of-cavalier-developers-polo-cup" }] },
    { date: "24 Dec 2026", event: "Rajputana & Central India Cup (semifinal / Hermes Cup exhibition; score disputed)", region: "India · Jodhpur", winner: "Bhutani Infra Achievers", score: "8–3.5 (club); 8–4.5 (Patrika)", runnerUp: "Jodhpur",
      sources: [{ name: "Jodhpur Polo — conflicting Hermes total", url: "https://www.jodhpurpolo.com/tournament" }, { name: "Patrika — first semifinal", url: "https://www.patrika.com/jodhpur-news/jodhpur-bhutan-team-big-win-five-goals-prt-21305343" }] },
    { date: "24 Dec 2026", event: "3rd DGAR Men's Polo Championship (quarterfinal qualifier)", region: "India · Imphal", winner: "X-Polo Club", score: "9–3", runnerUp: "UPC-A",
      sources: [{ name: "The Sangai Express — match report", url: "https://www.thesangaiexpress.com/Encyc/2026/12/25/by-our-staff-reporter-imphal-dec-24-x-polo-club-outclassed-upc-a-9-3-today-to-advance-to-the-quarterfinals-of-.html" }] },
    { date: "24 Dec 2026", event: "3rd DGAR Women's Polo Championship (non-final)", region: "India · Imphal", winner: "AR Polo Team", score: "20–1", runnerUp: "Thangmeiband Youth PC",
      sources: [{ name: "The Sangai Express — match report", url: "https://www.thesangaiexpress.com/Encyc/2026/12/25/by-our-staff-reporter-imphal-dec-24-x-polo-club-outclassed-upc-a-9-3-today-to-advance-to-the-quarterfinals-of-.html" }] },
    { date: "23 Dec 2026", event: "Rajputana & Central India Cup programme (Army Commander’s Cup exhibition)", region: "India · Jodhpur", winner: "V Polo", score: "9.5–5", runnerUp: "Jaipur",
      sources: [{ name: "First India News — exhibition result", url: "https://firstindianews.com/breaking-news/jodhpur-27vem-jodhapura-polo-sijana-2026-ke-tahata-aja-khela-gaya-armi-kamandarsa-kapa-ka-pradarsana-maica-1798035115" }, { name: "ETV Bharat — tournament programme", url: "https://www.etvbharat.com/hi/state/jodhpur-polo-2026-victory-for-jaipur-against-jodhpur-carisil-polo-beats-navy-central-academy-rjs26122206735" }] },
    { date: "Reported 23 Dec 2026", event: "Cavalier Developers Polo Cup (opening day)", region: "Pakistan · Lahore", winner: "Total Nutrition", score: "4–2", runnerUp: "The Nurpur Bandobast",
      sources: [{ name: "The Nation — opening results", url: "https://www.nation.com.pk/23-Dec-2026/total-nutrition-technimen-agha-excel-cavalier-polo-cup" }] },
    { date: "Reported 23 Dec 2026", event: "Cavalier Developers Polo Cup (opening day)", region: "Pakistan · Lahore", winner: "Technimen Agha", score: "6–5", runnerUp: "Lotto Carpets Singapore",
      sources: [{ name: "The Nation — opening results", url: "https://www.nation.com.pk/23-Dec-2026/total-nutrition-technimen-agha-excel-cavalier-polo-cup" }] },
    { date: "Reported 23 Dec 2026", event: "Cavalier Developers Polo Cup (opening day)", region: "Pakistan · Lahore", winner: "Technimen Agha", score: "5–3", runnerUp: "Zacky Farms Reapers",
      sources: [{ name: "The Nation — opening results", url: "https://www.nation.com.pk/23-Dec-2026/total-nutrition-technimen-agha-excel-cavalier-polo-cup" }] },
    { date: "Reported 23 Dec 2026", event: "Cavalier Developers Polo Cup (opening day; score unreported)", region: "Pakistan · Lahore", winner: "Lotto Carpets Singapore", score: "—", runnerUp: "Zacky Farms Reapers",
      sources: [{ name: "The Nation — opening results and three-team group", url: "https://www.nation.com.pk/23-Dec-2026/total-nutrition-technimen-agha-excel-cavalier-polo-cup" }] },
    { date: "22 Dec 2026", event: "Allama Iqbal Polo Cup (opening day)", region: "Pakistan · Lahore", winner: "Master Paints", score: "6–5", runnerUp: "Din/FG",
      sources: [{ name: "The Nation — opening-day results", url: "https://www.nation.com.pk/23-Dec-2026/mp-fg-din-dp-shine-alama-iqbal-polo-cup" }] },
    { date: "22 Dec 2026", event: "Allama Iqbal Polo Cup (opening day)", region: "Pakistan · Lahore", winner: "FG/Din", score: "7–2", runnerUp: "Army",
      sources: [{ name: "The Nation — opening-day results", url: "https://www.nation.com.pk/23-Dec-2026/mp-fg-din-dp-shine-alama-iqbal-polo-cup" }] },
    { date: "22 Dec 2026", event: "Allama Iqbal Polo Cup (opening day)", region: "Pakistan · Lahore", winner: "Diamond Paints", score: "7–3", runnerUp: "Marinella’s CN",
      sources: [{ name: "The Nation — opening-day results", url: "https://www.nation.com.pk/23-Dec-2026/mp-fg-din-dp-shine-alama-iqbal-polo-cup" }] },
    { date: "22 Dec 2026", event: "Rajputana & Central India Cup (pool match)", region: "India · Jodhpur", winner: "Caracil Polo", score: "7–6.5", runnerUp: "Navy Central Academy",
      sources: [{ name: "ETV Bharat — Tuesday results", url: "https://www.etvbharat.com/hi/state/jodhpur-polo-2026-victory-for-jaipur-against-jodhpur-carisil-polo-beats-navy-central-academy-rjs26122206735" }] },
    { date: "22 Dec 2026", event: "Rajputana & Central India Cup (pool match)", region: "India · Jodhpur", winner: "Jaipur", score: "6–4", runnerUp: "Jodhpur",
      sources: [{ name: "ETV Bharat — Tuesday results", url: "https://www.etvbharat.com/hi/state/jodhpur-polo-2026-victory-for-jaipur-against-jodhpur-carisil-polo-beats-navy-central-academy-rjs26122206735" }] },
    { date: "22 Dec 2026", event: "3rd DGAR Men's Polo Championship (quarterfinal qualifier)", region: "India · Imphal", winner: "Luwangpokpa Den Alliance-B", score: "6–3", runnerUp: "Ibudhou Marjing PC",
      sources: [{ name: "The Sangai Express — 22 December matches", url: "https://www.thesangaiexpress.com/Encyc/2026/12/23/by-our-staff-reporter-imphal-dec-22-uripok-youth-pc-prevailed-10-0-over-mpsc-to-extend-their-winning-run-to-tw.html" }] },
    { date: "22 Dec 2026", event: "3rd DGAR Women's Polo Championship (non-final)", region: "India · Imphal", winner: "Uripok Youth PC", score: "10–0", runnerUp: "MPSC Polo Team",
      sources: [{ name: "The Sangai Express — 22 December matches", url: "https://www.thesangaiexpress.com/Encyc/2026/12/23/by-our-staff-reporter-imphal-dec-22-uripok-youth-pc-prevailed-10-0-over-mpsc-to-extend-their-winning-run-to-tw.html" }] },
    { date: "20 Dec 2026", event: "3rd DGAR Men's Polo Championship (quarterfinal qualifier)", region: "India · Imphal", winner: "MPSC-A", score: "6–5", runnerUp: "ESC PC",
      sources: [{ name: "The Sangai Express — 20 December matches", url: "https://www.thesangaiexpress.com/Encyc/2026/12/20/by-our-staff-reporter-imphal-dec-20-viking-salam-struck-a-dramatic-golden-goal-in-the-fifth-chukker-to-hand-mp.html" }] },
    { date: "20 Dec 2026", event: "3rd DGAR Women's Polo Championship (non-final)", region: "India · Imphal", winner: "AR Polo Team", score: "11–2", runnerUp: "MPSC Polo Team",
      sources: [{ name: "The Sangai Express — 20 December matches", url: "https://www.thesangaiexpress.com/Encyc/2026/12/20/by-our-staff-reporter-imphal-dec-20-viking-salam-struck-a-dramatic-golden-goal-in-the-fifth-chukker-to-hand-mp.html" }] },
    { date: "20 Dec 2026", event: "Rajputana & Central India Cup (opening match)", region: "India · Jodhpur", winner: "Bhutani Infra Achievers", score: "6–4.5", runnerUp: "Navy Central Academy",
      sources: [{ name: "Patrika — opening result", url: "https://www.patrika.com/jodhpur-news/jodhpur-bhutani-infra-achievers-defeat-navy-academy-prt-21265474" }] },
    { date: "20 Dec 2026", event: "Chilean Open (main final)", region: "Chile · San Cristóbal", winner: "La Baguala Ranchillo", score: "13–12", runnerUp: "Pedernales",
      sources: [{ name: "PoloHUB — main final score", url: "https://polohub.net/es/noticias/la-baguala-ranchillo-se-consagro-campeon-del-abierto-de-polo-de-chile" }, { name: "PoloHUB — final date and pairing", url: "https://polohub.net/es/noticias/todo-listo-para-la-gran-definicion-del-abierto-de-chile-2026" }] },
    { date: "19 Dec 2026", event: "Maharaja of Jodhpur Cup (final)", region: "India · Jodhpur", winner: "V Polo", score: "8–6", runnerUp: "Jodhpur",
      sources: [{ name: "First India News — 19 December final", url: "https://firstindianews.com/breaking-news/jodhpur-27vem-jodhapura-polo-sijana-mem-ecaeca-maharaja-opha-jodhapura-kapa-ka-phainala-1797691452" }, { name: "Kotputli News — final score corroboration", url: "https://www.kotputlinews.in/news/indian-air-force-displays-ultimate-aerial-might-at-jodhpur-polo-season-2026" }] },
    { date: "19 Dec 2026", event: "Chilean Open (12-goal Serie A final)", region: "Chile · San Cristóbal", winner: "Standing Rock", score: "10–8", runnerUp: "Andes by APEX",
      sources: [{ name: "PoloHUB — 12-goal final score", url: "https://polohub.net/es/noticias/standing-rock-claims-the-12-goal-title-in-chile" }, { name: "PoloHUB — Serie A final date", url: "https://polohub.net/es/noticias/todo-listo-para-la-gran-definicion-del-abierto-de-chile-2026" }] },
    { date: "18 Dec 2026", event: "3rd DGAR Women's Polo Championship (non-final)", region: "India · Imphal", winner: "AR Polo Team", score: "5–1", runnerUp: "Ibudhou Pakhangba PC",
      sources: [{ name: "The Sangai Express — 18 December matches", url: "https://www.thesangaiexpress.com/Encyc/2026/12/19/by-our-staff-reporter-imphal-dec-18-ar-polo-team-launched-their-campaign-in-the-3rd-dgar-womens-polo-champions.html" }] },
    { date: "18 Dec 2026", event: "3rd DGAR Men's Polo Championship (last-16 qualifier)", region: "India · Imphal", winner: "MPSC-B", score: "5–3", runnerUp: "Thangmeiband Youth Polo Club-A",
      sources: [{ name: "The Sangai Express — 18 December matches", url: "https://www.thesangaiexpress.com/Encyc/2026/12/19/by-our-staff-reporter-imphal-dec-18-ar-polo-team-launched-their-campaign-in-the-3rd-dgar-womens-polo-champions.html" }] },
    { date: "18 Dec 2026", event: "3rd DGAR Men's Polo Championship (last-16 qualifier)", region: "India · Imphal", winner: "AR Polo Team", score: "9–4", runnerUp: "Nongpok Apunba PC",
      sources: [{ name: "The Sangai Express — 18 December matches", url: "https://www.thesangaiexpress.com/Encyc/2026/12/19/by-our-staff-reporter-imphal-dec-18-ar-polo-team-launched-their-campaign-in-the-3rd-dgar-womens-polo-champions.html" }] },
    { date: "18 Dec 2026", event: "Aspen World Snow Polo (championship final; trophy naming disputed)", region: "USA · Aspen", winner: "Piaget", score: "14–11", runnerUp: "Benetti",
      sources: [{ name: "The Aspen Times — championship final", url: "https://www.aspentimes.com/news/photos-aspen-world-snow-polo-championship-moves-to-buttermilk/" }, { name: "PoloHUB — different trophy attribution", url: "https://polohub.net/es/noticias/benetti-claims-the-st-regis-cup-after-an-action-packed-showdown" }] },
    { date: "18 Dec 2026", event: "Aspen World Snow Polo (High Alpine Cup; score unreported)", region: "USA · Aspen", winner: "Aspen Valley Polo Club", score: "—", runnerUp: "St. Regis",
      sources: [{ name: "The Aspen Times — High Alpine Cup photo captions", url: "https://www.aspentimes.com/news/photos-aspen-world-snow-polo-championship-moves-to-buttermilk/" }] },
    { date: "17 Dec 2026", event: "Aspen World Snow Polo (opening match; score unreported)", region: "USA · Aspen", winner: "Benetti", score: "—", runnerUp: "St. Regis",
      sources: [{ name: "PoloHUB — opening match", url: "https://polohub.net/es/noticias/benetti-claims-the-st-regis-cup-after-an-action-packed-showdown" }] },
    { date: "Reported 17 Dec 2026; match date unspecified", event: "Chilean Open (subsidiary final)", region: "Chile · San Cristóbal", winner: "Los Castaños", score: "9–8", runnerUp: "Almahue por Banana Republic",
      sources: [{ name: "PoloHUB — subsidiary final score", url: "https://polohub.net/es/noticias/los-castanos-cerro-una-temporada-de-pelicula-con-la-copa-subsidiaria" }] },
    { date: "Reported 21 Dec 2026; event 16–19 Dec", event: "Cría Cache & CCC Polo Invitational (main title; score unreported)", region: "Argentina · Capitán Sarmiento", winner: "Finca La Rosina", score: "—", runnerUp: "La Hache",
      sources: [{ name: "Pololine — main title and runner-up, no score", url: "https://www.pololine.com/news/finca-la-rosina-ganador-del-cria-cache-ccc-polo-invitational/" }] },
    { date: "Reported 21 Dec 2026; event 16–19 Dec", event: "Cría Cache & CCC Invitational (Lusqtoff Cup; score unreported)", region: "Argentina · Capitán Sarmiento", winner: "La Campana–La Victoria", score: "—", runnerUp: "Haras Solís",
      sources: [{ name: "Pololine — Lusqtoff Cup title and runner-up, no score", url: "https://www.pololine.com/news/finca-la-rosina-ganador-del-cria-cache-ccc-polo-invitational/" }] },
    { date: "Reported 21 Dec 2026; event 16–19 Dec", event: "Cría Cache & CCC Invitational (Municipalidad Cup; score unreported)", region: "Argentina · Capitán Sarmiento", winner: "Cría Cache", score: "—", runnerUp: "CCC Polo",
      sources: [{ name: "Pololine — Municipalidad de Capitán Sarmiento Cup, no score", url: "https://www.pololine.com/news/finca-la-rosina-ganador-del-cria-cache-ccc-polo-invitational/" }] },
    { date: "Reported 21 Dec 2026; match date unspecified", event: "AHPC Festive League (final)", region: "UAE · Dubai", winner: "Khorshid", score: "5.5–5", runnerUp: "Al Habtoor",
      sources: [{ name: "Emarat Al Youm — final score, report date not match date", url: "https://www.emaratalyoum.com/sports/local/N7Z4PNJKJBLLDNEUVN5HIZ2VVQ/" }] },
    { date: "20 Dec 2026", event: "Samsung 15th Lahore Open (main final)", region: "Pakistan · Lahore", winner: "FG/Din", score: "12–2", runnerUp: "Diamond Paints/ASEAN",
      sources: [{ name: "Pakistan Today — Sunday's main final, reported 21 December", url: "https://www.pakistantoday.com.pk/2026/12/21/fgdin-thrash-diamond-paints-12-2-to-lift-lahore-open-polo-title" }, { name: "Minute Mirror — 20 December final report", url: "https://minutemirror.com.pk/fg-din-down-diamond-paints-asean-to-lift-samsung-15th-lahore-open-polo-trophy-677014/" }] },
    { date: "20 Dec 2026", event: "Samsung 15th Lahore Open (subsidiary final / third place)", region: "Pakistan · Lahore", winner: "SQ/FG Din", score: "6–3", runnerUp: "Diamond Paints/Sheikhoo Steel",
      sources: [{ name: "Pakistan Today — Sunday's subsidiary final", url: "https://www.pakistantoday.com.pk/2026/12/21/fgdin-thrash-diamond-paints-12-2-to-lift-lahore-open-polo-title" }] },
    { date: "19 Dec 2026", event: "Sultan bin Zayed Polo Cup (final)", region: "UAE · Ghantoot", winner: "Noon", score: "5.5–5", runnerUp: "Bin Drai",
      sources: [{ name: "Emirates 7 — previous evening's final, reported 20 December", url: "https://www.emirates7.com/article/149281" }] },
    { date: "18 Dec 2026", event: "Samsung 15th Lahore Open (semifinal)", region: "Pakistan · Lahore", winner: "FG/Din", score: "6–4", runnerUp: "SQ/FG Din",
      sources: [{ name: "The Nation — Friday semifinals, reported 19 December", url: "https://www.nation.com.pk/19-Dec-2026/fg-din-dp-asean-reach-samsung-15th-lahore-open-polo-final" }] },
    { date: "18 Dec 2026", event: "Samsung 15th Lahore Open (semifinal)", region: "Pakistan · Lahore", winner: "Diamond Paints/ASEAN", score: "6–5", runnerUp: "Diamond Paints/Sheikhoo Steel",
      sources: [{ name: "The Nation — Friday semifinals, reported 19 December", url: "https://www.nation.com.pk/19-Dec-2026/fg-din-dp-asean-reach-samsung-15th-lahore-open-polo-final" }] },
    { date: "14 Dec 2026", event: "Copa Potrillos (Gold Cup final)", region: "Argentina · Pilar", winner: "Ellerstina", score: "7–6", runnerUp: "El Overo",
      sources: [{ name: "Pololine — Gold Cup final, reported 18 December", url: "https://www.pololine.com/news/ellerstina-won-the-copa-potrillos/" }] },
    { date: "14 Dec 2026", event: "Copa Potrillos (Silver Cup final)", region: "Argentina · Pilar", winner: "Doña Pacha King's Game", score: "2–1", runnerUp: "Cría Jas",
      sources: [{ name: "Pololine — Silver Cup final, reported 18 December", url: "https://www.pololine.com/news/ellerstina-won-the-copa-potrillos/" }] },
    { date: "Reported 13 Dec 2026", event: "U.S. Open Arena Polo Championship (final; score unverified)", region: "USA · Brookshire", winner: "Stahl", score: "—", runnerUp: "Bersa",
      sources: [{ name: "USPA Polo Network — championship celebration", url: "https://www.youtube.com/watch?v=sWQsXzFakdw" }, { name: "USPA Polo Network — Bersa in the final", url: "https://www.youtube.com/watch?v=GdkbWpygerE" }] },
    { date: "Reported 6 Dec 2026; match date unspecified", event: "Ladies International Polo Tournament (final)", region: "Nigeria · Lagos", winner: "Accra Polo Club", score: "6–4", runnerUp: "Nairobi Polo Club",
      sources: [{ name: "Lagos Polo Club — 6 December bulletin, match date unspecified", url: "https://lagospolong.com/blog/accra-polo-club-wins-the-ladies-international-polo-tournament" }] },
    { date: "Reported 18 Dec 2026", event: "Maharaja of Jodhpur Cup (semifinal)", region: "India · Jodhpur", winner: "Jodhpur", score: "9.5–8", runnerUp: "Caracil-Chandna",
      sources: [{ name: "First India News — semifinal results", url: "https://firstindianews.com/breaking-news/jodhpur-polo-sijana-2026-mem-maharaja-opha-jodhapura-kapa-ke-phainala-ki-timem-taya-1797609377" }] },
    { date: "Reported 18 Dec 2026", event: "Maharaja of Jodhpur Cup (semifinal)", region: "India · Jodhpur", winner: "V Polo", score: "9.5–5", runnerUp: "RPC-Cavalry",
      sources: [{ name: "First India News — semifinal results", url: "https://firstindianews.com/breaking-news/jodhpur-polo-sijana-2026-mem-maharaja-opha-jodhapura-kapa-ke-phainala-ki-timem-taya-1797609377" }] },
    { date: "Reported 18 Dec 2026", event: "AHPC Festive League (semifinal)", region: "UAE · Dubai", winner: "Khorshid", score: "7–4.5", runnerUp: "Bhansali",
      sources: [{ name: "Emarat Al Youm — semifinal result", url: "https://www.emaratalyoum.com/sports/local/T4NQKRNI4NCQZFHE43PSCEJ5JM/" }] },
    { date: "17 Dec 2026", event: "Maj. Th. Sardar Singh Jasol Memorial Cup (exhibition)", region: "India · Jodhpur", winner: "Vimal Arion Achievers", score: "11–5", runnerUp: "Carysil/Chandna",
      sources: [{ name: "Jodhpur Polo — official cup results", url: "https://www.jodhpurpolo.com/tournament" }] },
    { date: "16 Dec 2026", event: "Samsung 15th Lahore Open (league stage)", region: "Pakistan · Lahore", winner: "Diamond Paints/Sheikhoo Steel", score: "6–4", runnerUp: "Army",
      sources: [{ name: "Dawn — Wednesday league results", url: "https://www.dawn.com/news/2051767" }, { name: "Pakistan Today — league finish", url: "https://www.pakistantoday.com.pk/2026/12/17/four-teams-seal-semi-final-berths-as-lahore-open-polo-league-stage-concludes" }] },
    { date: "16 Dec 2026", event: "Samsung 15th Lahore Open (league stage)", region: "Pakistan · Lahore", winner: "Master Paints/Biocos", score: "6–3", runnerUp: "Breeo Polo",
      sources: [{ name: "Dawn — Wednesday league results", url: "https://www.dawn.com/news/2051767" }, { name: "Pakistan Today — league finish", url: "https://www.pakistantoday.com.pk/2026/12/17/four-teams-seal-semi-final-berths-as-lahore-open-polo-league-stage-concludes" }] },
    { date: "Reported 16 Dec 2026", event: "AHPC Festive League (opening round)", region: "UAE · Dubai", winner: "Khorshid (KH)", score: "5.5–5", runnerUp: "Legacy",
      sources: [{ name: "Emarat Al Youm — opening results", url: "https://www.emaratalyoum.com/sports/local/HAUMS7MPPNFXVEXAAKB3R4MAAQ/" }] },
    { date: "Reported 16 Dec 2026", event: "AHPC Festive League (opening round)", region: "UAE · Dubai", winner: "Dubai Wolves", score: "9–3", runnerUp: "Mahra",
      sources: [{ name: "Emarat Al Youm — opening results", url: "https://www.emaratalyoum.com/sports/local/HAUMS7MPPNFXVEXAAKB3R4MAAQ/" }] },
    { date: "Reported 16 Dec 2026", event: "AHPC Festive League (opening round)", region: "UAE · Dubai", winner: "Al Habtoor", score: "6–4", runnerUp: "Tara",
      sources: [{ name: "Emarat Al Youm — opening results", url: "https://www.emaratalyoum.com/sports/local/HAUMS7MPPNFXVEXAAKB3R4MAAQ/" }] },
    { date: "14 Dec 2026", event: "Samsung 15th Lahore Open (league stage; opponent disputed)", region: "Pakistan · Lahore", winner: "Diamond Paints/ASEAN", score: "6–4", runnerUp: "Breeo Polo / Barry's Polo (reports differ)",
      sources: [{ name: "Dawn — Breeo Polo", url: "https://www.dawn.com/news/2051269" }, { name: "The News — Barry's Polo", url: "https://www.thenews.pk/print/1454294-narrow-victories-for-diamond-paints-asean-sheikhoo-steel-in-lahore-polo" }] },
    { date: "14 Dec 2026", event: "Samsung 15th Lahore Open (league stage)", region: "Pakistan · Lahore", winner: "Diamond Paints/Sheikhoo Steel", score: "7–6", runnerUp: "SQ/FG Din",
      sources: [{ name: "Dawn — Monday league results", url: "https://www.dawn.com/news/2051269" }] },
    { date: "13 Dec 2026", event: "Samsung 15th Lahore Open (league stage)", region: "Pakistan · Lahore", winner: "SQ/FG Din", score: "9–3", runnerUp: "Army",
      sources: [{ name: "The Nation — Sunday league results", url: "https://www.nation.com.pk/14-Dec-2026/sq-fg-din-dp-sheikhoo-fg-din-win-lahore-open-polo" }] },
    { date: "13 Dec 2026", event: "Samsung 15th Lahore Open (league stage)", region: "Pakistan · Lahore", winner: "Diamond Paints/Sheikhoo Steel", score: "8–6", runnerUp: "Master Paints/Newage Cables",
      sources: [{ name: "The Nation — Sunday league results", url: "https://www.nation.com.pk/14-Dec-2026/sq-fg-din-dp-sheikhoo-fg-din-win-lahore-open-polo" }] },
    { date: "13 Dec 2026", event: "Samsung 15th Lahore Open (league stage)", region: "Pakistan · Lahore", winner: "FG/Din", score: "12–6", runnerUp: "Master Paints/Biocos",
      sources: [{ name: "The Nation — Sunday league results", url: "https://www.nation.com.pk/14-Dec-2026/sq-fg-din-dp-sheikhoo-fg-din-win-lahore-open-polo" }] },
    { date: "13 Dec 2026", event: "Abuja Carnival (President's Cup; drawn match, title on points)", region: "Nigeria · Abuja", winner: "Rubicon (cup on points)", score: "8–8", runnerUp: "STL (match drawn)",
      sources: [{ name: "Guardian Nigeria — drawn final and title", url: "https://guardian.ng/sport/2026-abuja-int-polo-tournament-rubicon-edge-stl-to-win-presidents-cup/" }, { name: "Daily Trust — President's Cup standings", url: "https://dailytrust.com/rubicon-edge-stl-to-win-2026-abuja-carnival-polo-presidents-cup/" }] },
    { date: "13 Dec 2026", event: "Abuja Carnival (Chief of Army Staff Cup final)", region: "Nigeria · Abuja", winner: "Team Shaibu", score: "6–2", runnerUp: "Team Oloyede",
      sources: [{ name: "Daily Trust — Abuja closing finals", url: "https://dailytrust.com/rubicon-edge-stl-to-win-2026-abuja-carnival-polo-presidents-cup/" }] },
    { date: "13 Dec 2026", event: "Abuja Carnival (FCT Minister's Cup final)", region: "Nigeria · Abuja", winner: "Musaco I", score: "5.5–5", runnerUp: "Brickmore",
      sources: [{ name: "Daily Trust — Abuja closing finals", url: "https://dailytrust.com/rubicon-edge-stl-to-win-2026-abuja-carnival-polo-presidents-cup/" }] },
    { date: "13 Dec 2026", event: "Abuja Carnival (WIPA Cup final)", region: "Nigeria · Abuja", winner: "AMS", score: "1–0", runnerUp: "MIRA",
      sources: [{ name: "Daily Trust — Abuja closing finals", url: "https://dailytrust.com/rubicon-edge-stl-to-win-2026-abuja-carnival-polo-presidents-cup/" }] },
    { date: "13 Dec 2026", event: "Abuja Carnival (El-Amin Cup final)", region: "Nigeria · Abuja", winner: "Asokoro", score: "1–0", runnerUp: "Wuse",
      sources: [{ name: "Daily Trust — Abuja closing finals", url: "https://dailytrust.com/rubicon-edge-stl-to-win-2026-abuja-carnival-polo-presidents-cup/" }] },
    { date: "12 Dec 2026", event: "133rd Argentine Open (final; AAP score)", region: "Argentina · Palermo", winner: "La Natividad La Dolfina", score: "20–8", runnerUp: "La Zeta Kazak",
      sources: [{ name: "AAP — official result", url: "https://www.aapolo.com/noticias/detalle/9365" }, { name: "Pololine — 20-8 final report", url: "https://www.pololine.com/es/noticias/bicampeones-la-natividad-la-dolfina-volvio-a-conquistar-el-abierto-argentino/" }, { name: "Prensa Polo — conflicting 20-7 chukka account", url: "https://prensapolo.com/en/2026/12/12/la-natividad-la-dolfina-bicampeon-palermo/" }] },
    { date: "12 Dec 2026", event: "Cámara de Diputados Cup (final; AAP team name)", region: "Argentina · Palermo", winner: "Velay", score: "11–8", runnerUp: "La Dolfina",
      sources: [{ name: "AAP — official result and finalist name", url: "https://www.aapolo.com/noticias/detalle/9325" }, { name: "Prensa Polo — final score and conflicting finalist name", url: "https://prensapolo.com/en/2026/12/12/copa-camara-de-diputados-velay/" }] },
    { date: "11 Dec 2026", event: "X Argentine Women's Open (main final)", region: "Argentina · Palermo", winner: "La Dolfina Thai Polo", score: "17–8", runnerUp: "La Dolfina II",
      sources: [{ name: "Pololine — 11 December final report", url: "https://www.pololine.com/news/la-dolfina-thai-polo-retained-the-womens-argentine-open-and-set-a-record/" }, { name: "Prensa Polo — final recap", url: "https://prensapolo.com/2026/12/11/la-dolfina-thai-abierto-femenino/" }] },
    { date: "11 Dec 2026", event: "Abuja Carnival (Dawule Baba Memorial Cup; match drawn, trophy by coin toss)", region: "Nigeria · Abuja", winner: "Guards Polo Club (cup awarded by coin toss)", score: "5–5", runnerUp: "IHS Towers (match drawn)",
      sources: [{ name: "Blueprint — 11 December match and method of award", url: "https://blueprint.ng/guards-polo-club-wins-dawule-baba-memorial-cup-after-dramatic-coin-toss/" }, { name: "Okay News / NAN — 12 December report", url: "https://www.okaynews.com/guards-polo-dawule-baba-memorial-cup-coin-toss-abuja-2026/" }] },
    { date: "11 Dec 2026", event: "Abuja Carnival (FCT Minister's Cup, Match 46)", region: "Nigeria · Abuja", winner: "AA Primo", score: "5–4.5", runnerUp: "Termo Links",
      sources: [{ name: "Blueprint — Friday's FCT matches", url: "https://blueprint.ng/guards-polo-club-wins-dawule-baba-memorial-cup-after-dramatic-coin-toss/" }, { name: "Okay News / NAN — Friday's results", url: "https://www.okaynews.com/guards-polo-dawule-baba-memorial-cup-coin-toss-abuja-2026/" }] },
    { date: "11 Dec 2026", event: "Abuja Carnival (FCT Minister's Cup, Match 47)", region: "Nigeria · Abuja", winner: "Qayatawa", score: "6–4.5", runnerUp: "Susplan",
      sources: [{ name: "Blueprint — Friday's FCT matches", url: "https://blueprint.ng/guards-polo-club-wins-dawule-baba-memorial-cup-after-dramatic-coin-toss/" }, { name: "Okay News / NAN — Friday's results", url: "https://www.okaynews.com/guards-polo-dawule-baba-memorial-cup-coin-toss-abuja-2026/" }] },
    { date: "11 Dec 2026", event: "Abuja Carnival (FCT Minister's Cup, Match 48)", region: "Nigeria · Abuja", winner: "Musaco I", score: "8–3", runnerUp: "Pegasus Properties",
      sources: [{ name: "Blueprint — Friday's FCT matches", url: "https://blueprint.ng/guards-polo-club-wins-dawule-baba-memorial-cup-after-dramatic-coin-toss/" }, { name: "Okay News / NAN — Friday's results", url: "https://www.okaynews.com/guards-polo-dawule-baba-memorial-cup-coin-toss-abuja-2026/" }] },
    { date: "Reported 11 Dec 2026; match date unspecified", event: "Abuja Carnival (President's Cup, not a final)", region: "Nigeria · Abuja", winner: "Rubicon", score: "12–8", runnerUp: "Max Air",
      sources: [{ name: "Blueprint — comeback result; no match date stated", url: "https://blueprint.ng/guards-polo-club-wins-dawule-baba-memorial-cup-after-dramatic-coin-toss/" }, { name: "Okay News / NAN — separate President's Cup result", url: "https://www.okaynews.com/guards-polo-dawule-baba-memorial-cup-coin-toss-abuja-2026/" }] },
    { date: "10 Dec 2026", event: "X Argentine Women's Open (handicap subsidiary final)", region: "Argentina · Pilar", winner: "La Ensenada", score: "12–11", runnerUp: "Capilla del Señor La Herencia NBP",
      sources: [{ name: "AAP — 10 December subsidiary final; includes two-goal handicap start", url: "https://www.aapolo.com/noticias/detalle/9363" }] },
    { date: "Reported 4 Dec 2026; match date unspecified", event: "Calgary Cup (main title; score and opponent unreported)", region: "Argentina · General Rodríguez", winner: "La Familia Rincón Chico", score: "—", runnerUp: "Unreported",
      sources: [{ name: "Prensa Polo — title confirmed; no final score, opponent or match date", url: "https://prensapolo.com/2026/12/04/copa-calgary-2026-alegria/" }] },
    { date: "Reported 4 Dec 2026; match date unspecified", event: "Calgary Cup (Altos del Polo title; score and opponent unreported)", region: "Argentina · General Rodríguez", winner: "Haras Dos Lunas", score: "—", runnerUp: "Unreported",
      sources: [{ name: "Prensa Polo — subsidiary title winners only", url: "https://prensapolo.com/2026/12/04/copa-calgary-2026-alegria/" }] },
    { date: "Reported 4 Dec 2026; match date unspecified", event: "Calgary Cup (Laboratorio Induvet title; score and opponent unreported)", region: "Argentina · General Rodríguez", winner: "La Liófila Cría Candelita", score: "—", runnerUp: "Unreported",
      sources: [{ name: "Prensa Polo — subsidiary title winners only", url: "https://prensapolo.com/2026/12/04/copa-calgary-2026-alegria/" }] },
    { date: "Reported 4 Dec 2026; match date unspecified", event: "Calgary Cup (Pura Sangre title; score and opponent unreported)", region: "Argentina · General Rodríguez", winner: "Gauchito Gil", score: "—", runnerUp: "Unreported",
      sources: [{ name: "Prensa Polo — subsidiary title winners only", url: "https://prensapolo.com/2026/12/04/copa-calgary-2026-alegria/" }] },
    { date: "Reported 4 Dec 2026; match date unspecified", event: "Calgary Cup (Rabieta title; score and opponent unreported)", region: "Argentina · General Rodríguez", winner: "Odevo", score: "—", runnerUp: "Unreported",
      sources: [{ name: "Prensa Polo — subsidiary title winners only", url: "https://prensapolo.com/2026/12/04/copa-calgary-2026-alegria/" }] },
    { date: "Reported 10 Dec 2026", event: "Abuja Carnival (FCT Minister's Cup, Match 38)", region: "Nigeria · Abuja", winner: "Qayatawa", score: "8–4", runnerUp: "7e Group",
      sources: [{ name: "Okay News / NAN — publication date; match date not specified", url: "https://www.okaynews.com/qayatawa-7e-group-abuja-polo-fct-ministers-cup/" }, { name: "The Guardian — 10 December report", url: "https://guardian.ng/sport/other/qayatawa-polo-team-win-on-fct-ministers-cup-debut/" }] },
    { date: "Reported 10 Dec 2026", event: "Abuja Carnival (FCT Minister's Cup, Match 37)", region: "Nigeria · Abuja", winner: "SKK Avantgardian", score: "5–4", runnerUp: "AA Primo",
      sources: [{ name: "Okay News / NAN — publication date; match date not specified", url: "https://www.okaynews.com/qayatawa-7e-group-abuja-polo-fct-ministers-cup/" }, { name: "The Guardian — same-day fixtures", url: "https://guardian.ng/sport/other/qayatawa-polo-team-win-on-fct-ministers-cup-debut/" }] },
    { date: "Reported 10 Dec 2026", event: "Abuja Carnival (FCT Minister's Cup, Match 36)", region: "Nigeria · Abuja", winner: "Linksman Oil and Gas", score: "5–4", runnerUp: "Haske and Williams",
      sources: [{ name: "Okay News / NAN — publication date; match date not specified", url: "https://www.okaynews.com/qayatawa-7e-group-abuja-polo-fct-ministers-cup/" }, { name: "The Guardian — same-day fixtures", url: "https://guardian.ng/sport/other/qayatawa-polo-team-win-on-fct-ministers-cup-debut/" }] },
    { date: "10 Dec 2026", event: "Umaid Bhawan Palace Cup (final)", region: "India · Jodhpur", winner: "Karni Polo Academy", score: "9–5", runnerUp: "Balsamand Lake Palace",
      sources: [{ name: "Jodhpur Polo — official cup results", url: "https://www.jodhpurpolo.com/tournament" }] },
    { date: "9 Dec 2026", event: "Samsung 15th Lahore Open (early round)", region: "Pakistan · Lahore", winner: "SQ/FG Din", score: "6–4", runnerUp: "Master Paints/Newage Cables",
      sources: [{ name: "The Nation — 10 December report of Wednesday's match; headline and body identify SQ/FG Din", url: "https://www.nation.com.pk/10-Dec-2026/hamza-s-five-goal-blitz-steers-sq-fg-din-win-samsung-15th-lahore-open-polo" }] },
    { date: "8 Dec 2026", event: "Samsung 15th Lahore Open (opening round)", region: "Pakistan · Lahore", winner: "Master Paints/Biocos", score: "8–7", runnerUp: "Diamond Paints/ASEAN",
      sources: [{ name: "The Nation — 9 December report of Tuesday's opening matches", url: "https://www.nation.com.pk/09-Dec-2026/mp-biocos-fg-din-win-samsung-15th-lahore-open-polo-openers" }] },
    { date: "8 Dec 2026", event: "Samsung 15th Lahore Open (opening round)", region: "Pakistan · Lahore", winner: "FG/Din", score: "6–5", runnerUp: "Breeo Polo",
      sources: [{ name: "The Nation — 9 December report of Tuesday's opening matches", url: "https://www.nation.com.pk/09-Dec-2026/mp-biocos-fg-din-win-samsung-15th-lahore-open-polo-openers" }] },
    { date: "7 Dec 2026", event: "Don Ercole Cup (Don Ercole Conte gold final)", region: "Argentina · General Rodríguez", winner: "Cría Marmen", score: "12–11", runnerUp: "Casa Mendizábal",
      sources: [{ name: "Prensa Polo — completed final report and score list, 8 December", url: "https://prensapolo.com/2026/12/08/don-ercole-cup-by-prensa-polo/" }] },
    { date: "4 Dec 2026", event: "Don Ercole Cup (Escorihuela Gascón final)", region: "Argentina · General Rodríguez", winner: "Kazak", score: "13–6", runnerUp: "El Refugio",
      sources: [{ name: "Prensa Polo — subsidiary finals", url: "https://prensapolo.com/2026/12/08/don-ercole-cup-by-prensa-polo/" }] },
    { date: "4 Dec 2026", event: "Don Ercole Cup (Casablanca final, extra chukka)", region: "Argentina · General Rodríguez", winner: "The Taquito", score: "9–8", runnerUp: "Eastern",
      sources: [{ name: "Prensa Polo — subsidiary finals", url: "https://prensapolo.com/2026/12/08/don-ercole-cup-by-prensa-polo/" }] },
    { date: "4 Dec 2026", event: "Don Ercole Cup (The Pure final)", region: "Argentina · General Rodríguez", winner: "Kings Lane White", score: "11–10.5", runnerUp: "Cría Huayco",
      sources: [{ name: "Prensa Polo — Spanish prose and score list agree; English prose drops half-goal", url: "https://prensapolo.com/2026/12/08/don-ercole-cup-by-prensa-polo/" }] },
    { date: "4 Dec 2026", event: "Don Ercole Cup (Logi Polo silver final)", region: "Argentina · General Rodríguez", winner: "Roxbury Riders", score: "8–5", runnerUp: "Kings Lane Black",
      sources: [{ name: "Prensa Polo — subsidiary finals", url: "https://prensapolo.com/2026/12/08/don-ercole-cup-by-prensa-polo/" }] },
    { date: "8 Dec 2026", event: "Copa Guillermo Sojo (final)", region: "Argentina · Pilar", winner: "Ellerstina", score: "15–13", runnerUp: "La Fija FC",
      sources: [{ name: "AAP — 8 December finals", url: "https://www.aapolo.com/noticias/detalle/9361" }] },
    { date: "8 Dec 2026", event: "Copa Alfredo Lalor (subsidiary final)", region: "Argentina · Pilar", winner: "La Irenita", score: "10–8", runnerUp: "Magual",
      sources: [{ name: "AAP — 8 December finals", url: "https://www.aapolo.com/noticias/detalle/9361" }] },
    { date: "8 Dec 2026", event: "Copa Pía Pando (women's gold final)", region: "Argentina · Pilar", winner: "Indios Chapaleufú", score: "11–7", runnerUp: "La Varzea",
      sources: [{ name: "AAP — Pía Pando finals", url: "https://www.aapolo.com/noticias/detalle/9362" }] },
    { date: "8 Dec 2026", event: "Copa Pía Pando (women's silver final, extra chukka)", region: "Argentina · Pilar", winner: "Jockey Club", score: "8–7", runnerUp: "La Sommertina",
      sources: [{ name: "AAP — Pía Pando finals", url: "https://www.aapolo.com/noticias/detalle/9362" }] },
    { date: "7 Dec 2026", event: "X Argentine Women's Open (qualification)", region: "Argentina · Pilar", winner: "UAE Polo", score: "12–4", runnerUp: "Cuatro Vientos Kielder Agro",
      sources: [{ name: "AAP — final qualification round", url: "https://www.aapolo.com/noticias/detalle/9360" }] },
    { date: "7 Dec 2026", event: "X Argentine Women's Open (qualification)", region: "Argentina · Pilar", winner: "La Dolfina II", score: "13–4", runnerUp: "Capilla del Señor La Herencia NBP",
      sources: [{ name: "AAP — final qualification round", url: "https://www.aapolo.com/noticias/detalle/9360" }] },
    { date: "7 Dec 2026", event: "X Argentine Women's Open (qualification)", region: "Argentina · Pilar", winner: "La Dolfina Thai Polo", score: "16–4", runnerUp: "La Ensenada",
      sources: [{ name: "AAP — final qualification round", url: "https://www.aapolo.com/noticias/detalle/9360" }] },
    { date: "7 Dec 2026", event: "Copa Juan D. Nelson (final)", region: "Argentina · Pilar", winner: "La Aguada", score: "13–11", runnerUp: "La Fija La Solución",
      sources: [{ name: "AAP — Juan D. Nelson final", url: "https://www.aapolo.com/noticias/detalle/9358" }] },
    { date: "7 Dec 2026", event: "Copa Estímulo (final)", region: "Argentina · Pilar", winner: "Don Tancredi", score: "16–12", runnerUp: "La Dolfina Oriental",
      sources: [{ name: "AAP — Estímulo and Cacique finals", url: "https://www.aapolo.com/noticias/detalle/9359" }] },
    { date: "7 Dec 2026", event: "Copa Cacique (subsidiary final)", region: "Argentina · Pilar", winner: "Centauros", score: "10–9", runnerUp: "La Irenita",
      sources: [{ name: "AAP — Estímulo and Cacique finals", url: "https://www.aapolo.com/noticias/detalle/9359" }] },
    { date: "6 Dec 2026", event: "14th Corps Commander Polo Cup (main final)", region: "Pakistan · Lahore", winner: "FG/Din", score: "8–7", runnerUp: "Honda/Sheikhoo Steel",
      sources: [{ name: "The Nation — 7 December report of Sunday's final", url: "https://www.nation.com.pk/07-Dec-2026/hamza-s-heroics-help-fg-din-win-14th-corps-commander-polo-cup" }, { name: "Pakistan Today — final recap", url: "https://www.pakistantoday.com.pk/2026/12/07/fgdin-edge-hondasheikhoo-steel-in-thrilling-8-7-finish-to-lift-corps-commander-polo-cup" }] },
    { date: "6 Dec 2026", event: "14th Corps Commander Polo Cup (subsidiary final)", region: "Pakistan · Lahore", winner: "AOS/Rijas/Guard Group", score: "7–4", runnerUp: "Master Paints/Newage",
      sources: [{ name: "The Nation — Sunday's subsidiary final", url: "https://www.nation.com.pk/07-Dec-2026/hamza-s-heroics-help-fg-din-win-14th-corps-commander-polo-cup" }] },
    { date: "6 Dec 2026", event: "Abuja Carnival (Legislative Shield / Cup final)", region: "Nigeria · Abuja", winner: "STL", score: "7–6", runnerUp: "Max Air",
      sources: [{ name: "Daily Trust — first-leg finals", url: "https://dailytrust.com/stl-edge-max-air-to-win-legislative-cup-as-abuja-polo-first-leg-ends/" }, { name: "Okay News — explicit 6 December date", url: "https://www.okaynews.com/stl-max-air-legislative-shield-abuja-polo/" }] },
    { date: "6 Dec 2026", event: "Abuja Carnival (Low Cup final)", region: "Nigeria · Abuja", winner: "Musaco II", score: "4.5–4", runnerUp: "Erad Polo Boys Club",
      sources: [{ name: "Daily Trust — first-leg finals", url: "https://dailytrust.com/stl-edge-max-air-to-win-legislative-cup-as-abuja-polo-first-leg-ends/" }, { name: "Okay News — Sunday's other finals", url: "https://www.okaynews.com/stl-max-air-legislative-shield-abuja-polo/" }] },
    { date: "6 Dec 2026", event: "Abuja Carnival (Guards Challenge final)", region: "Nigeria · Abuja", winner: "Ecogrove / Ecogroove (source spellings differ)", score: "9–3", runnerUp: "Zenith Carex",
      sources: [{ name: "Daily Trust — Ecogrove", url: "https://dailytrust.com/stl-edge-max-air-to-win-legislative-cup-as-abuja-polo-first-leg-ends/" }, { name: "Okay News — Ecogroove", url: "https://www.okaynews.com/stl-max-air-legislative-shield-abuja-polo/" }] },
    { date: "6 Dec 2026", event: "Copa Rooney (gold final)", region: "Argentina · Pilar", winner: "La Aguada", score: "14–13", runnerUp: "Trenque Lauquen",
      sources: [{ name: "AAP — Rooney finals", url: "https://www.aapolo.com/noticias/detalle/9357" }] },
    { date: "6 Dec 2026", event: "Copa Rooney (silver final)", region: "Argentina · Pilar", winner: "Centauros", score: "11–10", runnerUp: "Pilarchico III",
      sources: [{ name: "AAP — Rooney finals", url: "https://www.aapolo.com/noticias/detalle/9357" }] },
    { date: "5 Dec 2026", event: "Copa Donovan (final)", region: "Argentina · Pilar", winner: "Ellerstina", score: "20–4", runnerUp: "Tortugas",
      sources: [{ name: "AAP — Donovan and Pando finals", url: "https://www.aapolo.com/noticias/detalle/9356" }] },
    { date: "5 Dec 2026", event: "Copa Pando (final)", region: "Argentina · Pilar", winner: "El Caraya Polo Champagne", score: "7–6", runnerUp: "Lincoln Polo Club",
      sources: [{ name: "AAP — Donovan and Pando finals", url: "https://www.aapolo.com/noticias/detalle/9356" }] },
    { date: "Reported 7 Dec 2026; club dates final 5 Dec", event: "Sir Winston Churchill Cup (Gulf Today result; club final copy conflicts)", region: "UAE · Al Habtoor", winner: "Habtoor Polo", score: "7–6.5 (Gulf Today)", runnerUp: "Bhansali Polo",
      sources: [{ name: "Gulf Today — 7-6.5; not the club's conflicting National Day score", url: "https://www.gulftoday.ae/sport/2026/12/07/al-habtoor-crowned-winners-of-sir-winston-churchill-polo-cup-2026" }, { name: "Al Habtoor — main-final copy names different event/opponent", url: "https://www.alhabtoorpoloclub.com/news/553/habtoor-polo-claims-victory-at-the-sir-winston-churchill-cup-2026" }] },
    { date: "5 Dec 2026", event: "Sir Winston Churchill Cup (subsidiary final)", region: "UAE · Al Habtoor", winner: "El Basha Polo", score: "11–8.5 (club report)", runnerUp: "Russ Polo Club",
      sources: [{ name: "Al Habtoor — subsidiary score", url: "https://www.alhabtoorpoloclub.com/news/553/habtoor-polo-claims-victory-at-the-sir-winston-churchill-cup-2026" }, { name: "Gulf Today — subsidiary winner", url: "https://www.gulftoday.ae/sport/2026/12/07/al-habtoor-crowned-winners-of-sir-winston-churchill-polo-cup-2026" }] },
    { date: "6 Dec 2026", event: "133rd Argentine Open (Zone B)", region: "Argentina", winner: "Ellerstina Indios Chapaleufú Vista", score: "15–14", runnerUp: "Las Monjitas",
      sources: [{ name: "AAP — F10 P2", url: "https://www.aapolo.com/noticias/detalle/9355" }, { name: "Pololine — league finale", url: "https://www.pololine.com/news/hiper-and-ellerstina-indios-chapaleufu-victorious-in-the-last-league-games-of-the-133rd-argentine-polo-open/" }] },
    { date: "6 Dec 2026", event: "133rd Argentine Open (Zone B)", region: "Argentina", winner: "Híper", score: "15–13", runnerUp: "La Zeta Kazak",
      sources: [{ name: "AAP — F10 P1", url: "https://www.aapolo.com/noticias/detalle/9354" }, { name: "Pololine — league finale", url: "https://www.pololine.com/news/hiper-and-ellerstina-indios-chapaleufu-victorious-in-the-last-league-games-of-the-133rd-argentine-polo-open/" }] },
    { date: "5 Dec 2026", event: "133rd Argentine Open (Zone A decider)", region: "Argentina", winner: "La Natividad La Dolfina", score: "18–16", runnerUp: "La Hache",
      sources: [{ name: "AAP — F9 P2", url: "https://www.aapolo.com/noticias/detalle/9353" }, { name: "Pololine — Pololine headline says 18-6; body says 18-16", url: "https://www.pololine.com/news/133rd-argentine-polo-open-la-natividad-la-dolfina-will-go-for-their-second-consecutive-triple-crown/" }] },
    { date: "5 Dec 2026", event: "133rd Argentine Open (Zone A, extra chukka)", region: "Argentina", winner: "La Ensenada", score: "17–16", runnerUp: "Don Ercole",
      sources: [{ name: "AAP — F9 P1", url: "https://www.aapolo.com/noticias/detalle/9352" }, { name: "Pololine", url: "https://www.pololine.com/news/la-ensenada-beat-don-ercole-and-qualified-for-the-2027-triple-crown/" }] },
    { date: "Reported 4 Dec 2026", event: "14th Corps Commander Polo Cup (main semifinal)", region: "Pakistan · Lahore", winner: "Honda/Sheikhoo", score: "8–4", runnerUp: "Honda/ASEAN",
      sources: [{ name: "The News — report date; match date not explicit", url: "https://www.thenews.pk/print/1452211-honda-sheikhoo-in-main-final-of-corps-commander-polo" }] },
    { date: "Reported 4 Dec 2026", event: "14th Corps Commander Polo Cup (subsidiary semifinal)", region: "Pakistan · Lahore", winner: "Master Paints/Newage Cables", score: "10–3", runnerUp: "Master Paints/Biocos",
      sources: [{ name: "The News — report date; match date not explicit", url: "https://www.thenews.pk/print/1452211-honda-sheikhoo-in-main-final-of-corps-commander-polo" }] },
    { date: "3 Dec 2026", event: "X Argentine Women's Open (qualification)", region: "Argentina · Pilar", winner: "La Dolfina Thai Polo", score: "12–8", runnerUp: "Cuatro Vientos Kielder Agro",
      sources: [{ name: "AAP — round three", url: "https://www.aapolo.com/noticias/detalle/9350" }] },
    { date: "3 Dec 2026", event: "X Argentine Women's Open (qualification)", region: "Argentina · Pilar", winner: "Capilla del Señor La Herencia NBP", score: "12–6", runnerUp: "La Ensenada",
      sources: [{ name: "AAP — round three", url: "https://www.aapolo.com/noticias/detalle/9350" }] },
    { date: "3 Dec 2026", event: "X Argentine Women's Open (qualification, extra time)", region: "Argentina · Pilar", winner: "La Dolfina II", score: "9–8", runnerUp: "UAE Polo",
      sources: [{ name: "AAP — round three", url: "https://www.aapolo.com/noticias/detalle/9350" }] },
    { date: "2 Dec 2026", event: "Copa Cámara de Diputados (semifinal)", region: "Argentina · Pilar", winner: "Velay", score: "13–10", runnerUp: "La Ensenada II",
      sources: [
        { name: "AAP — semifinal results", url: "https://www.aapolo.com/noticias/detalle/9325" },
        { name: "Pololine — 3 December report", url: "https://www.pololine.com/news/la-dolfina-and-velay-to-decide-copa-camara-de-diputados/" }
      ] },
    { date: "2 Dec 2026", event: "Copa Cámara de Diputados (semifinal)", region: "Argentina · Pilar", winner: "La Dolfina", score: "10–8", runnerUp: "La Fija La Saga",
      sources: [{ name: "AAP — partial semifinal results", url: "https://www.aapolo.com/noticias/detalle/9325" }] },
    { date: "2 Dec 2026", event: "Abuja Carnival (Legislative Shield opener)", region: "Nigeria · Abuja", winner: "STL", score: "8.5–6", runnerUp: "Rubicon",
      sources: [{ name: "Independent / NAN — 2 December report", url: "https://independent.ng/stl-edges-rubicon-8%c2%bd-6-as-max-air-darmana-others-feature-in-abuja-carnival-polo-matches/" }] },
    { date: "2 Dec 2026", event: "Abuja Carnival (Legislative Shield opener)", region: "Nigeria · Abuja", winner: "Max Air", score: "7–6.5", runnerUp: "Darmana Oil and Gas",
      sources: [{ name: "Independent / NAN — 2 December report", url: "https://independent.ng/stl-edges-rubicon-8%c2%bd-6-as-max-air-darmana-others-feature-in-abuja-carnival-polo-matches/" }] },
    { date: "2 Dec 2026", event: "14th Corps Commander Polo Cup (early round)", region: "Pakistan · Lahore", winner: "SQ/FG Din", score: "7–2", runnerUp: "Breeo Polo",
      sources: [{ name: "The Nation — 3 December report of Wednesday's play", url: "https://www.nation.com.pk/03-Dec-2026/fg-din-sq-fg-din-score-wins-corps-commander-polo-cup" }] },
    { date: "30 Nov 2026", event: "X Argentine Women's Open (qualification)", region: "Argentina", winner: "La Dolfina Thai Polo", score: "9–3", runnerUp: "UAE Polo",
      sources: [{ name: "AAP — round two", url: "https://www.aapolo.com/noticias/detalle/9349" }] },
    { date: "30 Nov 2026", event: "X Argentine Women's Open (qualification)", region: "Argentina", winner: "La Dolfina II", score: "10–6", runnerUp: "La Ensenada",
      sources: [{ name: "AAP — round two", url: "https://www.aapolo.com/noticias/detalle/9349" }] },
    { date: "30 Nov 2026", event: "X Argentine Women's Open (qualification)", region: "Argentina", winner: "Cuatro Vientos Kielder Agro", score: "10–5", runnerUp: "Capilla del Señor La Herencia NBP",
      sources: [{ name: "AAP — round two", url: "https://www.aapolo.com/noticias/detalle/9349" }] },
    { date: "29 Nov 2026", event: "133rd Argentine Open (Zone B)", region: "Argentina", winner: "Ellerstina Indios Chapaleufú Vista", score: "13–12", runnerUp: "Híper",
      sources: [{ name: "AAP — result and first finalist", url: "https://www.aapolo.com/noticias/detalle/9348" }] },
    { date: "28/29 Nov 2026 (sources differ)", event: "133rd Argentine Open (Zone B)", region: "Argentina", winner: "La Zeta Kazak", score: "18–11", runnerUp: "La Aguada Daily Mail",
      sources: [
        { name: "AAP — body says 28 November", url: "https://www.aapolo.com/noticias/detalle/9347" },
        { name: "Pololine — round dated 29 November", url: "https://www.pololine.com/news/133rd-argentine-polo-open-la-zeta-kazak-are-through-the-final-and-made-history/" }
      ] },
    { date: "28 Nov 2026", event: "133rd Argentine Open (Zone A)", region: "Argentina", winner: "La Hache", score: "20–13", runnerUp: "La Ensenada",
      sources: [{ name: "Pololine — Zone A round", url: "https://www.pololine.com/news/la-hache-and-la-natividad-la-dolfina-will-search-for-a-spot-in-the-final-of-the-argentine-open/" }] },
    { date: "28 Nov 2026", event: "133rd Argentine Open (Zone A)", region: "Argentina", winner: "La Natividad La Dolfina", score: "21–8", runnerUp: "La Irenita",
      sources: [{ name: "Pololine — Zone A round", url: "https://www.pololine.com/news/la-hache-and-la-natividad-la-dolfina-will-search-for-a-spot-in-the-final-of-the-argentine-open/" }] },
    { date: "28 Nov 2026", event: "UAE National Day Cup", region: "UAE · Al Habtoor", winner: "Habtoor Polo", score: "11–4.5", runnerUp: "Mehran Polo",
      sources: [{ name: "Ten Furlongs — final report", url: "https://tenfurlongsmagazine.com/index.php/news/habtoor-polo-beat-mehran-polo-to-win-uae-national-day-cup" }] },
    { date: "27 Nov 2026", event: "Pink Polo Cup", region: "Argentina · Minuto Siete", winner: "Savoir Polo", score: "6–5", runnerUp: "UAE El Overo",
      sources: [{ name: "Pololine — final report", url: "https://www.pololine.com/news/savoir-polo-the-winners-of-the-pink-polo-cup/" }] },
    { date: "27 Nov 2026", event: "Copa La Martina", region: "Argentina · Minuto Siete", winner: "Bajaj Polo", score: "11–9", runnerUp: "Global Port",
      sources: [{ name: "Pololine — final report", url: "https://www.pololine.com/news/bajaj-polo-claimed-the-copa-la-martina/" }] },
    { date: "Confirmed 16 Nov 2026", event: "FIP World Championship Zone E qualifier", region: "Nigeria · Abuja", winner: "Pakistan", score: "9–5", runnerUp: "Nigeria",
      sources: [
        { name: "Radio Pakistan — publication date; match date not specified", url: "https://www.radio.gov.pk/16-11-2026/pakistan-qualify-for-13th-polo-world-cup" },
        { name: "The Nation — qualification confirmed", url: "https://www.nation.com.pk/17-Nov-2026/pakistan-qualify-13th-polo-world-cup-beating-nigeria" }
      ] },
    { date: "15 Nov 2026", event: "Copa Sotoestates (Iberian Polo Tour)", region: "Spain · Sotogrande", winner: "PX", score: "9–5.5", runnerUp: "Quinto Elemento Adrenalina",
      sources: [{ name: "Pololine — final report", url: "https://www.pololine.com/news/px-won-the-copa-sotoestates-the-last-tournament-of-the-iberian-polo-tour-de-otono/" }] },
    { date: "15 Nov 2026", event: "Copa RUS Los Machitos", region: "Argentina", winner: "Epona", score: "8–6", runnerUp: "Roxbury Riders",
      sources: [{ name: "Pololine — final report", url: "https://www.pololine.com/news/epone-the-champions-of-the-copa-rus-los-machitos/" }] },
    { date: "14 Nov 2026", event: "Standard Bank Polo Test Match (draw)", region: "South Africa · Val de Vie", winner: "Draw — South Africa", score: "6–6", runnerUp: "England (shared honours)",
      sources: [{ name: "Polo Times — match report", url: "https://www.polotimes.co.uk/index.php?pg=35&story=3707" }] },
    { date: "11 Nov 2026", event: "Copa La Hache", region: "Argentina", winner: "Balanz Capital", score: "15–10", runnerUp: "La Dolfina Marqués de Riscal",
      sources: [{ name: "Pololine — final report", url: "https://www.pololine.com/news/balanz-capital-won-the-copa-la-hache/" }] },
    { date: "Reported 15 Nov 2026", event: "AHPC November League (final)", region: "UAE · Al Habtoor", winner: "Habtoor Polo", score: "7–5", runnerUp: "Mehran Polo",
      sources: [
        { name: "Al Bayan — report date; exact match date unverified", url: "https://www.albayan.ae/sports/miscellaneous-news/1565252" },
        { name: "Gulf Today — 18 November corroboration", url: "https://www.gulftoday.ae/sport/2026/11/18/habtoor-polo-overcome-mehran-in-thriller-at-ahpc-league" }
      ] },
    { date: "Reported 9 Nov 2026", event: "Melbourne Polo Cup (8-goal Melbourne Cup Trophy)", region: "Australia · Victoria", winner: "RGR / Vallex Blue", score: "—", runnerUp: "Not specified in report",
      sources: [{ name: "VPA — winners only; match date and score not specified", url: "https://www.vicpolo.com.au/News/Articles/9-Nov-2026/Melbourne-Polo-Cup-Results" }] },
    { date: "Reported 9 Nov 2026", event: "Melbourne Polo Cup (2–4 goal league, 2 Goal Trophy)", region: "Australia · Victoria", winner: "EPC", score: "—", runnerUp: "Not specified in report",
      sources: [{ name: "VPA — winners only; match date and score not specified", url: "https://www.vicpolo.com.au/News/Articles/9-Nov-2026/Melbourne-Polo-Cup-Results" }] },
    { date: "8 Nov 2026", event: "Simon Kuseyo Memorial Cup", region: "Kenya · Nairobi", winner: "Lagos Polo Club (on penalties)", score: "3–3; penalties 3–0", runnerUp: "Nairobi Polo Club",
      sources: [{ name: "Citizen Digital — drawn match and penalty count", url: "https://citizen.digital/article/lagos-polo-club-edge-nairobi-polo-to-win-simon-kuseyo-cup-n393602" }] },
    { date: "8 Nov 2026",  event: "86th Tortugas Open", region: "Argentina", winner: "La Natividad La Dolfina", score: "16–10", runnerUp: "La Hache",
      sources: [
        { name: "Pololine — final recap", url: "https://www.pololine.com/news/86th-tortugas-open-no-matter-how-hard-it-is-la-natividad-la-dolfina-did-it-again/" },
        { name: "ESPN — match video and report", url: "https://www.espn.com.ar/otros-deportes/polo/nota/_/id/17496107/la-natividad-la-dolfina-vs-la-hache-final-campeon-abierto-tortugas-2026-video" }
      ] },
    { date: "1 Nov 2026",  event: "86th Tortugas Open (Zone B decider)", region: "Argentina", winner: "Las Monjitas", score: "16–13", runnerUp: "La Hache",
      sources: [
        { name: "AAP — official recap and tiebreak", url: "https://www.aapolo.com/noticias/detalle/9318" },
        { name: "Alternativa en Papel — the tiebreak explained", url: "https://alternativaenpapel.com.ar/2026/11/01/triple-empate-diferencia-de-gol-y-final-la-hache-y-un-pase-agonico-a-tortugas/" }
      ] },
    { date: "31 Oct 2026", event: "86th Tortugas Open (Zone A decider)", region: "Argentina", winner: "La Natividad La Dolfina", score: "18–10", runnerUp: "Ellerstina Indios Chapaleufú",
      sources: [
        { name: "Los Andes", url: "https://www.losandes.com.ar/deportes/polo-la-natividad-la-dolfina-aplasto-ellerstina-y-es-finalista-del-abierto-tortugas-n6012610" },
        { name: "El Ciudadano", url: "https://elciudadano.com.ar/contenido/24434/polo-la-natividad-la-dolfina-logro-su-19o-triunfo-al-hilo-y-es-finalista-del-abi" }
      ] },
    { date: "1 Nov 2026",  event: "14th Maj Gen Saeed Uz Zaman Janjua Memorial Polo Cup", region: "Pakistan · Lahore", winner: "Diamond Paints / Imperial", score: "10–8", runnerUp: "FG / Din / Sheikhoo",
      sources: [{ name: "The Nation", url: "https://www.nation.com.pk/02-Nov-2026/dp-imperial-clinch-14th-maj-gen-saeed-uz-zaman-janjua-memorial-polo-cup-trophy" }] },
    { date: "1 Nov 2026",  event: "HPRC Arena Polo Tournament", region: "India · Hyderabad", winner: "HPRC Artists", score: "14–10", runnerUp: "HPRC Tigers",
      sources: [{ name: "Telangana Today", url: "https://telanganatoday.com/hprc-artists-beats-tigers-14-10-to-win-arena-polo-tournament-2026" }] },
    { date: "31 Oct 2026", event: "17th Pink Polo Festival", region: "UAE · Ghantoot", winner: "Ghantoot Polo Team", score: "8–3", runnerUp: "Elite Polo Team",
      sources: [{ name: "Gulf Today", url: "https://www.gulftoday.ae/sport/2026/11/03/ghantoot-polo-team-crowned-winners-as-pink-polo-festival-kicks-off-new-season" }] },
    { date: "31 Oct 2026", event: "Al Habtoor Halloween Cup", region: "UAE · Al Habtoor", winner: "Habtoor Polo", score: "6–4½", runnerUp: "Belgravia Bayt Polo Team",
      sources: [{ name: "Al Habtoor Polo Club", url: "https://www.alhabtoorpoloclub.com/news/550/habtoor-polo-claim-the-halloween-cup-2026-title!" }] },
    { date: "26 Oct 2026", event: "Lahore Smart City Polo in Pink", region: "Pakistan · Lahore", winner: "Robson International", score: "6–5", runnerUp: "Diamond Paints",
      sources: [{ name: "The Nation", url: "https://www.nation.com.pk/26-Oct-2026/mikayil-stars-robson-lift-lsc-polo-pink-title" }] },
    { date: "25 Oct 2026", event: "Memorial Conde de la Maza (Iberian Polo Tour)", region: "Spain · Sotogrande", winner: "Quinto Elemento Adrenalina", score: "9½–6", runnerUp: "Schatzies Polo",
      sources: [{ name: "Pololine", url: "https://www.pololine.com/news/quinto-elemento-adrenalina-the-winners-of-the-memorial-conde-de-la-maza/" }] },
    { date: "25 Oct 2026", event: "86th Tortugas Open (Zone B)",    region: "Argentina",    winner: "Las Monjitas", score: "22–8", runnerUp: "La Aguada",
      sources: [{ name: "Pololine", url: "https://www.pololine.com/news/86th-tortugas-open-la-hache-and-las-monjitas-to-decide-league-b/" }] },
    { date: "25 Oct 2026", event: "86th Tortugas Open (Zone B)",    region: "Argentina",    winner: "La Hache", score: "14–10", runnerUp: "Híper",
      sources: [{ name: "Pololine", url: "https://www.pololine.com/news/86th-tortugas-open-la-hache-and-las-monjitas-to-decide-league-b/" }] },
    { date: "25 Oct 2026", event: "Serena Polo Cup",                region: "Pakistan · Islamabad", winner: "Team Asean", score: "10–6½", runnerUp: "Team HN",
      sources: [{ name: "The Nation", url: "https://www.nation.com.pk/25-Oct-2026/team-asean-crowned-serena-polo-cup-2026-champions" }] },
    { date: "25 Oct 2026", event: "Pink Polo Tournament",           region: "Kenya · Nairobi", winner: "Standing Rock", score: "10–7", runnerUp: "Mercedes Black",
      sources: [{ name: "Citizen TV Kenya", url: "https://www.youtube.com/watch?v=DN2iubB1QcQ" }] },
    { date: "24 Oct 2026", event: "86th Tortugas Open (Zone A)",    region: "Argentina",    winner: "La Natividad La Dolfina", score: "17–7", runnerUp: "La Ensenada GreenArmor",
      sources: [{ name: "AAP — official", url: "https://aapolo.com/noticias/detalle/9310" }] },
    { date: "24 Oct 2026", event: "86th Tortugas Open (Zone A)",    region: "Argentina",    winner: "Ellerstina Indios Chapaleufú", score: "16–11", runnerUp: "Don Ercole",
      sources: [{ name: "PoloHUB", url: "https://polohub.net/es/noticias/ellerstina-indios-chapaleufu-vista-vence-a-don-ercole-larrainvial-y" }] },
    { date: "24 Oct 2026", event: "B.M. Birla Cup",                 region: "India · Jaipur", winner: "Team Jaipur", score: "8–6", runnerUp: "Team Mayfair Polo",
      sources: [{ name: "Times of India", url: "https://timesofindia.indiatimes.com/city/jaipur/padmanabh-singh-excels-as-team-jaipur-lift-bm-birla-cup-beating-team-mayfair-polo-8-6-in-final/articleshow/135176535.cms" }] },
    { date: "25 Oct 2026", event: "106th Georgian Cup (Kaduna Int'l Polo Tournament)", region: "Nigeria · Kaduna", winner: "El-Amin Polo Club (10-10 draw; method of award disputed between sources — see story)", score: "10–10", runnerUp: "Malcomais",
      sources: [{ name: "Guardian Nigeria", url: "https://guardian.ng/news/kaduna-international-polo-el-amin-wins-georgian-cup/" }, { name: "Sporting Tribune", url: "https://sportingtribune.com/kaduna-international-polo-defending-champions-el-amin-win-georgian-cup/" }, { name: "Guardian Nigeria — 4 Nov follow-up", url: "https://guardian.ng/sport/kaduna-international-polo-tournament-el-amin-earns-17th-georgian-cup-title-takes-argentine-ambassadors-cup/" }] },
    { date: "15–18 Oct 2026", event: "Copa de Otoño II (Iberian Polo Tour)", region: "Spain · Sotogrande", winner: "Los Schatzies", score: "10–9½", runnerUp: "Adrenalina",
      sources: [{ name: "Pololine", url: "https://www.pololine.com/news/los-schatzies-won-the-copa-de-otono-ii-at-ayala-polo-club/" }] },
    { date: "18 Oct 2026", event: "Baroda Cup",                     region: "India · Delhi", winner: "Team Andaaz", score: "—", runnerUp: "Crown Vet",
      sources: [{ name: "myKhel", url: "https://www.mykhel.com/more-sports/baroda-cup-polo-2026-concludes-in-delhi-team-andaaz-pbg-udai-take-top-honours-456847.html" }] },
    { date: "18 Oct 2026", event: "USPA Women's Arena Open",        region: "USA · California", winner: "Ursulus Polo", score: "31–29", runnerUp: "Buchalter",
      sources: [{ name: "USPA scoreboard", url: "https://www.uspolo.org/tournaments/scoreboard" }] },
    { date: "11 Oct 2026", event: "East Coast Open Women's C'ship", region: "USA · Aiken", winner: "Amasé", score: "11–10", runnerUp: "Sirius",
      sources: [{ name: "USPA", url: "https://www.uspolo.org/calendar/tournaments/east-coast-open-womens-polo-championship" }] },
    { date: "10 Oct 2026", event: "Accra Trustees' Cup",            region: "Ghana",        winner: "Dad's Army / African Polistas", score: "6–5½", runnerUp: "DSGHOB",
      sources: [{ name: "MyJoyOnline", url: "https://www.myjoyonline.com/dads-army-african-polistas-crowned-champions-of-2026-accra-polo-club-trustees-cup/" }] },
    { date: "4 Oct 2026",  event: "Association Cup",                region: "USA · Aiken",  winner: "Icon Global / Tipler Law", score: "9–8 OT", runnerUp: "Red Mare",
      sources: [{ name: "USPA", url: "https://www.uspolo.org/calendar/tournaments/association-cup" }] },
    { date: "4 Oct 2026",  event: "133rd Hurlingham Open",            region: "Argentina",    winner: "La Natividad La Dolfina", score: "18–14",  runnerUp: "La Hache Polo Team",
      sources: [{ name: "Pololine", url: "https://www.pololine.com/news/133rd-hurlingham-open-la-natividad-la-dolfina-did-it-again/" }] },
    { date: "13 Sept 2026", event: "East Coast Open",                 region: "USA · Greenwich", winner: "IGEA", score: "10–9",  runnerUp: "FlyHouse",
      sources: [{ name: "U.S. Polo Assn.", url: "https://www.uspa.com/press-releases/u-s-polo-assn-celebrates-new-partnership-with-the-historic-greenwich-polo-club-at-the-2026-east-coast-open-presented-by-audi" }] },
    { date: "13 Sept 2026", event: "FIP Beach Polo World Cup (1st)", region: "Azerbaijan · Sea Breeze", winner: "Elite Polo Club", score: "6–4", runnerUp: "St. Moritz",
      sources: [{ name: "Sea Breeze", url: "https://seabreeze.az/ru/news/v-sea-breeze-zaversilsa-pervyj-beach-polo-world-cup-v-azerbajdzane" }] },
    { date: "30 Aug 2026", event: "Coupe d'Or / Deauville Gold Cup",  region: "France",       winner: "Talandracas",             score: "9–7",   runnerUp: "Barrière Polo Team",
      sources: [{ name: "Prensa Polo", url: "https://prensapolo.com/en/2026/08/31/la-coupe-dor-deauville/" }] },
    { date: "30 Aug 2026", event: "Pacific Coast Open",               region: "USA · Santa Barbara", winner: "Klentner Ranch",   score: "16–9",  runnerUp: "La Karina",
      sources: [{ name: "SB Independent", url: "https://www.independent.com/2026/08/31/klentner-ranch-rides-away-with-the-pacific-coast-open-title/" }] },
    { date: "29 Aug 2026", event: "Copa de Oro Sotogrande (High)",    region: "Spain",        winner: "Dubai",                   score: "16–9",  runnerUp: "Sainte Mesme",
      sources: [{ name: "Andalucia.com", url: "https://www.andalucia.com/sotogrande/polo/tournaments/2026" }] },
    { date: "23 Aug 2026", event: "Hublot Polo Gold Cup Gstaad",      region: "Switzerland",  winner: "Albinati Aeronautics",    score: "8–7",   runnerUp: "Kielder Agro Group",
      sources: [{ name: "Pololine", url: "https://www.pololine.com/news/albinati-aeronautics-claimed-the-hublot-polo-gold-cup-gstaad/" }] },
    { date: "25 Jul 2026", event: "Coronation Cup",                   region: "England",      winner: "England",                 score: "14–8",  runnerUp: "Uruguay",
      sources: [{ name: "HPA", url: "https://hurlinghampolo.com/past-winners-of-the-coronation-cup/" }] },
    { date: "19 Jul 2026", event: "British Open / Cowdray Gold Cup",  region: "England",      winner: "Gaston",                  score: "9–8",   runnerUp: "Dubai",
      sources: [{ name: "Cowdray Park", url: "https://cowdraypolo.co.uk/" }] },
    { date: "2 Aug 2026", event: "German Polo Masters (final)", region: "Germany · Sylt", winner: "Clé de Peau Beauté", score: "7–6", runnerUp: "Berenberg",
      sources: [{ name: "POLO+10 — August match report", url: "https://poloplus10.com/newcomer-team-cle-de-peau-beaute-wins-the-28th-berenberg-german-polo-masters/" }] },
    { date: "2 Aug 2026", event: "German Polo Masters (third place)", region: "Germany · Sylt", winner: "König Sylt", score: "6–4.5", runnerUp: "Different Fashion Sylt & Blackforest Polo",
      sources: [{ name: "POLO+10 — August match report", url: "https://poloplus10.com/newcomer-team-cle-de-peau-beaute-wins-the-28th-berenberg-german-polo-masters/" }] },
    { date: "2 Aug 2026", event: "German Polo Masters (fifth place)", region: "Germany · Sylt", winner: "Burckhardt’s Glide", score: "8–3", runnerUp: "PONY Club Kampen",
      sources: [{ name: "POLO+10 — August match report", url: "https://poloplus10.com/newcomer-team-cle-de-peau-beaute-wins-the-28th-berenberg-german-polo-masters/" }] },
    { date: "20 Jun 2026", event: "Warwickshire Cup",                 region: "England",      winner: "Thai Polo",               score: "11–10", runnerUp: "Lovelocks Polo Stud",
      sources: [{ name: "Polo Times", url: "https://www.polotimes.co.uk/index.php?pg=35&story=3671" }] },
    { date: "14 Jun 2026", event: "Cartier Queen's Cup",              region: "England",      winner: "Balanz Capital",          score: "17–7",  runnerUp: "Aureus",
      sources: [{ name: "Guards Polo Club", url: "https://www.guardspoloclub.com/tournaments/cartier-queens-cup-season-2026" }] },
    { date: "30 May 2026", event: "FIP European Arena Championship",  region: "Italy · Rome", winner: "France",                  score: "4–3",   runnerUp: "England",
      sources: [{ name: "FISE", url: "https://www.fise.it/sport/polo/news-polo/archivio-news-polo/22126-fip-arena-polo-european-championship,-la-prima-edizione-va-alla-francia-argento-inghilterra,-italia-quarta-%20di-paola-%E2%80%9Cevento-innovativo,-successo-straordinario.html" }] },
    { date: "16 May 2026", event: "Nedbank International",            region: "South Africa · Inanda", winner: "USA",            score: "13–8",  runnerUp: "South Africa",
      sources: [{ name: "Sandton Times", url: "https://sandtontimes.co.za/2026-nedbank-international-polo/" }] },
    { date: "16 May 2026", event: "Prince of Wales Trophy",           region: "England",      winner: "Cibao La Pampa / Murus Sanctus", score: "9–8 OT", runnerUp: "Jindal Steel / La Dolfina",
      sources: [{ name: "Prensa Polo", url: "https://prensapolo.com/en/2026/05/18/prince-of-wales-campeones-murus-sanctus/" }] },
    { date: "10 May 2026", event: "Mohammed VI International Trophy", region: "Morocco",      winner: "Morocco",                 score: "9–5",   runnerUp: "USA",
      sources: [{ name: "Morocco World News", url: "https://www.moroccoworldnews.com/2026/05/296710/the-win-crowned-an-impressive-campaign-for-morocco-which-opened-the-tournament-with-a-win-over-hungary-before-defeating-portugal-in-the-following-round/" }] },
    { date: "3 May 2026",  event: "FIP World C'ship Zone A Playoff",  region: "USA · Wellington", winner: "USA",                 score: "6–4",   runnerUp: "Mexico",
      sources: [{ name: "HPA", url: "https://hurlinghampolo.com/usa-advances-to-xiii-fip-world-polo-championship/" }] },
    { date: "26 Apr 2026", event: "U.S. Open Polo Championship",      region: "USA · Wellington", winner: "Pilot",               score: "15–10", runnerUp: "BTA",
      sources: [{ name: "Prensa Polo", url: "https://prensapolo.com/en/2026/04/27/us-open-polo-championship-gauntlet-2026/" }] },
    { date: "29 Mar 2026", event: "USPA Gold Cup",                    region: "USA · Wellington", winner: "Pilot",               score: "10–6",  runnerUp: "La Dolfina Scone",
      sources: [{ name: "Living Sports", url: "https://www.livingsports.com/news/pilot-turned-the-tide-and-claimed-the-2026-uspa-gold-cup" }] },
    { date: "23 Mar 2026", event: "Indian Open Polo Championship",    region: "India · Delhi", winner: "Jaipur Optiemus Achievers", score: "12–9", runnerUp: "Jindal Panther",
      sources: [{ name: "The News Mill", url: "https://thenewsmill.com/2026/03/jaipur-optiemus-achievers-win-indian-open-polo-championship-12-9-against-jindal-panther/" }] },
    { date: "9 Mar 2026",  event: "63rd Quaid-e-Azam Gold Cup",       region: "Pakistan · Lahore", winner: "FG Polo",            score: "10–8",  runnerUp: "Master Paints / Diamond Paints",
      sources: [{ name: "The Nation", url: "https://www.nation.com.pk/09-Mar-2026/fg-polo-clinch-63rd-allied-bank-national-open-polo-trophy" }] },
    { date: "1 Mar 2026",  event: "C.V. Whitney Cup",                 region: "USA · Wellington", winner: "The Dutta Corp",      score: "14–9",  runnerUp: "La Dolfina Scone",
      sources: [{ name: "Pololine", url: "https://www.pololine.com/news/cv-whitney-cup-the-dutta-corp-claimed-the-first-leg-of-the-gauntlet-of-polo/" }] },
    { date: "15 Feb 2026", event: "New Zealand Open",                 region: "New Zealand · Clevedon", winner: "Standing Rock", score: "16–13", runnerUp: "The Brinks",
      sources: [{ name: "Polo Times", url: "http://www.polotimes.co.uk/index.php?pg=35&story=3623" }] },
    { date: "14 Feb 2026", event: "Dubai Open Gold Cup",              region: "UAE · Al Habtoor", winner: "Dubai Wolves by Thera", score: "11–8", runnerUp: "UAE Polo",
      sources: [{ name: "Gulf Today", url: "https://www.gulftoday.ae/sport/2026/02/16/dubai-wolves-by-thera-overcome-uae-polo-to-clinch-dubai-gold-cup" }] },
    { date: "15 Feb 2026", event: "U.S. Open Women's Championship",   region: "USA · Wellington", winner: "Victory Eastern Hay", score: "7–5",   runnerUp: "La Dolfina",
      sources: [{ name: "U.S. Polo Assn.", url: "https://www.uspa.com/press-releases/supported-by-u-s-polo-assn-the-2026-u-s-open-womens-polo-championship-r" }] },
    { date: "25 Jan 2026", event: "41st Snow Polo World Cup",         region: "Switzerland · St. Moritz", winner: "Standing Rock", score: "6–4.5", runnerUp: "Flexjet",
      sources: [{ name: "Pololine", url: "https://www.pololine.com/news/standing-rock-the-winners-of-the-41st-snow-polo-world-cup-st-moritz/" }] },
    { date: "24 Jan 2026", event: "B.Grimm Thai Polo Open (20th)",    region: "Thailand · Pattaya", winner: "Thai Polo",         score: "—",     runnerUp: "—",
      sources: [{ name: "Thai Polo Open coverage", url: "https://www.newssummedup.com/summary/Thai-Polo-marks-20th-anniversary-with-Princesss-Cup-B-Grimm-Thai-Polo-Open-victory-rhhd2a" }] },
    { date: "18 Jan 2026", event: "Bendura Bank Snow Polo World Cup", region: "Austria · Kitzbühel", winner: "Allianz",          score: "8–6.5", runnerUp: "Team Pommery",
      sources: [{ name: "Prensa Polo", url: "https://prensapolo.com/en/2026/01/19/kitzbuhel-con-el-bendura-bank-snow-polo-world-cup/" }] },
    { date: "17 Jan 2026", event: "AlUla Desert Polo (5th)",          region: "Saudi Arabia · AlUla", winner: "Team Defender",   score: "9–8",   runnerUp: "Team AlUla",
      sources: [{ name: "POLO+10", url: "https://poloplus10.com/alula-desert-polo-2026/" }] },
    { date: "10 Jan 2026", event: "Italia Polo Challenge",            region: "Italy · Courmayeur", winner: "Team Fieracavalli", score: "7–5",   runnerUp: "Grand Hotel Royal & Golf",
      sources: [{ name: "Fieracavalli", url: "https://www.fieracavalli.it/en/sports-and-competitions/polo-challenge-2026-courmayeur/" }] }
  ],

  /* ---------------- FORWARD CALENDAR ---------------- */
  calendar: [
    { when: "26 Dec 2026 – 2 Jan 2027", title: "Jos Winter Polo Festival", detail: "Day-four replay dated 29 Dec; match scores unverified.", where: "Jos, Nigeria" },
    { when: "26 Dec 2026 – 4 Jan 2027", title: "Santa Cruz Cup", detail: "Eight teams announced at 10–12 goals; opening results unverified.", where: "José Ignacio, Uruguay" },
    { when: "27 Dec 2026 – 4 Jan 2027", title: "74th Uruguayan Open", detail: "Last scores verified 27 Dec; 30 Dec outcomes unverified. Next round scheduled 2 Jan, finals 4 Jan at Punta Polo.", where: "Punta del Este, Uruguay" },
    { when: "Late Dec 2026 – 3 Jan 2027", title: "PLYRS New Year’s Cup", detail: "Three teams at 4–6 goals. PLYRS lists 27 Dec as the start; PoloHUB gives 29 Dec.", where: "Palm Beach, Florida" },
    { when: "28 Dec 2026 – 4 Jan 2027", title: "II Uruguayan Women’s Open", detail: "Five teams at 16–20 goals; final scheduled at Punta Polo. Opening scores unverified.", where: "Punta del Este area, Uruguay" },
    { when: "1 Jan 2027",       title: "Accra President's Cup", detail: "Accra Polo Club's 2026-27 calendar advertises dawn play followed by a celebratory brunch.", where: "Accra Polo Club, Ghana" },
    { when: "3 Jan 2027",       title: "USPA Heritage Cup final", detail: "Port Mayaca hosts the tournament; the published schedule puts the final on U.S. Polo Assn. Field One at NPC.", where: "Wellington, Florida" },
    { when: "7–10 Jan 2027",    title: "Kitzbühel Polo Cup", detail: "Third edition of the medium-goal curtain-raiser, per Prensa Polo.", where: "Kitzbühel, Austria" },
    { when: "9 Jan 2027",       title: "Punta Polo high-handicap exhibition", detail: "Announced by PoloHUB, separate from the Uruguayan Open final.", where: "Punta Polo, Uruguay" },
    { when: "9–10 Jan 2027",    title: "Yarra Valley 75th Anniversary Tournament", detail: "Club anniversary tournament announced by VPA at Vallex Polo Field.", where: "Coldstream, Victoria, Australia" },
    { when: "14–17 Jan 2027",   title: "24th Bendura Bank Snow Polo World Cup", detail: "Eight teams and 12 matches announced; streamed by Prensa Polo.", where: "Kitzbühel, Austria" },
    { when: "22–24 Jan 2027",    title: "42nd Snow Polo World Cup",       detail: "Six teams; practice advertised for 21 Jan and finals scheduled for Sunday 24 Jan.", where: "St. Moritz, Switzerland" },
    { when: "23 Jan – 6 Feb 2027", title: "Dubai Silver Cup",             detail: "20 goal. The Gold Cup follows 3–20 March 2027.",                                                    where: "Al Habtoor, UAE" },
    { when: "25 Jan – 14 Feb 2027", title: "U.S. Open Women’s Polo Championship", detail: "Ten teams named. Preliminaries at Port Mayaca; final on NPC’s U.S. Polo Assn. Field One.", where: "Okeechobee and Wellington, Florida" },
    { when: "27 Jan – 18 Apr 2027", title: "The 2027 Gauntlet of Polo",   detail: "Whitney 27 Jan–21 Feb, Gold Cup 24 Feb–21 Mar, U.S. Open 24 Mar–18 Apr; 12 teams.",                                      where: "Wellington, Florida" },
    { when: "4–14 Feb 2027 (FIP listing)", title: "XIII FIP World Championship", detail: "FIP now lists eight teams, including Australia. Pololine’s 4 Dec report gave 4–12 Feb; the full draw remains unverified.", where: "Maldonado, Uruguay" },
    { when: "25 Feb – 6 Mar 2027", title: "Federal Polo League final round", detail: "Four divisions on the AAP’s autumn programme.", where: "Argentina" },
    { when: "31 Mar – 10 Apr 2027", title: "Copa República Argentina final round", detail: "AAP deadline for qualifying circuits: 17 March.", where: "Argentina" },
    { when: "24 Apr – 2 May 2027", title: "II FIP Women's World Championship", detail: "FIP and USPA/NPC now list the same tournament dates. Six national teams are listed by FIP.", where: "National Polo Center, FL" },
    { when: "9–15 May 2027", title: "Argentine Interior Championship final round", detail: "8–12 goals; AAP lists Estancia Grande as the host.", where: "San Luis, Argentina" }
  ],

  /* ---------------- WHERE TO WATCH ---------------- */
  watch: [
    { region: "Argentina", name: "AAP Live",            detail: "The Argentine Association of Polo's own streaming platform, branded around the Palermo Open — 'the best polo in the world'. The primary route to the Argentine Open.", url: "https://live.aapolo.com/en/", linkLabel: "live.aapolo.com" },
    { region: "Global",    name: "PoloCam TV",          detail: "Footage and streaming services covering tournaments across Europe and beyond, including the Queen's Cup, Coronation Cup and Diamond Ladies Open. Schedule pages were not publicly retrievable at the time of writing.", url: "https://polocam.tv/", linkLabel: "polocam.tv" },
    { region: "Global",    name: "PoloLine TV",         detail: "Carried the Gstaad Hublot Gold Cup and St. Moritz Snow Polo World Cup finals live in 2026, alongside Pololine's written coverage.", url: "https://www.pololine.tv/", linkLabel: "pololine.tv" },
    { region: "USA",       name: "ESPN / ESPN2",        detail: "Live finals of the USPA Gold Cup and U.S. Open, hosted by Chris Fowler with Kenny Rice and Adam Snow. Built on the 2022 USPA Global agreement.", url: "https://www.espn.com/", linkLabel: "espn.com" },
    { region: "USA",       name: "USPA Polo Network",   detail: "The USPA's own streaming service, carrying national tournaments including the women's championships and arena finals.", url: "https://watch.uspolo.org/", linkLabel: "watch.uspolo.org" },
    { region: "USA",       name: "Global Polo",         detail: "USPA Global's entertainment arm. Home of 'Breakaway', the behind-the-scenes series carried on ESPN platforms and YouTube.", url: "https://globalpolo.com/", linkLabel: "globalpolo.com" },
    { region: "UK",        name: "HPA TV",              detail: "The Hurlingham Polo Association's platform, self-described as the home of British polo.", url: "https://tv.hpa-polo.co.uk/", linkLabel: "tv.hpa-polo.co.uk" },
    { region: "Australia",  name: "Ellerston TV",       detail: "Streams high-goal polo from the Packer family's Hunter Valley estate, the centre of the Australian game.", url: "https://tv.ellerston.com/", linkLabel: "tv.ellerston.com" },
    { region: "Global",    name: "Prensa Polo YouTube", detail: "Official media partner streaming for events including the Kitzbühel Snow Polo World Cup, plus trilingual written coverage.", url: "https://www.youtube.com/@PrensaPolo", linkLabel: "youtube.com/@PrensaPolo" }
  ],

  /* ---------------- SOURCE DESK ---------------- */
  sources: [
    { initials: "PL", name: "Pololine",             kind: "Trade press · Global",
      what: "The sport's paper of record in English and Spanish. Match reports, handicap bulletins, tournament archives and a TV arm.",
      links: [ { label: "Site", url: "https://www.pololine.com/" }, { label: "News", url: "https://www.pololine.com/news/" }, { label: "Tournaments", url: "https://www.pololine.com/tournaments/" }, { label: "TV", url: "https://www.pololine.tv/" } ] },
    { initials: "US", name: "USPA",                 kind: "Federation · United States",
      what: "The United States Polo Association. Rules, handicaps, the national tournament calendar and the Gauntlet of Polo.",
      links: [ { label: "uspolo.org", url: "https://www.uspolo.org/" }, { label: "Press", url: "https://www.uspa.com/press-releases" }, { label: "Watch", url: "https://watch.uspolo.org/" } ] },
    { initials: "PC", name: "PoloCam TV",           kind: "Broadcaster · Global",
      what: "Match footage and streaming services, with coverage spanning the European and international calendar.",
      links: [ { label: "Site", url: "https://polocam.tv/" } ] },
    { initials: "LD", name: "La Dolfina",           kind: "Club & stud · Argentina",
      what: "Cambiaso's club, team and breeding operation. Twenty-five years of Polo Argentino breeding, a 1,500-horse string, and an annual November auction.",
      links: [ { label: "Site", url: "https://ladolfina.com/" }, { label: "Breeding", url: "https://ladolfina.com/en/pages/cria" }, { label: "News", url: "https://ladolfina.com/blogs/news" } ] },
    { initials: "LM", name: "Los Machitos",         kind: "Stud & sales · Argentina",
      what: "Polo Argentino breeder running a permanent year-round online horse sales platform. Machitos-bred ponies took pony awards at the Queen's Cup and East Coast Silver Cup in 2026.",
      links: [ { label: "Site", url: "https://losmachitos.com/en/home" } ] },
    { initials: "AA", name: "AAP",                  kind: "Federation · Argentina",
      what: "Asociación Argentina de Polo. The Triple Crown calendar, official handicaps, match bulletins and the AAP Live stream.",
      links: [ { label: "Site", url: "https://www.aapolo.com/" }, { label: "Noticias", url: "https://www.aapolo.com/noticias" }, { label: "Live", url: "https://live.aapolo.com/en/" } ] },
    { initials: "PP", name: "Prensa Polo",          kind: "Trade press · Global",
      what: "Trilingual Argentine-based coverage in English, Spanish and French, with strong European and snow-polo reporting plus a YouTube streaming channel.",
      links: [ { label: "Site", url: "https://prensapolo.com/en/" }, { label: "YouTube", url: "https://www.youtube.com/@PrensaPolo" } ] },
    { initials: "HP", name: "HPA",                  kind: "Federation · United Kingdom",
      what: "The Hurlingham Polo Association. English handicaps, safety rules, the Coronation Cup record and HPA TV.",
      links: [ { label: "hpa-polo", url: "https://www.hpa-polo.co.uk/" }, { label: "News arm", url: "https://hurlinghampolo.com/" }, { label: "TV", url: "https://tv.hpa-polo.co.uk/" } ] },
    { initials: "PT", name: "Polo Times",           kind: "Magazine · United Kingdom",
      what: "British polo's monthly magazine of record, covering the UK high-goal season, Sotogrande and the international circuit.",
      links: [ { label: "Site", url: "https://www.polotimes.co.uk/" } ] },
    { initials: "P+", name: "POLO+10",              kind: "Magazine · Europe",
      what: "German-published pan-European polo magazine. Strong on the DACH circuit, snow polo and player profiles.",
      links: [ { label: "Site", url: "https://poloplus10.com/" } ] },
    { initials: "FI", name: "FIP",                  kind: "Governing body · Global",
      what: "The Federation of International Polo. World Championship cycles, the new European Arena Championship, and the Polo Development Fund.",
      links: [ { label: "Site", url: "https://www.fippolo.com/" } ] },
    { initials: "GP", name: "Guards Polo Club",     kind: "Club · England",
      what: "Windsor Great Park. Host of the Cartier Queen's Cup and International Day's Coronation Cup.",
      links: [ { label: "Site", url: "https://www.guardspoloclub.com/" } ] },
    { initials: "CP", name: "Cowdray Park",         kind: "Club · England",
      what: "Midhurst, West Sussex. Home of the British Open Polo Championship for the Gold Cup.",
      links: [ { label: "Site", url: "https://cowdraypolo.co.uk/" } ] },
    { initials: "SM", name: "Santa María Polo Club", kind: "Club · Spain",
      what: "Sotogrande. The summer International Tournament and its Bronze, Silver and Gold Cups.",
      links: [ { label: "Site", url: "https://www.santamariapoloclub.com/" }, { label: "2026 results log", url: "https://www.andalucia.com/sotogrande/polo/tournaments/2026" } ] },
    { initials: "SP", name: "Snow Polo St. Moritz", kind: "Event · Switzerland",
      what: "The World Cup on the frozen lake, running since 1985. The 42nd edition is confirmed for January 2027.",
      links: [ { label: "Site", url: "https://www.snowpolo-stmoritz.com/" } ] },
    { initials: "GW", name: "Greenwich Polo Club",  kind: "Club · United States",
      what: "Connecticut. Host of the East Coast Open since 2005 and the East Coast Silver Cup.",
      links: [ { label: "Site", url: "https://greenwichpoloclub.com/" } ] },
    { initials: "NP", name: "National Polo Center", kind: "Club · United States",
      what: "Wellington, Florida. USPA-owned since 2022, home of the Gauntlet of Polo and the 2027 FIP Women's World Championship.",
      links: [ { label: "Site", url: "https://nationalpolocenter.com/" } ] },
    { initials: "SB", name: "Santa Barbara P&RC",   kind: "Club · United States",
      what: "California. The Pacific Coast Open and the National Youth Tournament Series Championship.",
      links: [ { label: "Site", url: "https://www.sbpolo.com/" } ] },
    { initials: "IP", name: "Indian Polo Association", kind: "Federation · India",
      what: "India's governing body. The Delhi and Jaipur seasons run October to March, through the Northern Hemisphere winter.",
      links: [ { label: "Site", url: "https://indianpolo.org/" } ] },
    { initials: "AU", name: "Australian Polo Federation", kind: "Federation · Australia",
      what: "The governing body for Australian polo — 'played in the bush, on the beach and in the city'. Note the frequently-cited poloaustralia.com.au is a stale domain that now redirects elsewhere.",
      links: [ { label: "Site", url: "https://www.australianpolo.com.au/" } ] },
    { initials: "DG", name: "Dubai Polo Gold Cup",   kind: "Event series · UAE",
      what: "Al Habtoor Polo Resort & Club's season — Silver Cup, Gold Cup, Challenge Cup and Polo Masters. The published calendar is the Gulf's most reliable fixture source.",
      links: [ { label: "Site", url: "https://www.dubaipologoldcup.com/" } ] },
    { initials: "UP", name: "UAE Polo Federation",   kind: "Federation · UAE",
      what: "The Emirates' governing body, chaired by Mohammed Al Habtoor. Handicap lists and the national tournament calendar.",
      links: [ { label: "Site", url: "https://uaepolofederation.com/" }, { label: "Tournaments", url: "https://uaepolofederation.com/tournaments/" } ] },
    { initials: "LP", name: "Lahore Polo Club",      kind: "Club · Pakistan",
      what: "Home of the Quaid-e-Azam Gold Cup and the Punjab Polo Cup — the latter billed as Pakistan's oldest continuously held sporting event at 141 years.",
      links: [ { label: "Site", url: "https://lahorepoloclub.com/" } ] },
    { initials: "NP", name: "Nigeria Polo Association", kind: "Federation · Nigeria",
      what: "Runs the Lagos International tournament at Ikoyi — roughly 30 teams, 120 players and 480 horses across three weeks.",
      links: [ { label: "Site", url: "https://npa-polo.ng/" } ] },
    { initials: "AP", name: "Accra Polo Club",       kind: "Club · Ghana",
      what: "West Africa's most active published calendar, including the Pink Polo Trophy raising funds for breast-cancer screening.",
      links: [ { label: "Site", url: "https://accrapoloclub.com/" }, { label: "Tournaments", url: "https://accrapoloclub.com/tournaments/" } ] },
    { initials: "KP", name: "Kenya Polo",            kind: "Federation · Kenya",
      what: "Nairobi Polo Club, founded 1907, is East Africa's oldest — two full pitches and stabling for 90 horses, playing under HPA rules.",
      links: [ { label: "Site", url: "https://www.polokenya.com/" } ] },
    { initials: "SA", name: "SAPA",                  kind: "Federation · South Africa",
      what: "The South African Polo Association. Inanda Club in Sandton hosts the Nedbank International against touring nations.",
      links: [ { label: "Site", url: "https://sapolo.co.za/" }, { label: "Inanda Club", url: "https://inandaclub.co.za/facilities/polo/" } ] },
    { initials: "RM", name: "Royal Malaysian Polo Assn.", kind: "Federation · Malaysia",
      what: "The Cahaya Cup and a full domestic calendar under royal patronage, including a dedicated RMPA Ladies Tournament.",
      links: [ { label: "Site", url: "https://rmpa.org.my/" } ] }
  ],

  /* ---------------- DRILLS ---------------- */
  drills: {
    primer: [
      { label: "Session length",
        text: "No governing body publishes a standard. Coaching practice points to roughly 30–45 minutes of active work — about three drills of 10–15 minutes. Quality of form beats volume." },
      { label: "The pony comes first",
        text: "The HPA caps a pony at 7½ minutes of play without a 10-minute break, 15 minutes total, and no more than three chukkas in a day. No equivalent numeric rule was found in the USPA's accessible documents." },
      { label: "Practice is not a lesser activity",
        text: "\"Despite the prevailing attitude that practice games don't count, they do indeed count… the stress to the horse is just as severe as if he were in a high-goal competition.\" — Dr Paul Wollenman DVM, in the USPA's own welfare guidelines." },
      { label: "Check your jurisdiction",
        text: "USPA and HPA equipment rules genuinely differ — helmets, eye protection, knee pads and spurs all diverge. Neither is a global standard. Play to the rules of the body you are registered with." }
    ],

    categories: [
      { id: "sb",      label: "Stick & ball (solo)" },
      { id: "mounted", label: "Mounted & group" },
      { id: "ground",  label: "Off the horse" }
    ],

    shots: [
      { shot: "Offside forehand", side: "Right (offside)",
        ball: "Ahead of or beside the horse, struck forward in the direction of travel",
        key: "The foundational shot. Power comes from hip and shoulder rotation — the swing is a pendulum, not an arm muscle movement." },
      { shot: "Nearside forehand", side: "Left (nearside)",
        ball: "Beside the horse's left side, struck forward; the mallet reaches across the body and stays in the right hand",
        key: "Keep the arm extended. Hitting with a bent elbow loses most of the power and control." },
      { shot: "Offside backhand", side: "Right (offside)",
        ball: "Beside or behind the horse, struck backward",
        key: "Can be angled open to the right or tailed to the left. A straight-back version is usually ineffective if an opponent is directly behind you." },
      { shot: "Nearside backhand", side: "Left (nearside)",
        ball: "Beside the horse's left side, struck backward",
        key: "Lock the right knee into the saddle before rotating. This is the hardest of the four and will destabilise you without that fixed pivot." }
    ],

    items: [
      /* ---- SOLO STICK & BALL ---- */
      {
        cat: "sb", catLabel: "Stick & ball", level: "beginner", levelLabel: "Beginner",
        name: "Three-Shot Line",
        develops: "Shot-to-shot transitions, distance control and accuracy.",
        steps: [
          "Start at one end of the practice area.",
          "Hit a half-swing offside forehand.",
          "Hit a full-swing offside forehand.",
          "Hit an offside backhand.",
          "Turn the pony and repeat coming back, aiming at a chosen target each time — another ball, a divot, or the goal.",
          "Build the distance gradually as the strike stays clean."
        ],
        fault: "Hitting without a fixed target or distance goal, so the session becomes repetition rather than progression.",
        sources: [{ name: "Riverlands Polo Academy", url: "https://www.riverlandspolo.com/post/polo-drills" }]
      },
      {
        cat: "sb", catLabel: "Stick & ball", level: "intermediate", levelLabel: "Intermediate",
        name: "Circle Drill",
        develops: "Ball control while turning — the skill that wins the ball and turns it toward goal in a chukka.",
        steps: [
          "Ride a circle, clockwise.",
          "Tap the ball lightly on the inside of the circle, using offside half-swings only.",
          "Make contact earlier than you would for a full swing, and keep the horse further off the ball than usual.",
          "Roll forward in the saddle — chest toward the pommel, chin toward the ball.",
          "Turn the pony's head slightly inward as you go."
        ],
        fault: "Using full-swing timing and distance instead of the earlier, lighter contact this drill is built around.",
        sources: [{ name: "Riverlands Polo Academy", url: "https://www.riverlandspolo.com/post/polo-drills" }]
      },
      {
        cat: "sb", catLabel: "Stick & ball", level: "beginner", levelLabel: "Beginner",
        name: "Zig-Zag Drill",
        develops: "Balanced shot-making on both sides of the horse — and it forces you to practise the nearside, which most players neglect.",
        steps: [
          "Start at one end of the field.",
          "Hit an offside forehand diagonally across to the nearside.",
          "Hit a nearside forehand diagonally back across to the offside.",
          "Continue zig-zagging down the field.",
          "Use an imaginary line from the horse's head to the goal as your guide — every hit should cross it."
        ],
        fault: "Drifting off the centreline, so the diagonals stop being true crossings and the nearside work gets easier than it should be.",
        sources: [{ name: "Riverlands Polo Academy", url: "https://www.riverlandspolo.com/post/polo-drills" }]
      },
      {
        cat: "sb", catLabel: "Stick & ball", level: "advanced", levelLabel: "Advanced",
        name: "Neck Shot (under the neck)",
        develops: "Redirecting the ball across the front of the horse without turning the pony.",
        steps: [
          "For a 90° shot, position the ball opposite your right foot. Move it further across, toward the horse's left foot, for more angle.",
          "Bring the mallet forward — do not take it back as you would for a forehand.",
          "Drop the mallet head onto the ball. The angle comes from the arc of the swing, not from rolling the wrists.",
          "If you are running with the ball, briefly check the horse to shorten its stride so the mallet clears the front legs."
        ],
        fault: "Taking the mallet back as for an ordinary forehand and then trying to swing it around the front of the horse. The ball will always go where the arc of the swing goes.",
        sources: [
          { name: "GavSays Polo Academy", url: "https://www.gavsayspoloacademy.com/blog/how-to-play-a-neckshot" },
          { name: "Julio Arellano (9 goals), PoloSkilz", url: "https://www.youtube.com/watch?v=ojh-q9jQpzI" }
        ]
      },
      {
        cat: "sb", catLabel: "Stick & ball", level: "advanced", levelLabel: "Advanced",
        name: "Tail Shot (under the tail)",
        develops: "An escape option when you are being ridden off from behind.",
        steps: [
          "Let the ball sit clearly behind the horse — never directly underneath it.",
          "Strike backward, using the shot as the way out of the ride-off."
        ],
        fault: "Positioning the ball directly beneath the horse rather than clearly behind it.",
        sources: [{ name: "Polo Rules Test", url: "https://www.polorulestest.com/tactics/neckshot/" }]
      },

      /* ---- MOUNTED / GROUP ---- */
      {
        cat: "mounted", catLabel: "Mounted", level: "all", levelLabel: "All levels",
        name: "Who Has It? — line of the ball and right of way",
        develops: "Instant recognition of who holds the right of way. This is the single most important safety judgement in polo and the source of most fouls.",
        accent: "var(--clay)",
        steps: [
          "The coach rolls a ball down a line.",
          "Two or more riders approach from different angles — one following, one meeting at an angle, one parallel.",
          "Before any contact, freeze. Each rider must say who currently has the right of way, based on their position and angle to the line of the ball.",
          "Change the line mid-drill and repeat.",
          "Progress to full speed, with a whistle for any unsafe entry."
        ],
        fault: "Assuming whoever hit the ball last owns the right of way. Both the HPA and USPA rulebooks explicitly reject this.",
        sources: [
          { name: "HPA Rules (Blue Book), Rules 27–28", url: "https://hpa-polo.co.uk/download/2021-HPA-Rules-ONLY-Book.pdf" },
          { name: "USPA 2026 Rulebook, Rules 23–24", url: "https://issuu.com/uspoloassociation/docs/2026_uspa_rulebook" }
        ]
      },
      {
        cat: "mounted", catLabel: "Mounted", level: "intermediate", levelLabel: "Intermediate",
        name: "Progressive Ride-Off Ladder",
        develops: "Safe shoulder-to-shoulder contact at matched speed.",
        steps: [
          "Pair similar-sized riders on calm ponies.",
          "At a walk, practise gentle shoulder-to-shoulder contact with elbows tucked in.",
          "Progress to trot, then canter — but only once contact stays level and the speeds genuinely match.",
          "Add a ball, so the attacker must keep possession while being legally displaced."
        ],
        fault: "Riding in ahead of or behind the opponent's saddle rather than squarely shoulder-to-shoulder. The USPA names this as dangerous riding.",
        sources: [
          { name: "HPA Rule 31", url: "https://hpa-polo.co.uk/download/2021-HPA-Rules-ONLY-Book.pdf" },
          { name: "USPA Rule 26", url: "https://issuu.com/uspoloassociation/docs/2026_uspa_rulebook" }
        ]
      },
      {
        cat: "mounted", catLabel: "Mounted", level: "intermediate", levelLabel: "Intermediate",
        name: "Hook-and-Hit Partner Drill",
        develops: "Legal hook timing and positioning.",
        steps: [
          "Two riders at a walk or jog, one with the ball.",
          "The attacker takes practice swings at a slow-rolling ball.",
          "The defender rides the correct side — the same side as the ball, or directly behind — and times a hook at the start of the swing, keeping the mallet below shoulder height.",
          "Call a foul on any hook that crosses under, over or across the pony's body, or that targets a nearside backhand wind-up."
        ],
        fault: "Reaching across or under the opponent's pony to hook. Illegal under both codes and a genuine way to bring a horse down.",
        sources: [
          { name: "HPA Rule 30", url: "https://hpa-polo.co.uk/download/2021-HPA-Rules-ONLY-Book.pdf" },
          { name: "USPA Rule 28", url: "https://issuu.com/uspoloassociation/docs/2026_uspa_rulebook" }
        ]
      },
      {
        cat: "mounted", catLabel: "Mounted", level: "all", levelLabel: "All levels",
        name: "Line-Out Reaction Drill",
        develops: "Legal positioning at the throw-in and reaction speed off the bowl.",
        steps: [
          "Two teams or pairs line up on their own side, at least five yards from the thrower.",
          "The thrower bowls the ball underhand and hard, along the ground between the ranks.",
          "No player may move or engage until the ball has left the thrower's hand.",
          "First fair contact establishes the new line of the ball."
        ],
        fault: "Jumping the throw — moving or making contact before the ball leaves the thrower's hand. Illegal under both codes.",
        sources: [
          { name: "HPA Rule 6c", url: "https://hpa-polo.co.uk/download/2021-HPA-Rules-ONLY-Book.pdf" },
          { name: "USPA Rule 20", url: "https://issuu.com/uspoloassociation/docs/2026_uspa_rulebook" }
        ]
      },
      {
        cat: "mounted", catLabel: "Mounted", level: "intermediate", levelLabel: "Intermediate",
        name: "Penalty Distance Ladder",
        develops: "Pressure-proof goal-scoring from the codified penalty distances.",
        steps: [
          "Set markers at increasing distances — 20, 25, 30, 35, 40 yards, building to the full 60-yard penalty.",
          "Hit from the shortest distance until you are consistently clean.",
          "Every time you miss, go all the way back to the shortest distance. Not back one increment — all the way.",
          "Advance only once a distance is reliably clean."
        ],
        fault: "Goal-orientation — staring at the posts instead of focusing on the swing. Look up, see the goal, then think swing thoughts, not goal thoughts.",
        sources: [{ name: "GavSays Polo Academy", url: "https://www.gavsayspoloacademy.com/blog/how-to-practice-penalties" }]
      },

      /* ---- OFF THE HORSE ---- */
      {
        cat: "ground", catLabel: "Off the horse", level: "beginner", levelLabel: "Beginner",
        name: "Wooden Horse Practice",
        develops: "Grip, swing mechanics and all four basic shots, without tiring a live pony or having to control one at the same time.",
        steps: [
          "Fit a saddle to the stationary wooden horse, housed in its hitting cage.",
          "Place balls beside it for repeated striking.",
          "Work each of the four basic shots for form, not power.",
          "Move to slow stick and ball on a live pony only once the form is consistent."
        ],
        fault: "Treating it as a power and repetition exercise rather than a form exercise — and skipping the nearside shots, which are naturally under-practised in a one-handed game.",
        sources: [
          { name: "Black Bears Polo Club", url: "http://blackbearspolo.com/facilities/wooden-horse/" },
          { name: "Wooden Polo Pony", url: "https://www.woodenpolopony.com/specs/" }
        ]
      },
      {
        cat: "ground", catLabel: "Off the horse", level: "all", levelLabel: "All levels",
        name: "Mallet Grip Drill",
        develops: "Precision control without tension — the grip that lets the mallet swing as a free pendulum.",
        steps: [
          "Rest the mallet handle diagonally across the palm, at the base of the fingers.",
          "Keep the thumb and index finger relaxed and guiding, not squeezing.",
          "Let the middle finger act as the structural pivot.",
          "With eyes closed, consciously relax and tense each finger in turn to feel the difference between firm and flexible."
        ],
        fault: "Over-gripping with the hand and forearm. A muscled grip stops the mallet swinging freely and kills both power and touch.",
        sources: [{ name: "Prof. Eduardo Amaya, Pololine", url: "https://www.pololine.com/articles/the-grip-on-the-mallet-and-the-function-of-each-finger/" }]
      }
    ],

    note:
      "<b>On these drills.</b> Every drill above is drawn from a named coach, club or governing-body rulebook, linked on each card. " +
      "The mounted drills are built on rule text quoted directly from the HPA Blue Book and the USPA Rulebook; the specific choreography is a " +
      "reasonable coaching structure around those rules rather than a canonical published lesson plan. " +
      "Two things commonly found online are deliberately <b>not</b> included: a solo figure-of-eight ball-control drill, which no primary source " +
      "could confirm, and the term \"polo pit\" — the apparatus is a <b>wooden horse</b>, housed in a hitting cage. " +
      "<b>Equipment rules differ by jurisdiction.</b> The HPA requires eye protection for all players (since March 2026) and mandates knee pads; " +
      "the USPA requires eye protection only for under-18s and does not mandate knee pads in its rule text. Helmet standards differ too — " +
      "NOCSAE ND050 for the USPA, a wider list of equestrian standards for the HPA. Check the rules of the body you are registered with."
  },

  /* ---------------- FORUM ---------------- */
  forum: {
    giscus: {
      repo:       "marhall15/polo-dashboard",
      repoId:     "R_kgDOVIlvnQ",
      category:   "General",
      categoryId: "DIC_kwDOVIlvnc4DIXfd",
      term:       "The Global Polo Dashboard — Forum"
    },
    rules: [
      { title: "Keep it about the game",
        text: "Results, tactics, horses, tack, drills, travel and the season. Off-topic threads get moved." },
      { title: "Horses first",
        text: "Welfare questions are always on topic. Advice that puts a pony at risk will be removed." },
      { title: "Say who you are",
        text: "Club, handicap and region help people give you a useful answer — especially on drills and kit." },
      { title: "Disagree well",
        text: "Polo is opinionated and that is half the fun. Argue the point, not the person." }
    ],
    topics: [
      { label: "💬 General",        url: "https://github.com/marhall15/polo-dashboard/discussions/categories/general" },
      { label: "❓ Q&A",            url: "https://github.com/marhall15/polo-dashboard/discussions/categories/q-a" },
      { label: "💡 Ideas",          url: "https://github.com/marhall15/polo-dashboard/discussions/categories/ideas" },
      { label: "🏆 Show and tell",  url: "https://github.com/marhall15/polo-dashboard/discussions/categories/show-and-tell" },
      { label: "📣 Announcements",  url: "https://github.com/marhall15/polo-dashboard/discussions/categories/announcements" },
      { label: "🗳️ Polls",          url: "https://github.com/marhall15/polo-dashboard/discussions/categories/polls" }
    ]
  }
};
