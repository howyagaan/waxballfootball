(function () {
  const { isPlacementGame, scoredPairs } = window.waxballCompetitiveMatchups;
  const data = window.WAXBALL_H2H_DATA || { managers: [], matchups: [] };
  const managers = [...data.managers].sort((a, b) => a.localeCompare(b));
  const API_BASE = "https://api.sleeper.app/v1";
  const CURRENT_LEAGUE_ID = "1312219624808419328";
  const REFRESH_MS = 60000;
  const OWNER_REAL_NAMES = {
    "10w5l": "Jacob Moskovitz",
    bigboybluey: "Miles Blue",
    bigdicksenior: "Sam Labovitz",
    chrissy511: "Christian Engelhardt",
    darryluvr: "Travis Roy Rogers",
    darryluvr3000: "Travis Roy Rogers",
    dicklesscameltoe: "Nic Hamilton",
    erikohno: "Erik Ohno Dagoberg",
    eviandon: "Milo Manheim",
    helloimpaul: "Paul Legallet",
    millsberry27: "Miles Elliot",
    papicoop: "Jakob Cooper",
    pigmanbigman: "Nic Hamilton",
    waxobwaxkovitz: "Jacob Moskovitz",
    willyboyp: "Will Price",
  };
  const CURRENT_SEASON_FALLBACK_MATCHUPS = [
    {
      id: "2026-w1-m1",
      season: 2026,
      week: 1,
      stage: "Regular season",
      managers: ["Miles Elliot", "Jakob Cooper"],
      teams: ["Daddy Campbell", "Papi Coop"],
      scores: [115, 154.06],
    },
    {
      id: "2026-w1-m2",
      season: 2026,
      week: 1,
      stage: "Regular season",
      managers: ["Nic Hamilton", "Miles Blue"],
      teams: ["Stat Fag", "blueballs"],
      scores: [156.02, 121.92],
    },
    {
      id: "2026-w1-m3",
      season: 2026,
      week: 1,
      stage: "Regular season",
      managers: ["Milo Manheim", "Jacob Moskovitz"],
      teams: ["Nacua Matata", "poonfullofsugar"],
      scores: [139.96, 94.04],
    },
    {
      id: "2026-w1-m4",
      season: 2026,
      week: 1,
      stage: "Regular season",
      managers: ["Erik Ohno Dagoberg", "Christian Engelhardt"],
      teams: ["Pamela Mari Ohno Dagoberg", "Steeler Virginity"],
      scores: [115.4, 121.96],
    },
    {
      id: "2026-w1-m5",
      season: 2026,
      week: 1,
      stage: "Regular season",
      managers: ["Travis Roy Rogers", "Sam Labovitz"],
      teams: ["darryluvr3000", "mistahbigdick"],
      scores: [149.9, 100.76],
    },
    {
      id: "2026-w1-m6",
      season: 2026,
      week: 1,
      stage: "Regular season",
      managers: ["Will Price", "Paul Legallet"],
      teams: ["poon messiah", "helloimpaul"],
      scores: [127.96, 120.56],
    },
    { id: "2026-w2-m1", season: 2026, week: 2, stage: "Regular season", managers: ["Erik Ohno Dagoberg", "Jacob Moskovitz"], teams: ["Pamela Mari Ohno Dagoberg", "poonfullofsugar"], scores: [143.26, 124.28] },
    { id: "2026-w2-m2", season: 2026, week: 2, stage: "Regular season", managers: ["Milo Manheim", "Miles Blue"], teams: ["Nacua Matata", "blueballs"], scores: [100.7, 145.36] },
    { id: "2026-w2-m3", season: 2026, week: 2, stage: "Regular season", managers: ["Travis Roy Rogers", "Christian Engelhardt"], teams: ["darryluvr3000", "Steeler Virginity"], scores: [87.36, 126.52] },
    { id: "2026-w2-m4", season: 2026, week: 2, stage: "Regular season", managers: ["Nic Hamilton", "Paul Legallet"], teams: ["Stat Fag", "helloimpaul"], scores: [117.5, 101.8] },
    { id: "2026-w2-m5", season: 2026, week: 2, stage: "Regular season", managers: ["Jakob Cooper", "Sam Labovitz"], teams: ["Papi Coop", "mistahbigdick"], scores: [89.34, 104.82] },
    { id: "2026-w2-m6", season: 2026, week: 2, stage: "Regular season", managers: ["Miles Elliot", "Will Price"], teams: ["Daddy Campbell", "poon messiah"], scores: [120.18, 110.78] },
  ];
  let matchups = mergeMatchups(data.matchups || [], CURRENT_SEASON_FALLBACK_MATCHUPS);

  const FINAL_FINISH = {
    2024: {
      "Christian Engelhardt": "Champion",
      "Erik Ohno Dagoberg": "2nd",
      "Travis Roy Rogers": "3rd",
      "Sam Labovitz": "4th",
      "Nic Hamilton": "5th",
      "Miles Blue": "6th",
      "Will Price": "7th",
      "Miles Elliot": "8th",
      "Jakob Cooper": "9th",
      "Jacob Moskovitz": "Shit King",
    },
    2025: {
      "Milo Manheim": "Champion",
      "Miles Blue": "2nd",
      "Jacob Moskovitz": "3rd",
      "Paul Legallet": "4th",
      "Nic Hamilton": "5th",
      "Erik Ohno Dagoberg": "6th",
      "Will Price": "7th",
      "Sam Labovitz": "8th",
      "Christian Engelhardt": "9th",
      "Miles Elliot": "10th",
      "Travis Roy Rogers": "11th",
      "Jakob Cooper": "Shit King",
    },
  };

  const bubbleGrid = document.querySelector("#manager-bubble-grid");
  const databaseEl = document.querySelector("#manager-database");

  const MANAGER_COLORS = {
    "Christian Engelhardt": "255, 20, 147",
    "Erik Ohno Dagoberg": "176, 32, 64",
    "Jacob Moskovitz": "34, 197, 94",
    "Jakob Cooper": "142, 161, 255",
    "Miles Blue": "86, 185, 255",
    "Miles Elliot": "255, 184, 77",
    "Milo Manheim": "255, 93, 120",
    "Nic Hamilton": "0, 206, 184",
    "Paul Legallet": "250, 204, 21",
    "Sam Labovitz": "255, 138, 31",
    "Travis Roy Rogers": "168, 85, 247",
    "Will Price": "245, 248, 251",
  };

  const fmt = (value, digits = 2) => Number(value || 0).toFixed(digits);
  const pts = (value) => `${fmt(value)} pts`;
  const managerColor = (manager) => MANAGER_COLORS[manager] || "0, 206, 184";
  const managerStyle = (manager) => {
    const color = managerColor(manager);
    const [r, g, b] = color.split(",").map((part) => Number(part.trim()));
    const readable = ((r * 299 + g * 587 + b * 114) / 1000) < 70 ? "245, 248, 251" : color;
    const textStroke = "0 transparent";
    return `--manager-color-rgb: ${color}; --manager-color: rgb(${color}); --manager-readable-color: rgb(${readable}); --manager-text-shadow: none; --manager-text-stroke: ${textStroke};`;
  };
  const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const initials = (name) => name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;",
  }[char]));
  const canonicalManagerName = (user = {}) => {
    const handle = String(user.display_name || user.username || "").toLowerCase();
    return OWNER_REAL_NAMES[handle] || user.metadata?.real_name || user.display_name || user.username || "";
  };
  const teamName = (user = {}) => user.metadata?.team_name || user.display_name || user.username || "Unknown team";

  const isRegular = (game) => String(game.stage || "").toLowerCase() === "regular season";
  const managerRows = (manager) => matchups.flatMap((game) => {
    const index = game.managers.indexOf(manager);
    if (index === -1) return [];
    const other = index === 0 ? 1 : 0;
    const points = Number(game.scores[index]);
    const opponentPoints = Number(game.scores[other]);
    return [{
      game,
      manager,
      team: game.teams[index],
      opponent: game.managers[other],
      opponentTeam: game.teams[other],
      points,
      opponentPoints,
      result: points > opponentPoints ? "W" : "L",
      margin: points - opponentPoints,
    }];
  });

  function seasonStandingMaps() {
    const bySeason = new Map();
    matchups.filter(isRegular).forEach((game) => {
      if (!bySeason.has(game.season)) bySeason.set(game.season, new Map());
      game.managers.forEach((manager, index) => {
        const map = bySeason.get(game.season);
        if (!map.has(manager)) map.set(manager, { manager, wins: 0, losses: 0, pf: 0, pa: 0 });
        const row = map.get(manager);
        const points = Number(game.scores[index]);
        const opp = Number(game.scores[index === 0 ? 1 : 0]);
        row.wins += points > opp ? 1 : 0;
        row.losses += points < opp ? 1 : 0;
        row.pf += points;
        row.pa += opp;
      });
    });

    const finishMaps = new Map();
    bySeason.forEach((map, season) => {
      const ranked = [...map.values()].sort((a, b) => b.wins - a.wins || b.pf - a.pf || a.manager.localeCompare(b.manager));
      finishMaps.set(season, new Map(ranked.map((row, index) => [row.manager, ordinal(index + 1)])));
    });
    return finishMaps;
  }

  function ordinal(n) {
    const suffix = n % 10 === 1 && n % 100 !== 11 ? "st" : n % 10 === 2 && n % 100 !== 12 ? "nd" : n % 10 === 3 && n % 100 !== 13 ? "rd" : "th";
    return `${n}${suffix}`;
  }

  let regularFinishMaps = seasonStandingMaps();

  function seasonSummary(manager, season) {
    const rows = managerRows(manager).filter((row) => row.game.season === season);
    if (!rows.length) return null;
    const regularRows = rows.filter((row) => isRegular(row.game));
    const playoffRows = rows.filter((row) => !isRegular(row.game));
    const total = regularRows.reduce((sum, row) => sum + row.points, 0);
    const against = regularRows.reduce((sum, row) => sum + row.opponentPoints, 0);
    const regularWins = regularRows.filter((row) => row.result === "W").length;
    const playoffWins = playoffRows.filter((row) => row.result === "W").length;
    const high = regularRows.reduce((best, row) => !best || row.points > best.points ? row : best, null);
    const low = regularRows.reduce((worst, row) => !worst || row.points < worst.points ? row : worst, null);
    const teams = [...new Set(rows.map((row) => row.team).filter(Boolean))];

    return {
      season,
      games: regularRows.length,
      wins: regularRows.filter((row) => row.result === "W").length,
      losses: regularRows.filter((row) => row.result === "L").length,
      regularWins,
      regularLosses: regularRows.length - regularWins,
      playoffWins,
      playoffLosses: playoffRows.length - playoffWins,
      pf: total,
      pa: against,
      average: regularRows.length ? total / regularRows.length : 0,
      regularFinish: regularFinishMaps.get(season)?.get(manager) || "--",
      finalFinish: FINAL_FINISH[season]?.[manager] || "--",
      high,
      low,
      teams,
    };
  }

  function buildProfile(manager) {
    const rows = managerRows(manager);
    const seasons = [...new Set(rows.map((row) => row.game.season))].sort();
    const summaries = seasons.map((season) => seasonSummary(manager, season)).filter(Boolean);
    const regularRows = rows.filter((row) => isRegular(row.game));
    const wins = regularRows.filter((row) => row.result === "W").length;
    const total = regularRows.reduce((sum, row) => sum + row.points, 0);
    const against = regularRows.reduce((sum, row) => sum + row.opponentPoints, 0);
    const high = regularRows.reduce((best, row) => !best || row.points > best.points ? row : best, null);
    const low = regularRows.reduce((worst, row) => !worst || row.points < worst.points ? row : worst, null);
    const playoffRows = rows.filter((row) => !isRegular(row.game));
    const playoffWins = playoffRows.filter((row) => row.result === "W").length;

    return {
      manager,
      initials: initials(manager),
      seasons: summaries,
      games: regularRows.length,
      wins,
      losses: regularRows.length - wins,
      pf: total,
      pa: against,
      average: regularRows.length ? total / regularRows.length : 0,
      playoffRecord: `${playoffWins}-${playoffRows.length - playoffWins}`,
      high,
      low,
    };
  }

  function gameLine(row) {
    if (!row) return "--";
    return `${row.game.season} Week ${row.game.week} vs ${row.opponent} (${pts(row.points)}-${pts(row.opponentPoints)})`;
  }

  function rankRows(rawRows, mode = "desc") {
    const rows = [...rawRows].sort((a, b) => {
      const valueDiff = mode === "asc" ? a.value - b.value : b.value - a.value;
      return valueDiff || a.manager.localeCompare(b.manager);
    });
    let lastValue = null;
    let lastRank = 0;
    return rows.map((row, index) => {
      const tied = lastValue !== null && Math.abs(row.value - lastValue) < 0.005;
      const rank = tied ? lastRank : index + 1;
      lastValue = row.value;
      lastRank = rank;
      return { ...row, rank };
    });
  }

  function averageStandingPositions() {
    const positions = new Map();
    const regularGames = matchups.filter(isRegular);
    const seasons = [...new Set(regularGames.map((game) => Number(game.season)))];

    seasons.forEach((season) => {
      const seasonGames = regularGames.filter((game) => Number(game.season) === season);
      const seasonManagers = [...new Set(seasonGames.flatMap((game) => game.managers))];
      const weeks = [...new Set(seasonGames.map((game) => Number(game.week)))].sort((a, b) => a - b);

      weeks.forEach((week) => {
        const standings = seasonManagers.map((manager) => {
          const rows = seasonGames
            .filter((game) => Number(game.week) <= week && game.managers.includes(manager))
            .map((game) => {
              const index = game.managers.indexOf(manager);
              const points = Number(game.scores[index]);
              const opponentPoints = Number(game.scores[index === 0 ? 1 : 0]);
              return { points, won: points > opponentPoints };
            });
          return {
            manager,
            wins: rows.filter((row) => row.won).length,
            pf: rows.reduce((sum, row) => sum + row.points, 0),
          };
        }).sort((a, b) => b.wins - a.wins || b.pf - a.pf || a.manager.localeCompare(b.manager));

        standings.forEach((row, index) => {
          const current = positions.get(row.manager) || { total: 0, weeks: 0 };
          current.total += index + 1;
          current.weeks += 1;
          positions.set(row.manager, current);
        });
      });
    });

    return new Map([...positions].map(([manager, row]) => [manager, row.total / row.weeks]));
  }

  function buildLeaderboards() {
    const profiles = managers.map(buildProfile).filter((profile) => profile.games);
    const ratio = (top, bottom) => bottom ? top / bottom : 0;
    const averagePositions = averageStandingPositions();
    return {
      record: {
        title: "All-Time Regular-Season Record",
        rows: rankRows(profiles.map((profile) => ({
          manager: profile.manager,
          value: ratio(profile.wins, profile.games),
          display: `${profile.wins}-${profile.losses} (${Math.round(ratio(profile.wins, profile.games) * 100)}%)`,
        }))),
      },
      average: {
        title: "Regular-Season Average Score",
        rows: rankRows(profiles.map((profile) => ({
          manager: profile.manager,
          value: profile.average,
          display: pts(profile.average),
        }))),
      },
      pf: {
        title: "All-Time Regular-Season Points For",
        rows: rankRows(profiles.map((profile) => ({
          manager: profile.manager,
          value: profile.pf,
          display: pts(profile.pf),
        }))),
      },
      pa: {
        title: "All-Time Regular-Season Points Against",
        rows: rankRows(profiles.map((profile) => ({
          manager: profile.manager,
          value: profile.pa,
          display: pts(profile.pa),
        }))),
      },
      avgPa: {
        title: "Regular-Season Average Points Against",
        rows: rankRows(profiles.map((profile) => ({
          manager: profile.manager,
          value: profile.games ? profile.pa / profile.games : 0,
          display: pts(profile.games ? profile.pa / profile.games : 0),
        }))),
      },
      pointDiff: {
        title: "All-Time Regular-Season Point Differential",
        rows: rankRows(profiles.map((profile) => {
          const diff = profile.pf - profile.pa;
          return {
            manager: profile.manager,
            value: diff,
            display: `${diff >= 0 ? "+" : "-"}${pts(Math.abs(diff))}`,
          };
        })),
      },
      playoff: {
        title: "Playoff/Toilet Bowl Record",
        rows: rankRows(profiles.map((profile) => {
          const [wins, losses] = profile.playoffRecord.split("-").map(Number);
          const games = wins + losses;
          return {
            manager: profile.manager,
            value: ratio(wins, games),
            display: `${profile.playoffRecord} (${games ? Math.round((wins / games) * 100) : 0}%)`,
          };
        })),
      },
      averagePosition: {
        title: "Average Standings Position",
        note: "Average table position after every completed regular-season week.",
        rows: rankRows(profiles.map((profile) => ({
          manager: profile.manager,
          value: averagePositions.get(profile.manager) || Number.MAX_SAFE_INTEGER,
          display: fmt(averagePositions.get(profile.manager)),
        })), "asc"),
      },
      high: {
        title: "Highest Regular-Season Score",
        rows: rankRows(profiles.map((profile) => ({
          manager: profile.manager,
          value: profile.high?.points || 0,
          display: `${pts(profile.high?.points)} - ${gameLine(profile.high)}`,
        }))),
      },
      low: {
        title: "Lowest Regular-Season Score",
        rows: rankRows(profiles.map((profile) => ({
          manager: profile.manager,
          value: profile.low?.points || 0,
          display: `${pts(profile.low?.points)} - ${gameLine(profile.low)}`,
        })), "asc"),
      },
    };
  }

  function rankBadge(leaderboards, key, manager) {
    const board = leaderboards[key];
    const row = board?.rows.find((item) => item.manager === manager);
    if (!row) return "";
    const inverted = key === "pa" || key === "avgPa" || key === "low";
    const rankClass = row.rank === 1
      ? (inverted ? " is-red" : " is-gold")
      : row.rank === managers.length
        ? (inverted ? " is-gold" : " is-red")
        : "";
    return `<button class="manager-rank-button${rankClass}" type="button" data-rank-key="${key}">Rank #${row.rank}</button>`;
  }

  function statCard(label, value, leaderboards, key, manager) {
    return `
      <article class="manager-stat-card">
        <span class="manager-stat-owner" data-share-only>${escapeHtml(manager)}</span>
        <button class="share-capture-button manager-stat-share" type="button" data-share-capture data-share-title="${escapeHtml(manager)} - ${escapeHtml(label)}">Share</button>
        <span>${label}</span>
        <strong>${value}</strong>
        ${rankBadge(leaderboards, key, manager)}
      </article>
    `;
  }

  function finishClass(finish) {
    if (finish === "Champion") return "is-gold";
    if (finish === "Shit King") return "is-brown";
    return "";
  }

  function renderBubbles() {
    bubbleGrid.innerHTML = managers.map((manager) => {
      const profile = buildProfile(manager);
      return `
        <button class="manager-bubble" type="button" data-manager="${escapeHtml(manager)}" style="${managerStyle(manager)}" aria-label="Open ${escapeHtml(manager)} database">
          <span>${escapeHtml(profile.initials)}</span>
          <strong>${escapeHtml(manager.split(" ")[0])}</strong>
        </button>
      `;
    }).join("");
  }

  function renderProfile(manager) {
    const profile = buildProfile(manager);
    const leaderboards = buildLeaderboards();
    databaseEl.setAttribute("style", managerStyle(manager));
    const completedSeasonCards = profile.seasons.filter((season) => Number(season.season) < 2026);
    const seasonCards = completedSeasonCards.map((season) => `
      <article class="manager-season-card">
        <span>${season.season}</span>
        <strong class="${finishClass(season.finalFinish)}">${escapeHtml(season.finalFinish)}</strong>
        <dl>
          <div><dt>Regular</dt><dd>${season.regularWins}-${season.regularLosses}, ${season.regularFinish}</dd></div>
          <div><dt>Playoffs</dt><dd>${season.playoffWins}-${season.playoffLosses}</dd></div>
          <div><dt>Avg</dt><dd>${pts(season.average)}</dd></div>
          <div><dt>Point Differential</dt><dd>${season.pf >= season.pa ? "+" : "-"}${pts(Math.abs(season.pf - season.pa))}</dd></div>
        </dl>
      </article>
    `).join("");

    databaseEl.innerHTML = `
      <article class="manager-profile-card" id="${slug(manager)}">
        <header class="manager-profile-head">
          <span class="manager-profile-avatar">${escapeHtml(profile.initials)}</span>
          <div>
            <p class="eyebrow">Manager database</p>
            <h2>${escapeHtml(profile.manager)}</h2>
          </div>
          <button class="share-capture-button manager-profile-share" type="button" data-share-capture data-share-title="${escapeHtml(profile.manager)} - Manager Database">Share</button>
        </header>
        <p class="manager-rank-hint">Regular-season stats · Click Rank for full standings</p>
        <section class="manager-stat-strip" aria-label="${escapeHtml(manager)} all-time stats">
          ${statCard("All-time record", `${profile.wins}-${profile.losses}`, leaderboards, "record", manager)}
          ${statCard("Average score", pts(profile.average), leaderboards, "average", manager)}
          ${statCard("Average points against", pts(profile.games ? profile.pa / profile.games : 0), leaderboards, "avgPa", manager)}
          ${statCard("Points for", pts(profile.pf), leaderboards, "pf", manager)}
          ${statCard("Points against", pts(profile.pa), leaderboards, "pa", manager)}
          ${statCard("Point difference", `${profile.pf >= profile.pa ? "+" : "-"}${pts(Math.abs(profile.pf - profile.pa))}`, leaderboards, "pointDiff", manager)}
          ${statCard("Playoff record", profile.playoffRecord, leaderboards, "playoff", manager)}
          ${statCard("Average standings position", fmt(leaderboards.averagePosition.rows.find((row) => row.manager === manager)?.value), leaderboards, "averagePosition", manager)}
        </section>

        <section class="manager-high-low" aria-label="${escapeHtml(manager)} best and worst games">
          <article class="manager-stat-card">
            <span class="manager-stat-owner" data-share-only>${escapeHtml(manager)}</span>
            <button class="share-capture-button manager-stat-share" type="button" data-share-capture data-share-title="${escapeHtml(manager)} - Highest score">Share</button>
            <span>Highest score</span>
            <strong>${pts(profile.high?.points)}</strong>
            ${rankBadge(leaderboards, "high", manager)}
            <p>${escapeHtml(gameLine(profile.high))}</p>
          </article>
          <article class="manager-stat-card">
            <span class="manager-stat-owner" data-share-only>${escapeHtml(manager)}</span>
            <button class="share-capture-button manager-stat-share" type="button" data-share-capture data-share-title="${escapeHtml(manager)} - Lowest score">Share</button>
            <span>Lowest score</span>
            <strong>${pts(profile.low?.points)}</strong>
            ${rankBadge(leaderboards, "low", manager)}
            <p>${escapeHtml(gameLine(profile.low))}</p>
          </article>
        </section>

        <div class="manager-section-divider" aria-hidden="true"></div>

        <section class="manager-season-grid" aria-label="${escapeHtml(manager)} season history">
          ${seasonCards}
        </section>
      </article>
    `;

    document.querySelectorAll(".manager-bubble").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.manager === manager);
    });
  }

  function showLeaderboard(key, activeManager) {
    const board = buildLeaderboards()[key];
    if (!board) return;
    let popover = document.querySelector("#manager-rank-popover");
    if (!popover) {
      popover = document.createElement("aside");
      popover.id = "manager-rank-popover";
      popover.className = "manager-rank-popover";
      document.body.appendChild(popover);
    }
    popover.innerHTML = `
      <div class="manager-rank-dialog" role="dialog" aria-modal="true" aria-label="${escapeHtml(board.title)} standings">
        <button class="manager-rank-close" type="button" aria-label="Close stat standings">×</button>
        <button class="share-capture-button" type="button" data-share-capture data-share-title="Waxball - ${escapeHtml(board.title)}">Share</button>
        <p class="eyebrow">League Rank</p>
        <h3>${escapeHtml(board.title)}</h3>
        ${board.note ? `<p class="manager-rank-note">${escapeHtml(board.note)}</p>` : ""}
        <ol class="manager-rank-list">
          ${board.rows.map((row) => `
            <li
              class="${row.manager === activeManager ? "is-active" : ""}"
              style="${managerStyle(row.manager)}"
              data-manager-profile="${escapeHtml(row.manager)}"
              role="button"
              tabindex="0"
              aria-label="Open ${escapeHtml(row.manager)} database"
            >
              <small class="rank-line-title" data-share-only>${escapeHtml(board.title)}</small>
              <span>#${row.rank}</span>
              <strong>${escapeHtml(row.manager)}</strong>
              <em>${escapeHtml(row.display)}</em>
              <button class="share-capture-button rank-line-share" type="button" data-share-capture data-share-title="${escapeHtml(row.manager)} - ${escapeHtml(board.title)}">Share</button>
            </li>
          `).join("")}
        </ol>
      </div>
    `;
    popover.removeAttribute("hidden");
  }

  function openManager(manager, shouldScroll = true) {
    if (!managers.includes(manager)) return;
    renderProfile(manager);
    history.replaceState(null, "", `#${slug(manager)}`);
    if (shouldScroll) databaseEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function refreshCompletedMatchups() {
    const activeManager = document.querySelector(".manager-bubble.is-active")?.dataset.manager || "";
    const currentMatchups = await loadCompletedSleeperMatchups();
    matchups = mergeMatchups(data.matchups || [], CURRENT_SEASON_FALLBACK_MATCHUPS, currentMatchups);
    regularFinishMaps = seasonStandingMaps();
    if (activeManager && managers.includes(activeManager)) renderProfile(activeManager);
  }

  async function loadCompletedSleeperMatchups() {
    try {
      const [league, state, rosters, users, winners, losers] = await Promise.all([
        fetchJson(`/league/${CURRENT_LEAGUE_ID}`),
        fetchJson("/state/nfl"),
        fetchJson(`/league/${CURRENT_LEAGUE_ID}/rosters`),
        fetchJson(`/league/${CURRENT_LEAGUE_ID}/users`),
        fetchOptionalJson(`/league/${CURRENT_LEAGUE_ID}/winners_bracket`, []),
        fetchOptionalJson(`/league/${CURRENT_LEAGUE_ID}/losers_bracket`, []),
      ]);
      const brackets = [{ games: winners, toiletBowl: false }, { games: losers, toiletBowl: true }];
      const completedThrough = completedThroughWeek(league, state);
      const displayedWeek = Number(state?.display_week || state?.week || league?.settings?.leg || 1);
      const playoffStart = Number(league.settings?.playoff_week_start);
      const showTuesdayWeek = isTuesdayRefresh() && (!playoffStart || displayedWeek < playoffStart);
      const fetchThrough = Math.max(completedThrough, showTuesdayWeek ? displayedWeek : 0);
      if (fetchThrough < 1) return [];
      const weeks = Array.from({ length: Math.min(fetchThrough, 18) }, (_, index) => index + 1);
      const weekMatchups = await Promise.all(
        weeks.map(async (week) => [week, await fetchOptionalJson(`/league/${CURRENT_LEAGUE_ID}/matchups/${week}`, [])]),
      );
      const matchupsByWeek = Object.fromEntries(weekMatchups);
      return weeks.flatMap((week) => sleeperWeekToGames(league, rosters, users, week, matchupsByWeek, brackets));
    } catch (error) {
      return [];
    }
  }

  async function fetchJson(path) {
    const response = await fetch(`${API_BASE}${path}`, { cache: "no-store" });
    if (!response.ok) throw new Error(`Sleeper returned ${response.status} for ${path}.`);
    return response.json();
  }

  async function fetchOptionalJson(path, fallback) {
    try {
      return await fetchJson(path);
    } catch {
      return fallback;
    }
  }

  function isTuesdayRefresh() {
    const local = new Date(Date.now() - 3 * 60 * 60 * 1000);
    const weekday = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short" }).format(local);
    return weekday === "Tue";
  }

  function completedThroughWeek(league, state) {
    const lastScoredWeek = Number(league.settings?.last_scored_leg);
    if (league.status === "complete") return lastScoredWeek || Number(league.settings?.leg || 18);
    const playoffStart = Number(league.settings?.playoff_week_start);
    if (playoffStart && lastScoredWeek >= playoffStart - 1) return lastScoredWeek;
    const previousWeek = Number(state?.previous_week || 0);
    const stateWeek = Number(state?.display_week || state?.week || 1);
    const leagueWeek = Number(league?.settings?.leg || stateWeek || 1);
    return Math.max(0, Math.min(18, Math.max(previousWeek, Math.min(stateWeek, leagueWeek) - 1)));
  }

  function sleeperWeekToGames(league, rosters, users, week, matchupsByWeek, brackets) {
    return scoredPairs(league, week, matchupsByWeek, brackets)
      .map(({ pair: [left, right], stage }) => {
        const leftRoster = rosters.find((roster) => roster.roster_id === left.roster_id);
        const rightRoster = rosters.find((roster) => roster.roster_id === right.roster_id);
        return {
          id: `${league.season || 2026}-w${week}-m${left.matchup_id || left.roster_id}`,
          season: Number(league.season || 2026),
          week,
          stage,
          managers: [ownerName(leftRoster, users), ownerName(rightRoster, users)],
          teams: [ownerTeamName(leftRoster, users), ownerTeamName(rightRoster, users)],
          scores: [matchupScore(left), matchupScore(right)],
        };
      })
      .filter((game) => game.managers.every(Boolean) && game.scores.some((score) => score > 0));
  }

  function ownerName(roster, users) {
    const user = users.find((candidate) => candidate.user_id === roster?.owner_id);
    return canonicalManagerName(user);
  }

  function ownerTeamName(roster, users) {
    const user = users.find((candidate) => candidate.user_id === roster?.owner_id);
    return teamName(user);
  }

  function matchupScore(matchup) {
    return Number(matchup?.custom_points ?? matchup?.points ?? 0);
  }

  function mergeMatchups(...groups) {
    const merged = new Map();
    groups.flat().forEach((game) => {
      const key = gameKey(game);
      if (key) merged.set(key, game);
    });
    return [...merged.values()].filter((game) => !isPlacementGame(game));
  }

  function gameKey(game) {
    const gameManagers = game?.managers || [];
    if (!game || gameManagers.length < 2) return "";
    return [
      Number(game.season || 0),
      Number(game.week || 0),
      ...gameManagers.map((manager) => String(manager || "").trim()).sort(),
    ].join("||");
  }

  renderBubbles();
  const hashManager = managers.find((manager) => slug(manager) === location.hash.slice(1));
  if (hashManager) renderProfile(hashManager);
  refreshCompletedMatchups();
  window.setInterval(refreshCompletedMatchups, REFRESH_MS);

  bubbleGrid.addEventListener("click", (event) => {
    const button = event.target.closest(".manager-bubble");
    if (!button) return;
    openManager(button.dataset.manager);
  });

  databaseEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-rank-key]");
    if (!button) return;
    const active = document.querySelector(".manager-bubble.is-active")?.dataset.manager || managers[0];
    showLeaderboard(button.dataset.rankKey, active);
  });

  document.addEventListener("click", (event) => {
    const popover = document.querySelector("#manager-rank-popover");
    if (!popover || popover.hasAttribute("hidden")) return;
    const managerPanel = event.target.closest("[data-manager-profile]");
    if (managerPanel) {
      popover.setAttribute("hidden", "");
      openManager(managerPanel.dataset.managerProfile);
      return;
    }
    if (event.target.closest(".manager-rank-close") || event.target === popover) {
      popover.setAttribute("hidden", "");
    }
  });

  document.addEventListener("keydown", (event) => {
    const popover = document.querySelector("#manager-rank-popover");
    if (!popover || popover.hasAttribute("hidden")) return;
    const managerPanel = event.target.closest("[data-manager-profile]");
    if (!managerPanel || !["Enter", " "].includes(event.key)) return;
    event.preventDefault();
    popover.setAttribute("hidden", "");
    openManager(managerPanel.dataset.managerProfile);
  });
})();
