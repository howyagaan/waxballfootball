(() => {
  function isPlacementGame(game) {
    const stage = String(game.stage || "");
    // The ESPN archive labels the two 2024 consolation placement games simply "Toilet Bowl".
    const espnPlacement = Number(game.season) === 2024 && Number(game.week) === 16 && stage === "Toilet Bowl";
    return espnPlacement || /placement|\b\d+(?:st|nd|rd|th)[ -]place\b/i.test(stage);
  }

  function pairKey(first, second) {
    return [Number(first), Number(second)].sort((a, b) => a - b).join(":");
  }

  function competitivePostseasonByPair(playoffStart, week, brackets, matchupsByWeek) {
    const stages = new Map();
    const round = week - playoffStart + 1;
    for (const { games, toiletBowl } of brackets) {
      const gamesById = new Map(games.map((game) => [Number(game.m), game]));

      function rosterInSlot(game, slot) {
        if (Number(game[slot]) > 0) return Number(game[slot]);
        const source = game[`${slot}_from`] || game[slot];
        const outcome = source?.w != null ? "w" : "l";
        const previous = gamesById.get(Number(source?.[outcome]));
        if (!previous || Number(previous.r) >= Number(game.r)) return 0;
        if (Number(previous[outcome]) > 0) return Number(previous[outcome]);

        // Scores can be finalized before Sleeper fills in the following week's bracket.
        const previousWeek = playoffStart + Number(previous.r) - 1;
        const rows = matchupsByWeek[previousWeek] || [];
        const entrants = ["t1", "t2"].map((side) => rosterInSlot(previous, side));
        const [first, second] = entrants.map((id) => rows.find((row) => Number(row.roster_id) === id));
        if (!first || !second || Number(first.matchup_id) <= 0 || first.matchup_id !== second.matchup_id) return 0;
        const margin = Number(first.custom_points ?? first.points) - Number(second.custom_points ?? second.points);
        if (!Number.isFinite(margin) || Math.abs(margin) < .005) return 0;
        // Sleeper advances the lower score as the bracket winner in the Toilet Bowl.
        const higherAdvances = toiletBowl ? outcome === "l" : outcome === "w";
        return (margin > 0) === higherAdvances ? entrants[0] : entrants[1];
      }

      for (const game of games) {
        if (Number(game.r) !== round || Number(game.p) > 1) continue;
        const first = rosterInSlot(game, "t1");
        const second = rosterInSlot(game, "t2");
        if (!first || !second || first === second) continue;
        const stage = Number(game.p) === 1
          ? (toiletBowl ? "Toilet Bowl final" : "Championship")
          : (toiletBowl ? "Toilet Bowl" : "Playoffs");
        stages.set(pairKey(first, second), stage);
      }
    }
    return stages;
  }

  function scoredPairs(league, week, matchupsByWeek, brackets) {
    const playoffStart = Number(league.settings?.playoff_week_start);
    const postseason = playoffStart > 0 && week >= playoffStart;
    const stages = postseason ? competitivePostseasonByPair(playoffStart, week, brackets, matchupsByWeek) : null;
    const pairs = new Map();
    for (const row of matchupsByWeek[week] || []) {
      const id = Number(row.matchup_id);
      if (!(id > 0)) continue;
      if (!pairs.has(id)) pairs.set(id, []);
      pairs.get(id).push(row);
    }

    return [...pairs.values()].flatMap((pair) => {
      const [first, second] = pair;
      if (pair.length !== 2 || Number(first.roster_id) === Number(second.roster_id)) return [];
      const stage = postseason ? stages.get(pairKey(first.roster_id, second.roster_id)) : "Regular season";
      return stage ? [{ pair, stage }] : [];
    });
  }

  window.waxballCompetitiveMatchups = { isPlacementGame, scoredPairs };
})();
