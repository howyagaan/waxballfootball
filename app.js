const API_BASE = "https://api.sleeper.app/v1";
const PERMANENT_LINKED_LEAGUES = [
  { id: "nic-redzone-remix", waxManager: "Nic Hamilton", leagueId: "1400270350368923648", rosterId: 2, displayName: "Redzone Remix" },
];
const CURRENT_LEAGUE_ID = "1312219624808419328";
const ARCHIVE_2025_LEAGUE_ID = "1253094778665439232";
const ARCHIVE_2025_DRAFT_ID = "1253094779571421184";
const AUTO_REFRESH_MS = 60000;
const REMOVED_LINKED_LEAGUES_STORAGE_KEY = "waxball-removed-linked-leagues";
const WEEKS = Array.from({ length: 18 }, (_, index) => index + 1);
const PAGE = document.body.dataset.page || "current";
const EASTERN_TIME_ZONE = "America/New_York";
const TIME_ZONE_LABELS = {
  "America/New_York": "ET",
  "America/Detroit": "ET",
  "America/Indiana/Indianapolis": "ET",
  "America/Kentucky/Louisville": "ET",
  "America/Chicago": "CT",
  "America/Mexico_City": "CT",
  "America/Monterrey": "CT",
  "America/Winnipeg": "CT",
  "America/Denver": "MT",
  "America/Phoenix": "MT",
  "America/Edmonton": "MT",
  "America/Mazatlan": "MT",
  "America/Los_Angeles": "PT",
  "America/Tijuana": "PT",
  "America/Vancouver": "PT",
};
const DRAFT_DAY = "2026-09-05T18:00:00-04:00";
const FIRST_2026_KICKOFF = "2026-09-09T20:20:00-04:00";
const WAXBALL_AVATAR_SRC = "https://sleepercdn.com/avatars/thumbs/d67df8318914ca45733a411d66cbc8dd";
const SLEEPER_MATCHDAY_SCHEDULE = {
  "2026-1": [
    ["2026-w1-20260909-ne-sea", "2026-09-09T20:20:00-04:00", "NE", "SEA", "NBC"],
    ["2026-w1-20260910-sf-lar", "2026-09-10T20:35:00-04:00", "SF", "LAR", "Netflix"],
    ["2026-w1-20260913-chi-car", "2026-09-13T13:00:00-04:00", "CHI", "CAR", "FOX"],
    ["2026-w1-20260913-tb-cin", "2026-09-13T13:00:00-04:00", "TB", "CIN", "FOX"],
    ["2026-w1-20260913-bal-ind", "2026-09-13T13:00:00-04:00", "BAL", "IND", "CBS"],
    ["2026-w1-20260913-buf-hou", "2026-09-13T13:00:00-04:00", "BUF", "HOU", "CBS"],
    ["2026-w1-20260913-no-det", "2026-09-13T13:00:00-04:00", "NO", "DET", "FOX"],
    ["2026-w1-20260913-nyj-ten", "2026-09-13T13:00:00-04:00", "NYJ", "TEN", "CBS"],
    ["2026-w1-20260913-atl-pit", "2026-09-13T13:00:00-04:00", "ATL", "PIT", "FOX"],
    ["2026-w1-20260913-cle-jax", "2026-09-13T13:00:00-04:00", "CLE", "JAX", "CBS"],
    ["2026-w1-20260913-ari-lac", "2026-09-13T16:25:00-04:00", "ARI", "LAC", "CBS"],
    ["2026-w1-20260913-gb-min", "2026-09-13T16:25:00-04:00", "GB", "MIN", "CBS"],
    ["2026-w1-20260913-mia-lv", "2026-09-13T16:25:00-04:00", "MIA", "LV", "FOX"],
    ["2026-w1-20260913-was-phi", "2026-09-13T16:25:00-04:00", "WAS", "PHI", "FOX"],
    ["2026-w1-20260913-dal-nyg", "2026-09-13T20:20:00-04:00", "DAL", "NYG", "NBC"],
    ["2026-w1-20260914-den-kc", "2026-09-14T20:15:00-04:00", "DEN", "KC", "ESPN"]
  ],
  "2026-2": [
    ["2026-w2-20260917-det-buf", "2026-09-17T20:15:00-04:00", "DET", "BUF", "Prime Video"],
    ["2026-w2-20260920-min-chi", "2026-09-20T13:00:00-04:00", "MIN", "CHI", "FOX"],
    ["2026-w2-20260920-phi-ten", "2026-09-20T13:00:00-04:00", "PHI", "TEN", "FOX"],
    ["2026-w2-20260920-gb-nyj", "2026-09-20T13:00:00-04:00", "GB", "NYJ", "FOX"],
    ["2026-w2-20260920-car-atl", "2026-09-20T13:00:00-04:00", "CAR", "ATL", "FOX"],
    ["2026-w2-20260920-no-bal", "2026-09-20T13:00:00-04:00", "NO", "BAL", "CBS"],
    ["2026-w2-20260920-cin-hou", "2026-09-20T13:00:00-04:00", "CIN", "HOU", "CBS"],
    ["2026-w2-20260920-cle-tb", "2026-09-20T13:00:00-04:00", "CLE", "TB", "CBS"],
    ["2026-w2-20260920-pit-ne", "2026-09-20T13:00:00-04:00", "PIT", "NE", "CBS"],
    ["2026-w2-20260920-lv-lac", "2026-09-20T16:05:00-04:00", "LV", "LAC", "CBS"],
    ["2026-w2-20260920-jax-den", "2026-09-20T16:05:00-04:00", "JAX", "DEN", "CBS"],
    ["2026-w2-20260920-was-dal", "2026-09-20T16:25:00-04:00", "WAS", "DAL", "FOX"],
    ["2026-w2-20260920-sea-ari", "2026-09-20T16:25:00-04:00", "SEA", "ARI", "FOX"],
    ["2026-w2-20260920-mia-sf", "2026-09-20T16:25:00-04:00", "MIA", "SF", "FOX"],
    ["2026-w2-20260920-ind-kc", "2026-09-20T20:20:00-04:00", "IND", "KC", "NBC"],
    ["2026-w2-20260921-nyg-lar", "2026-09-21T20:15:00-04:00", "NYG", "LAR", "ESPN"]
  ],
  "2026-3": [
    ["2026-w3-20260924-atl-gb", "2026-09-24T20:15:00-04:00", "ATL", "GB", "Prime Video"],
    ["2026-w3-20260927-kc-mia", "2026-09-27T13:00:00-04:00", "KC", "MIA", "CBS"],
    ["2026-w3-20260927-hou-ind", "2026-09-27T13:00:00-04:00", "HOU", "IND", "CBS"],
    ["2026-w3-20260927-ten-nyg", "2026-09-27T13:00:00-04:00", "TEN", "NYG", "CBS"],
    ["2026-w3-20260927-ne-jax", "2026-09-27T13:00:00-04:00", "NE", "JAX", "CBS"],
    ["2026-w3-20260927-cin-pit", "2026-09-27T13:00:00-04:00", "CIN", "PIT", "CBS"],
    ["2026-w3-20260927-car-cle", "2026-09-27T13:00:00-04:00", "CAR", "CLE", "FOX"],
    ["2026-w3-20260927-nyj-det", "2026-09-27T13:00:00-04:00", "NYJ", "DET", "FOX"],
    ["2026-w3-20260927-sea-was", "2026-09-27T13:00:00-04:00", "SEA", "WAS", "FOX"],
    ["2026-w3-20260927-lac-buf", "2026-09-27T13:00:00-04:00", "LAC", "BUF", "FOX"],
    ["2026-w3-20260927-min-tb", "2026-09-27T16:05:00-04:00", "MIN", "TB", "FOX"],
    ["2026-w3-20260927-ari-sf", "2026-09-27T16:05:00-04:00", "ARI", "SF", "FOX"],
    ["2026-w3-20260927-bal-dal", "2026-09-27T16:25:00-04:00", "BAL", "DAL", "CBS"],
    ["2026-w3-20260927-lv-no", "2026-09-27T16:25:00-04:00", "LV", "NO", "CBS"],
    ["2026-w3-20260927-lar-den", "2026-09-27T20:20:00-04:00", "LAR", "DEN", "NBC"],
    ["2026-w3-20260928-phi-chi", "2026-09-28T20:15:00-04:00", "PHI", "CHI", "ESPN"]
  ],
  "2026-4": [
    ["2026-w4-20261001-pit-cle", "2026-10-01T20:15:00-04:00", "PIT", "CLE", "Prime Video"],
    ["2026-w4-20261004-ind-was", "2026-10-04T09:30:00-04:00", "IND", "WAS", "NFL Network"],
    ["2026-w4-20261004-ten-bal", "2026-10-04T13:00:00-04:00", "TEN", "BAL", "CBS"],
    ["2026-w4-20261004-ari-nyg", "2026-10-04T13:00:00-04:00", "ARI", "NYG", "CBS"],
    ["2026-w4-20261004-jax-cin", "2026-10-04T13:00:00-04:00", "JAX", "CIN", "CBS"],
    ["2026-w4-20261004-ne-buf", "2026-10-04T13:00:00-04:00", "NE", "BUF", "CBS"],
    ["2026-w4-20261004-dal-hou", "2026-10-04T13:00:00-04:00", "DAL", "HOU", "FOX"],
    ["2026-w4-20261004-lar-phi", "2026-10-04T13:00:00-04:00", "LAR", "PHI", "FOX"],
    ["2026-w4-20261004-gb-tb", "2026-10-04T13:00:00-04:00", "GB", "TB", "FOX"],
    ["2026-w4-20261004-nyj-chi", "2026-10-04T13:00:00-04:00", "NYJ", "CHI", "FOX"],
    ["2026-w4-20261004-mia-min", "2026-10-04T16:05:00-04:00", "MIA", "MIN", "FOX"],
    ["2026-w4-20261004-den-sf", "2026-10-04T16:25:00-04:00", "DEN", "SF", "CBS"],
    ["2026-w4-20261004-lac-sea", "2026-10-04T16:25:00-04:00", "LAC", "SEA", "CBS"],
    ["2026-w4-20261004-kc-lv", "2026-10-04T16:25:00-04:00", "KC", "LV", "CBS"],
    ["2026-w4-20261004-det-car", "2026-10-04T20:20:00-04:00", "DET", "CAR", "NBC"],
    ["2026-w4-20261005-atl-no", "2026-10-05T20:15:00-04:00", "ATL", "NO", "ESPN"]
  ],
  "2026-5": [
    ["2026-w5-20261008-tb-dal", "2026-10-08T20:15:00-04:00", "TB", "DAL", "Prime Video"],
    ["2026-w5-20261011-phi-jax", "2026-10-11T09:30:00-04:00", "PHI", "JAX", "NFL Network"],
    ["2026-w5-20261011-lv-ne", "2026-10-11T13:00:00-04:00", "LV", "NE", "CBS"],
    ["2026-w5-20261011-hou-ten", "2026-10-11T13:00:00-04:00", "HOU", "TEN", "CBS"],
    ["2026-w5-20261011-cle-nyj", "2026-10-11T13:00:00-04:00", "CLE", "NYJ", "CBS"],
    ["2026-w5-20261011-ind-pit", "2026-10-11T13:00:00-04:00", "IND", "PIT", "CBS"],
    ["2026-w5-20261011-cin-mia", "2026-10-11T13:00:00-04:00", "CIN", "MIA", "FOX"],
    ["2026-w5-20261011-min-no", "2026-10-11T13:00:00-04:00", "MIN", "NO", "FOX"],
    ["2026-w5-20261011-nyg-was", "2026-10-11T13:00:00-04:00", "NYG", "WAS", "FOX"],
    ["2026-w5-20261011-den-lac", "2026-10-11T16:05:00-04:00", "DEN", "LAC", "CBS"],
    ["2026-w5-20261011-chi-gb", "2026-10-11T16:25:00-04:00", "CHI", "GB", "FOX"],
    ["2026-w5-20261011-det-ari", "2026-10-11T16:25:00-04:00", "DET", "ARI", "FOX"],
    ["2026-w5-20261011-sf-sea", "2026-10-11T16:25:00-04:00", "SF", "SEA", "FOX"],
    ["2026-w5-20261011-bal-atl", "2026-10-11T20:20:00-04:00", "BAL", "ATL", "NBC"],
    ["2026-w5-20261012-buf-lar", "2026-10-12T20:15:00-04:00", "BUF", "LAR", "ESPN"]
  ],
  "2026-6": [
    ["2026-w6-20261015-sea-den", "2026-10-15T20:15:00-04:00", "SEA", "DEN", "Prime Video"],
    ["2026-w6-20261018-hou-jax", "2026-10-18T09:30:00-04:00", "HOU", "JAX", "NFL Network"],
    ["2026-w6-20261018-nyj-ne", "2026-10-18T13:00:00-04:00", "NYJ", "NE", "CBS"],
    ["2026-w6-20261018-pit-tb", "2026-10-18T13:00:00-04:00", "PIT", "TB", "CBS"],
    ["2026-w6-20261018-car-phi", "2026-10-18T13:00:00-04:00", "CAR", "PHI", "CBS"],
    ["2026-w6-20261018-chi-atl", "2026-10-18T13:00:00-04:00", "CHI", "ATL", "FOX"],
    ["2026-w6-20261018-ten-ind", "2026-10-18T13:00:00-04:00", "TEN", "IND", "FOX"],
    ["2026-w6-20261018-no-nyg", "2026-10-18T13:00:00-04:00", "NO", "NYG", "FOX"],
    ["2026-w6-20261018-bal-cle", "2026-10-18T13:00:00-04:00", "BAL", "CLE", "FOX"],
    ["2026-w6-20261018-ari-lar", "2026-10-18T16:05:00-04:00", "ARI", "LAR", "FOX"],
    ["2026-w6-20261018-lac-kc", "2026-10-18T16:25:00-04:00", "LAC", "KC", "CBS"],
    ["2026-w6-20261018-buf-lv", "2026-10-18T16:25:00-04:00", "BUF", "LV", "CBS"],
    ["2026-w6-20261018-dal-gb", "2026-10-18T20:20:00-04:00", "DAL", "GB", "NBC"],
    ["2026-w6-20261019-was-sf", "2026-10-19T20:15:00-04:00", "WAS", "SF", "ESPN"]
  ],
  "2026-7": [
    ["2026-w7-20261022-ne-chi", "2026-10-22T20:15:00-04:00", "NE", "CHI", "Prime Video"],
    ["2026-w7-20261025-pit-no", "2026-10-25T09:30:00-04:00", "PIT", "NO", "NFL Network"],
    ["2026-w7-20261025-cle-ten", "2026-10-25T13:00:00-04:00", "CLE", "TEN", "CBS"],
    ["2026-w7-20261025-mia-nyj", "2026-10-25T13:00:00-04:00", "MIA", "NYJ", "CBS"],
    ["2026-w7-20261025-ind-min", "2026-10-25T13:00:00-04:00", "IND", "MIN", "CBS"],
    ["2026-w7-20261025-cin-bal", "2026-10-25T13:00:00-04:00", "CIN", "BAL", "CBS"],
    ["2026-w7-20261025-nyg-hou", "2026-10-25T13:00:00-04:00", "NYG", "HOU", "FOX"],
    ["2026-w7-20261025-tb-car", "2026-10-25T13:00:00-04:00", "TB", "CAR", "FOX"],
    ["2026-w7-20261025-sf-atl", "2026-10-25T13:00:00-04:00", "SF", "ATL", "FOX"],
    ["2026-w7-20261025-den-ari", "2026-10-25T16:05:00-04:00", "DEN", "ARI", "CBS"],
    ["2026-w7-20261025-lar-lv", "2026-10-25T16:25:00-04:00", "LAR", "LV", "FOX"],
    ["2026-w7-20261025-gb-det", "2026-10-25T16:25:00-04:00", "GB", "DET", "FOX"],
    ["2026-w7-20261025-kc-sea", "2026-10-25T20:20:00-04:00", "KC", "SEA", "NBC"],
    ["2026-w7-20261026-dal-phi", "2026-10-26T20:15:00-04:00", "DAL", "PHI", "ESPN"]
  ],
  "2026-8": [
    ["2026-w8-20261029-car-gb", "2026-10-29T20:15:00-04:00", "CAR", "GB", "Prime Video"],
    ["2026-w8-20261101-ten-cin", "2026-11-01T13:00:00-05:00", "TEN", "CIN", "CBS"],
    ["2026-w8-20261101-ind-jax", "2026-11-01T13:00:00-05:00", "IND", "JAX", "CBS"],
    ["2026-w8-20261101-cle-pit", "2026-11-01T13:00:00-05:00", "CLE", "PIT", "CBS"],
    ["2026-w8-20261101-bal-buf", "2026-11-01T13:00:00-05:00", "BAL", "BUF", "CBS"],
    ["2026-w8-20261101-atl-tb", "2026-11-01T13:00:00-05:00", "ATL", "TB", "FOX"],
    ["2026-w8-20261101-min-det", "2026-11-01T13:00:00-05:00", "MIN", "DET", "FOX"],
    ["2026-w8-20261101-ari-dal", "2026-11-01T13:00:00-05:00", "ARI", "DAL", "FOX"],
    ["2026-w8-20261101-lv-nyj", "2026-11-01T13:00:00-05:00", "LV", "NYJ", "FOX"],
    ["2026-w8-20261101-lac-lar", "2026-11-01T16:05:00-05:00", "LAC", "LAR", "FOX"],
    ["2026-w8-20261101-kc-den", "2026-11-01T16:25:00-05:00", "KC", "DEN", "CBS"],
    ["2026-w8-20261101-ne-mia", "2026-11-01T16:25:00-05:00", "NE", "MIA", "CBS"],
    ["2026-w8-20261101-phi-was", "2026-11-01T20:20:00-05:00", "PHI", "WAS", "NBC"],
    ["2026-w8-20261102-chi-sea", "2026-11-02T20:15:00-05:00", "CHI", "SEA", "ESPN"]
  ],
  "2026-9": [
    ["2026-w9-20261105-jax-bal", "2026-11-05T20:15:00-05:00", "JAX", "BAL", "Prime Video"],
    ["2026-w9-20261108-cin-atl", "2026-11-08T09:30:00-05:00", "CIN", "ATL", "NFL Network"],
    ["2026-w9-20261108-nyj-kc", "2026-11-08T13:00:00-05:00", "NYJ", "KC", "CBS"],
    ["2026-w9-20261108-cle-no", "2026-11-08T13:00:00-05:00", "CLE", "NO", "CBS"],
    ["2026-w9-20261108-den-car", "2026-11-08T13:00:00-05:00", "DEN", "CAR", "CBS"],
    ["2026-w9-20261108-dal-ind", "2026-11-08T13:00:00-05:00", "DAL", "IND", "FOX"],
    ["2026-w9-20261108-det-mia", "2026-11-08T13:00:00-05:00", "DET", "MIA", "FOX"],
    ["2026-w9-20261108-nyg-phi", "2026-11-08T13:00:00-05:00", "NYG", "PHI", "FOX"],
    ["2026-w9-20261108-lar-was", "2026-11-08T13:00:00-05:00", "LAR", "WAS", "FOX"],
    ["2026-w9-20261108-lv-sf", "2026-11-08T16:05:00-05:00", "LV", "SF", "CBS"],
    ["2026-w9-20261108-hou-lac", "2026-11-08T16:05:00-05:00", "HOU", "LAC", "CBS"],
    ["2026-w9-20261108-ari-sea", "2026-11-08T16:25:00-05:00", "ARI", "SEA", "FOX"],
    ["2026-w9-20261108-gb-ne", "2026-11-08T16:25:00-05:00", "GB", "NE", "FOX"],
    ["2026-w9-20261108-tb-chi", "2026-11-08T20:20:00-05:00", "TB", "CHI", "NBC"],
    ["2026-w9-20261109-buf-min", "2026-11-09T20:15:00-05:00", "BUF", "MIN", "ESPN"]
  ],
  "2026-10": [
    ["2026-w10-20261112-was-nyg", "2026-11-12T20:15:00-05:00", "WAS", "NYG", "Prime Video"],
    ["2026-w10-20261115-ne-det", "2026-11-15T09:30:00-05:00", "NE", "DET", "FOX"],
    ["2026-w10-20261115-buf-nyj", "2026-11-15T13:00:00-05:00", "BUF", "NYJ", "CBS"],
    ["2026-w10-20261115-mia-ind", "2026-11-15T13:00:00-05:00", "MIA", "IND", "CBS"],
    ["2026-w10-20261115-kc-atl", "2026-11-15T13:00:00-05:00", "KC", "ATL", "CBS"],
    ["2026-w10-20261115-min-gb", "2026-11-15T13:00:00-05:00", "MIN", "GB", "FOX"],
    ["2026-w10-20261115-jax-ten", "2026-11-15T13:00:00-05:00", "JAX", "TEN", "FOX"],
    ["2026-w10-20261115-hou-cle", "2026-11-15T13:00:00-05:00", "HOU", "CLE", "FOX"],
    ["2026-w10-20261115-car-no", "2026-11-15T13:00:00-05:00", "CAR", "NO", "FOX"],
    ["2026-w10-20261115-lar-ari", "2026-11-15T16:05:00-05:00", "LAR", "ARI", "CBS"],
    ["2026-w10-20261115-sea-lv", "2026-11-15T16:05:00-05:00", "SEA", "LV", "CBS"],
    ["2026-w10-20261115-sf-dal", "2026-11-15T16:25:00-05:00", "SF", "DAL", "FOX"],
    ["2026-w10-20261115-pit-cin", "2026-11-15T20:20:00-05:00", "PIT", "CIN", "NBC"],
    ["2026-w10-20261116-lac-bal", "2026-11-16T20:15:00-05:00", "LAC", "BAL", "ESPN"]
  ],
  "2026-11": [
    ["2026-w11-20261119-ind-hou", "2026-11-19T20:15:00-05:00", "IND", "HOU", "Prime Video"],
    ["2026-w11-20261122-ari-kc", "2026-11-22T13:00:00-05:00", "ARI", "KC", "CBS"],
    ["2026-w11-20261122-tb-det", "2026-11-22T13:00:00-05:00", "TB", "DET", "CBS"],
    ["2026-w11-20261122-jax-nyg", "2026-11-22T13:00:00-05:00", "JAX", "NYG", "CBS"],
    ["2026-w11-20261122-mia-buf", "2026-11-22T13:00:00-05:00", "MIA", "BUF", "FOX"],
    ["2026-w11-20261122-ten-dal", "2026-11-22T13:00:00-05:00", "TEN", "DAL", "FOX"],
    ["2026-w11-20261122-bal-car", "2026-11-22T13:00:00-05:00", "BAL", "CAR", "FOX"],
    ["2026-w11-20261122-no-chi", "2026-11-22T13:00:00-05:00", "NO", "CHI", "FOX"],
    ["2026-w11-20261122-nyj-lac", "2026-11-22T16:05:00-05:00", "NYJ", "LAC", "FOX"],
    ["2026-w11-20261122-pit-phi", "2026-11-22T16:25:00-05:00", "PIT", "PHI", "CBS"],
    ["2026-w11-20261122-lv-den", "2026-11-22T16:25:00-05:00", "LV", "DEN", "CBS"],
    ["2026-w11-20261122-min-sf", "2026-11-22T20:20:00-05:00", "MIN", "SF", "NBC"],
    ["2026-w11-20261123-cin-was", "2026-11-23T20:15:00-05:00", "CIN", "WAS", "ESPN"]
  ],
  "2026-12": [
    ["2026-w12-20261125-gb-lar", "2026-11-25T20:00:00-05:00", "GB", "LAR", "Netflix"],
    ["2026-w12-20261126-chi-det", "2026-11-26T13:00:00-05:00", "CHI", "DET", "CBS"],
    ["2026-w12-20261126-phi-dal", "2026-11-26T16:30:00-05:00", "PHI", "DAL", "FOX"],
    ["2026-w12-20261126-kc-buf", "2026-11-26T20:20:00-05:00", "KC", "BUF", "NBC"],
    ["2026-w12-20261127-den-pit", "2026-11-27T15:00:00-05:00", "DEN", "PIT", "Prime Video"],
    ["2026-w12-20261129-bal-hou", "2026-11-29T13:00:00-05:00", "BAL", "HOU", "CBS"],
    ["2026-w12-20261129-no-cin", "2026-11-29T13:00:00-05:00", "NO", "CIN", "CBS"],
    ["2026-w12-20261129-nyj-mia", "2026-11-29T13:00:00-05:00", "NYJ", "MIA", "CBS"],
    ["2026-w12-20261129-atl-min", "2026-11-29T13:00:00-05:00", "ATL", "MIN", "FOX"],
    ["2026-w12-20261129-nyg-ind", "2026-11-29T13:00:00-05:00", "NYG", "IND", "FOX"],
    ["2026-w12-20261129-ten-jax", "2026-11-29T13:00:00-05:00", "TEN", "JAX", "FOX"],
    ["2026-w12-20261129-ne-lac", "2026-11-29T16:05:00-05:00", "NE", "LAC", "CBS"],
    ["2026-w12-20261129-was-ari", "2026-11-29T16:25:00-05:00", "WAS", "ARI", "FOX"],
    ["2026-w12-20261129-sea-sf", "2026-11-29T16:25:00-05:00", "SEA", "SF", "FOX"],
    ["2026-w12-20261129-lv-cle", "2026-11-29T20:20:00-05:00", "LV", "CLE", "NBC"],
    ["2026-w12-20261130-car-tb", "2026-11-30T20:15:00-05:00", "CAR", "TB", "ESPN"]
  ],
  "2026-13": [
    ["2026-w13-20261203-kc-lar", "2026-12-03T20:15:00-05:00", "KC", "LAR", "Prime Video"],
    ["2026-w13-20261206-det-atl", "2026-12-06T13:00:00-05:00", "DET", "ATL", "CBS"],
    ["2026-w13-20261206-lac-tb", "2026-12-06T13:00:00-05:00", "LAC", "TB", "CBS"],
    ["2026-w13-20261206-was-ten", "2026-12-06T13:00:00-05:00", "WAS", "TEN", "CBS"],
    ["2026-w13-20261206-cin-cle", "2026-12-06T13:00:00-05:00", "CIN", "CLE", "CBS"],
    ["2026-w13-20261206-sf-nyg", "2026-12-06T13:00:00-05:00", "SF", "NYG", "FOX"],
    ["2026-w13-20261206-gb-no", "2026-12-06T13:00:00-05:00", "GB", "NO", "FOX"],
    ["2026-w13-20261206-jax-chi", "2026-12-06T13:00:00-05:00", "JAX", "CHI", "FOX"],
    ["2026-w13-20261206-phi-ari", "2026-12-06T16:05:00-05:00", "PHI", "ARI", "FOX"],
    ["2026-w13-20261206-mia-den", "2026-12-06T16:05:00-05:00", "MIA", "DEN", "FOX"],
    ["2026-w13-20261206-car-min", "2026-12-06T16:25:00-05:00", "CAR", "MIN", "CBS"],
    ["2026-w13-20261206-buf-ne", "2026-12-06T16:25:00-05:00", "BUF", "NE", "CBS"],
    ["2026-w13-20261206-hou-pit", "2026-12-06T20:20:00-05:00", "HOU", "PIT", "NBC"],
    ["2026-w13-20261207-dal-sea", "2026-12-07T20:15:00-05:00", "DAL", "SEA", "ESPN"]
  ],
  "2026-14": [
    ["2026-w14-20261210-min-ne", "2026-12-10T20:15:00-05:00", "MIN", "NE", "Prime Video"],
    ["2026-w14-20261213-den-nyj", "2026-12-13T13:00:00-05:00", "DEN", "NYJ", "CBS"],
    ["2026-w14-20261213-atl-cle", "2026-12-13T13:00:00-05:00", "ATL", "CLE", "CBS"],
    ["2026-w14-20261213-chi-mia", "2026-12-13T13:00:00-05:00", "CHI", "MIA", "CBS"],
    ["2026-w14-20261213-hou-was", "2026-12-13T13:00:00-05:00", "HOU", "WAS", "CBS"],
    ["2026-w14-20261213-no-car", "2026-12-13T13:00:00-05:00", "NO", "CAR", "CBS"],
    ["2026-w14-20261213-ind-phi", "2026-12-13T13:00:00-05:00", "IND", "PHI", "FOX"],
    ["2026-w14-20261213-tb-bal", "2026-12-13T13:00:00-05:00", "TB", "BAL", "FOX"],
    ["2026-w14-20261213-ten-det", "2026-12-13T13:00:00-05:00", "TEN", "DET", "FOX"],
    ["2026-w14-20261213-lac-lv", "2026-12-13T16:05:00-05:00", "LAC", "LV", "CBS"],
    ["2026-w14-20261213-kc-cin", "2026-12-13T16:25:00-05:00", "KC", "CIN", "FOX"],
    ["2026-w14-20261213-lar-sf", "2026-12-13T16:25:00-05:00", "LAR", "SF", "FOX"],
    ["2026-w14-20261213-nyg-sea", "2026-12-13T16:25:00-05:00", "NYG", "SEA", "FOX"],
    ["2026-w14-20261213-buf-gb", "2026-12-13T20:20:00-05:00", "BUF", "GB", "NBC"],
    ["2026-w14-20261214-pit-jax", "2026-12-14T20:15:00-05:00", "PIT", "JAX", "ESPN"]
  ],
  "2026-15": [
    ["2026-w15-20261217-sf-lac", "2026-12-17T20:15:00-05:00", "SF", "LAC", "Prime Video"],
    ["2026-w15-20261219-sea-phi", "2026-12-19T17:00:00-05:00", "SEA", "PHI", "FOX"],
    ["2026-w15-20261219-chi-buf", "2026-12-19T20:20:00-05:00", "CHI", "BUF", "CBS"],
    ["2026-w15-20261220-jax-hou", "2026-12-20T13:00:00-05:00", "JAX", "HOU", "CBS"],
    ["2026-w15-20261220-bal-pit", "2026-12-20T13:00:00-05:00", "BAL", "PIT", "CBS"],
    ["2026-w15-20261220-cle-nyg", "2026-12-20T13:00:00-05:00", "CLE", "NYG", "CBS"],
    ["2026-w15-20261220-ind-ten", "2026-12-20T13:00:00-05:00", "IND", "TEN", "CBS"],
    ["2026-w15-20261220-mia-gb", "2026-12-20T13:00:00-05:00", "MIA", "GB", "FOX"],
    ["2026-w15-20261220-no-tb", "2026-12-20T13:00:00-05:00", "NO", "TB", "FOX"],
    ["2026-w15-20261220-cin-car", "2026-12-20T13:00:00-05:00", "CIN", "CAR", "FOX"],
    ["2026-w15-20261220-atl-was", "2026-12-20T13:00:00-05:00", "ATL", "WAS", "FOX"],
    ["2026-w15-20261220-nyj-ari", "2026-12-20T16:05:00-05:00", "NYJ", "ARI", "FOX"],
    ["2026-w15-20261220-dal-lar", "2026-12-20T16:25:00-05:00", "DAL", "LAR", "CBS"],
    ["2026-w15-20261220-den-lv", "2026-12-20T16:25:00-05:00", "DEN", "LV", "CBS"],
    ["2026-w15-20261220-det-min", "2026-12-20T20:20:00-05:00", "DET", "MIN", "NBC"],
    ["2026-w15-20261221-ne-kc", "2026-12-21T20:15:00-05:00", "NE", "KC", "ESPN"]
  ],
  "2026-16": [
    ["2026-w16-20261224-hou-phi", "2026-12-24T20:15:00-05:00", "HOU", "PHI", "Prime Video"],
    ["2026-w16-20261225-gb-chi", "2026-12-25T13:00:00-05:00", "GB", "CHI", "Netflix"],
    ["2026-w16-20261225-buf-den", "2026-12-25T16:30:00-05:00", "BUF", "DEN", "Netflix"],
    ["2026-w16-20261225-lar-sea", "2026-12-25T20:15:00-05:00", "LAR", "SEA", "FOX"],
    ["2026-w16-20261227-tb-atl", "2026-12-27T13:00:00-05:00", "TB", "ATL", "CBS"],
    ["2026-w16-20261226-was-min", "2026-12-26T20:00:00-05:00", "WAS", "MIN", "NFL Network"],
    ["2026-w16-20261227-car-pit", "2026-12-27T13:00:00-05:00", "CAR", "PIT", "FOX"],
    ["2026-w16-20261226-cin-ind", "2026-12-26T16:30:00-05:00", "CIN", "IND", "NFL Network"],
    ["2026-w16-20261227-ne-nyj", "2026-12-27T13:00:00-05:00", "NE", "NYJ", "CBS"],
    ["2026-w16-20261227-cle-bal", "2026-12-27T13:00:00-05:00", "CLE", "BAL", "CBS"],
    ["2026-w16-20261227-lac-mia", "2026-12-27T13:00:00-05:00", "LAC", "MIA", "FOX"],
    ["2026-w16-20261227-ari-no", "2026-12-27T13:00:00-05:00", "ARI", "NO", "FOX"],
    ["2026-w16-20261227-ten-lv", "2026-12-27T16:05:00-05:00", "TEN", "LV", "FOX"],
    ["2026-w16-20261227-sf-kc", "2026-12-27T16:25:00-05:00", "SF", "KC", "CBS"],
    ["2026-w16-20261227-jax-dal", "2026-12-27T20:20:00-05:00", "JAX", "DAL", "NBC"],
    ["2026-w16-20261228-nyg-det", "2026-12-28T20:15:00-05:00", "NYG", "DET", "ESPN/ABC"]
  ],
  "2026-17": [
    ["2026-w17-20261231-bal-cin", "2026-12-31T20:15:00-05:00", "BAL", "CIN", "Prime Video"],
    ["2026-w17-20270103-lar-tb", "2027-01-03T13:00:00-05:00", "LAR", "TB", "TBD"],
    ["2026-w17-20270103-den-ne", "2027-01-03T13:00:00-05:00", "DEN", "NE", "TBD"],
    ["2026-w17-20270103-kc-lac", "2027-01-03T13:00:00-05:00", "KC", "LAC", "TBD"],
    ["2026-w17-20270103-was-jax", "2027-01-03T13:00:00-05:00", "WAS", "JAX", "TBD"],
    ["2026-w17-20270103-buf-mia", "2027-01-03T13:00:00-05:00", "BUF", "MIA", "CBS"],
    ["2026-w17-20270103-pit-ten", "2027-01-03T13:00:00-05:00", "PIT", "TEN", "CBS"],
    ["2026-w17-20270103-min-nyj", "2027-01-03T13:00:00-05:00", "MIN", "NYJ", "CBS"],
    ["2026-w17-20270103-no-atl", "2027-01-03T13:00:00-05:00", "NO", "ATL", "FOX"],
    ["2026-w17-20270103-sea-car", "2027-01-03T13:00:00-05:00", "SEA", "CAR", "FOX"],
    ["2026-w17-20270103-ind-cle", "2027-01-03T13:00:00-05:00", "IND", "CLE", "FOX"],
    ["2026-w17-20270103-nyg-dal", "2027-01-03T13:00:00-05:00", "NYG", "DAL", "FOX"],
    ["2026-w17-20270103-lv-ari", "2027-01-03T16:05:00-05:00", "LV", "ARI", "CBS"],
    ["2026-w17-20270103-det-chi", "2027-01-03T16:25:00-05:00", "DET", "CHI", "FOX"],
    ["2026-w17-20270103-phi-sf", "2027-01-03T20:20:00-05:00", "PHI", "SF", "NBC"],
    ["2026-w17-20270104-hou-gb", "2027-01-04T20:15:00-05:00", "HOU", "GB", "ESPN"]
  ],
  "2026-18": [
    ["2026-w18-20270110-nyj-buf", "2027-01-10T13:00:00-05:00", "NYJ", "BUF", "TBD"],
    ["2026-w18-20270110-jax-ind", "2027-01-10T13:00:00-05:00", "JAX", "IND", "TBD"],
    ["2026-w18-20270110-lv-kc", "2027-01-10T13:00:00-05:00", "LV", "KC", "TBD"],
    ["2026-w18-20270110-ten-hou", "2027-01-10T13:00:00-05:00", "TEN", "HOU", "TBD"],
    ["2026-w18-20270110-lac-den", "2027-01-10T13:00:00-05:00", "LAC", "DEN", "TBD"],
    ["2026-w18-20270110-mia-ne", "2027-01-10T13:00:00-05:00", "MIA", "NE", "TBD"],
    ["2026-w18-20270110-cle-cin", "2027-01-10T13:00:00-05:00", "CLE", "CIN", "TBD"],
    ["2026-w18-20270110-pit-bal", "2027-01-10T13:00:00-05:00", "PIT", "BAL", "TBD"],
    ["2026-w18-20270110-chi-min", "2027-01-10T13:00:00-05:00", "CHI", "MIN", "TBD"],
    ["2026-w18-20270110-det-gb", "2027-01-10T13:00:00-05:00", "DET", "GB", "TBD"],
    ["2026-w18-20270110-dal-was", "2027-01-10T13:00:00-05:00", "DAL", "WAS", "TBD"],
    ["2026-w18-20270110-tb-no", "2027-01-10T13:00:00-05:00", "TB", "NO", "TBD"],
    ["2026-w18-20270110-phi-nyg", "2027-01-10T13:00:00-05:00", "PHI", "NYG", "TBD"],
    ["2026-w18-20270110-sea-lar", "2027-01-10T13:00:00-05:00", "SEA", "LAR", "TBD"],
    ["2026-w18-20270110-atl-car", "2027-01-10T13:00:00-05:00", "ATL", "CAR", "TBD"],
    ["2026-w18-20270110-sf-ari", "2027-01-10T13:00:00-05:00", "SF", "ARI", "TBD"]
  ],
};
const QUERY_PARAMS = new URLSearchParams(window.location.search);
const SEASON_PREVIEW = QUERY_PARAMS.get("season");
const WEEK_PREVIEW = Number(QUERY_PARAMS.get("week"));
const DATE_PREVIEW = QUERY_PARAMS.get("date");
const FINALS_PREVIEW = QUERY_PARAMS.get("finalsPreview") === "1";
const FINALS_PREVIEW_PATHS = {
  championship: [
    {
      manager: "Miles Blue",
      name: "Blue",
      seed: 3,
      record: "8–6",
      story: [
        `Blue went ${finalsRankLink("Miles Blue", "allPlay", "93–61 in all-play")} this year, second only to Miles E. He led the league in scoring in <strong>Weeks 2, 7 and 8</strong>, then finished <strong>11th and 12th in Weeks 9 and 10</strong>. He scored 160.58 across those two weeks combined, just 8.14 more than he put up in Week 14 alone.`,
        "Trav beat Blue by 52.02 in Week 9. Blue took the quarterfinal <strong>130.46–96.50</strong>, an 85.98-point swing. Havi blew him out in Week 10, too. Blue outscored him every week after that through the playoff opener and took him down in the semi-final.",
        `Blue is ${finalsRankLink("Miles Blue", "record", "24–18")} all-time in the regular season, tied for the league lead with Erik and Miles E. He brings a ${finalsRankLink("Miles Blue", "playoffs", "4-2 playoff record")} into his second Championship final in a row.`,
        `He put up the highest score of the week (${finalsRankLink("Miles Blue", "2025w16", "158.00")}) against Mosko in last year’s semifinal, then the second-highest of Week 17 (${finalsRankLink("Miles Blue", "2025w17", "139.12")}), losing the title to the highest-scorer Milo by just 0.80.`,
      ],
    },
    {
      manager: "Christian Engelhardt",
      name: "Christian",
      seed: 5,
      record: "8–6",
      story: [
        `Christian's all-play record was the ${finalsRankLink("Christian Engelhardt", "allPlay", "3rd-worst in the league")} this year, at <strong>71-83</strong>. He's the <strong>second manager with a losing all-play record</strong> to make the Championship final, after last year's champ Milo.`,
        `Christian has a losing all-time record at <a class="finals-rank-link" href="#finals-rank-dialog" data-finals-rank="Christian Engelhardt" aria-haspopup="dialog">20-22</a>, despite making <strong>two Championship finals</strong>. One of the clutchiest players in Waxball, he holds a ${finalsRankLink("Christian Engelhardt", "playoffs", "6-1 all-time playoff record")}.`,
        `He carries a ${finalsRankLink("Christian Engelhardt", "wins", "5-game win streak")} into his second Championship final, after <strong>winning the cup in 2024</strong>. In that year, he knocked out <strong>top-seeded Sam</strong> on his way to the 2024 title. He pulled the same trick on <strong>Miles</strong> this year.`,
        "If he were to win, he'd become both the first manager to win two finals and the lowest-seeded manager to win a final.",
      ],
    },
  ],
  toilet: [
    {
      manager: "Jacob Moskovitz",
      name: "Mosko",
      seed: 9,
      record: "6–8",
      story: [
        `Mosko went ${finalsRankLink("Jacob Moskovitz", "allPlay", "49–105 in all-play")}, ahead of only Sam, and scored the fewest points in the regular season. He put up <strong>134.30</strong> in the Toilet Bowl opener, but Will scored <strong>152.66</strong> to escape.`,
        "Mosko beat Paul in Week 5, but Paul took the rematch <strong>117.32–99.80</strong>, a game Mosko would have won with a fully optimized lineup.",
        "Mosko has one more shot to avoid becoming Waxball’s first two-time wax recipient. He lost the 2024 Toilet Bowl final to Havi and finished the 2025 season on the podium in 3rd.",
      ],
    },
    {
      manager: "Sam Labovitz",
      name: "Sam",
      seed: 11,
      record: "5–9",
      story: [
        `Sam had the league's ${finalsRankLink("Sam Labovitz", "allPlay", "worst all-play record")} this regular season at <strong>45-109</strong>.`,
        `He carries a ${finalsRankLink("Sam Labovitz", "losses", "6-game losing streak")} into his <strong>first Toilet Bowl final</strong>, after <strong>winning the regular season in 2024</strong> and escaping in the first round of 2025's loser's bracket.`,
        `Sam's ${finalsRankLink("Sam Labovitz", "high", "career high")} of <strong>166.12</strong> came in the Toilet Bowl last year.`,
        "He won his first three meetings with Erik, but Erik finally got him <strong>111.60–90.94</strong> in Week 11 and then again in <strong>Week 16</strong> to send Sam to the final.",
      ],
    },
  ],
};

const PRESENTATION_PREVIEW = QUERY_PARAMS.get("presentation") || document.body.dataset.presentation || "";
const DRAFT_COMPLETE_PREVIEW = QUERY_PARAMS.get("preview") === "post-draft";
const WEEK_COMPLETE_PREVIEW = QUERY_PARAMS.get("preview") === "week-complete";
const ARTICLES_2026 = window.WAXBALL_ARTICLES_2026 || [];
const PPR_LEADERS_2025 = [
  { name: "Christian McCaffrey", position: "RB", team: "SF" },
  { name: "Puka Nacua", position: "WR", team: "LAR" },
  { name: "Bijan Robinson", position: "RB", team: "ATL" },
  { name: "Jahmyr Gibbs", position: "RB", team: "DET" },
  { name: "Josh Allen", position: "QB", team: "BUF" },
  { name: "Jonathan Taylor", position: "RB", team: "IND" },
  { name: "Jaxon Smith-Njigba", position: "WR", team: "SEA" },
  { name: "Drake Maye", position: "QB", team: "NE" },
  { name: "Matthew Stafford", position: "QB", team: "LAR" },
  { name: "Trevor Lawrence", position: "QB", team: "JAX" },
  { name: "Amon-Ra St. Brown", position: "WR", team: "DET" },
  { name: "De'Von Achane", position: "RB", team: "MIA" },
];
const OWNER_REAL_NAMES = {
  helloimpaul: "Paul Legallet",
  bigboybluey: "Miles Blue",
  erikohno: "Erik Ohno Dagoberg",
  eviandon: "Milo Manheim",
  pigmanbigman: "Nic Hamilton",
  dicklesscameltoe: "Nic Hamilton",
  "10w5l": "Jacob Moskovitz",
  waxobwaxkovitz: "Jacob Moskovitz",
  willyboyp: "Will Price",
  bigdicksenior: "Sam Labovitz",
  darryluvr: "Travis Roy Rogers",
  darryluvr3000: "Travis Roy Rogers",
  chrissy511: "Christian Engelhardt",
  papicoop: "Jakob Cooper",
  millsberry27: "Miles Elliot",
};
const H2H_SEASON_OUTCOMES = {
  2024: {
    champion: "Christian Engelhardt",
    money: ["Christian Engelhardt", "Erik Ohno Dagoberg", "Travis Roy Rogers"],
    toiletBowlLoser: "Jacob Moskovitz",
  },
  2025: {
    champion: "Milo Manheim",
    money: ["Milo Manheim", "Miles Blue", "Jacob Moskovitz"],
    toiletBowlLoser: "Jakob Cooper",
  },
};
const DRAFT_ORDER_2026 = [
  "Miles Elliot",
  "Jakob Cooper",
  "Erik Ohno Dagoberg",
  "Christian Engelhardt",
  "Jacob Moskovitz",
  "Milo Manheim",
  "Nic Hamilton",
  "Miles Blue",
  "Paul Legallet",
  "Sam Labovitz",
  "Will Price",
  "Travis Roy Rogers",
];
const DRAFT_SCOUT_2025 = {
  "Jakob Cooper": {
    slot: "1st",
    finish: "12th / 💩 King",
    method: "Modified Zero RB. He opened WR-WR before taking his first back in round three, then stayed mostly balanced after the receiver-heavy start.",
    firstThree: ["Ja'Marr Chase (1.01)", "A.J. Brown (2.12)", "Omarion Hampton (3.01)"],
    rosterPositions: ["5WR", "4RB", "3TE", "2QB", "1K", "1D/ST"],
    read: "Started with two receiver anchors, then balanced running back and tight end depth before taking quarterbacks later.",
  },
  "Sam Labovitz": {
    slot: "2nd",
    finish: "8th",
    method: "Hero RB with an Elite QB. Bijan was the anchor back, then Sam bought quarterback advantage with Josh Allen in round three.",
    firstThree: ["Bijan Robinson (1.02)", "Tee Higgins (2.11)", "Josh Allen (3.02)"],
    rosterPositions: ["5WR", "4RB", "3TE", "2QB", "1D/ST", "1K"],
    read: "Grabbed an elite back, a receiver, and quarterback edge early, then filled out depth across every position.",
  },
  "Travis Roy Rogers": {
    slot: "3rd",
    finish: "11th",
    method: "Balanced RB/WR build. He alternated premium receivers and backs early, then waited on quarterback and tight end.",
    firstThree: ["CeeDee Lamb (1.03)", "James Cook (2.10)", "Alvin Kamara (3.03)"],
    rosterPositions: ["6WR", "4RB", "2QB", "2TE", "1K", "1D/ST"],
    read: "Opened with a clear WR/RB build, waited on quarterback, and used the middle rounds to pile up receiver depth.",
  },
  "Erik Ohno Dagoberg": {
    slot: "4th",
    finish: "6th",
    method: "Robust RB. He started RB-RB, then used the next receiver run to build weekly ceiling around a heavy backfield.",
    firstThree: ["Jahmyr Gibbs (1.04)", "Kyren Williams (2.09)", "Ladd McConkey (3.04)"],
    rosterPositions: ["6RB", "5WR", "2TE", "1QB", "1D/ST", "1K"],
    read: "Built from running backs first, then stacked receiver options before adding extra back depth late.",
  },
  "Will Price": {
    slot: "5th",
    finish: "7th",
    method: "Robust RB with an Elite QB. He opened RB-RB-Lamar, then spent the next stretch catching up at receiver.",
    firstThree: ["Saquon Barkley (1.05)", "Jonathan Taylor (2.08)", "Lamar Jackson (3.05)"],
    rosterPositions: ["6WR", "5RB", "2TE", "1QB", "1K", "1D/ST"],
    read: "Took two top backs and Lamar early, then spent most of the next stretch building receiver volume.",
  },
  "Paul Legallet": {
    slot: "6th",
    finish: "4th",
    method: "Anchor WR build. Jefferson was the first-round anchor, then Paul leaned receiver-heavy while still grabbing two backs in the first six.",
    firstThree: ["Justin Jefferson (1.06)", "Josh Jacobs (2.07)", "Jaxon Smith-Njigba (3.06)"],
    rosterPositions: ["6RB", "5WR", "2QB", "1TE", "1D/ST", "1K"],
    read: "Started receiver-heavy, then came back to running back depth and delayed tight end until late.",
  },
  "Jacob Moskovitz": {
    slot: "7th",
    finish: "3rd",
    method: "Anchor WR with an Elite QB. Amon-Ra started the build, then Jayden Daniels gave him an early quarterback edge.",
    firstThree: ["Amon-Ra St. Brown (1.07)", "Bucky Irving (2.06)", "Jayden Daniels (3.07)"],
    rosterPositions: ["5WR", "5RB", "2QB", "2TE", "1K", "1D/ST"],
    read: "Added elite quarterback upside early, then kept the roster balanced between receiver and running back.",
  },
  "Nic Hamilton": {
    slot: "8th",
    finish: "5th",
    method: "Modified Zero RB with an early QB. He started WR-WR, waited until round three for RB, then took quarterback in round four.",
    firstThree: ["Nico Collins (1.08)", "Drake London (2.05)", "Kenneth Walker (3.08)"],
    rosterPositions: ["6WR", "5RB", "2QB", "1TE", "1K", "1D/ST"],
    read: "Went receiver first, found running back starters next, then rounded out with late depth shots.",
  },
  "Christian Engelhardt": {
    slot: "9th",
    finish: "9th",
    method: "Hero RB with an Elite TE. McCaffrey anchored the build, then Brock Bowers came in round three as the positional advantage swing.",
    firstThree: ["Christian McCaffrey (1.09)", "Brian Thomas (2.04)", "Brock Bowers (3.09)"],
    rosterPositions: ["6WR", "4RB", "2QB", "2TE", "1D/ST", "1K"],
    read: "Paid up early for an elite tight end after a RB/WR start, then leaned receiver for depth.",
  },
  "Miles Blue": {
    slot: "10th",
    finish: "Runner-up",
    method: "Hero RB with Elite QB/TE. Derrick Henry anchored the roster before Blue bought Hurts and McBride inside the first four rounds.",
    firstThree: ["Derrick Henry (1.10)", "Puka Nacua (2.03)", "Jalen Hurts (3.10)"],
    rosterPositions: ["6WR", "4RB", "2QB", "2TE", "1K", "1D/ST"],
    read: "Used the turn to secure a power RB, elite receiver, quarterback, and tight end inside the first four rounds.",
  },
  "Miles Elliot": {
    slot: "11th",
    finish: "10th",
    method: "Anchor WR with an Elite QB. Malik Nabers started the build, then Joe Burrow gave him a round-three quarterback anchor.",
    firstThree: ["Malik Nabers (1.11)", "Chase Brown (2.02)", "Joe Burrow (3.11)"],
    rosterPositions: ["5WR", "5RB", "2QB", "2TE", "1K", "1D/ST"],
    read: "Balanced the board from the back of the round, pairing early QB stability with WR/RB depth.",
  },
  "Milo Manheim": {
    slot: "12th",
    finish: "Champion",
    method: "Robust RB with an Elite TE. Milo opened RB-RB, then added Trey McBride at the turn before balancing the roster.",
    firstThree: ["Ashton Jeanty (1.12)", "De'Von Achane (2.01)", "Trey McBride (3.12)"],
    rosterPositions: ["6WR", "4RB", "2QB", "2TE", "1K", "1D/ST"],
    read: "Double-tapped running back at the turn, took tight end early, then chased receiver depth through the middle rounds.",
  },
};
const DRAFT_SCOUT_2024 = {
  "Nic Hamilton": {
    slot: "1st",
    finish: "5th",
    method: "Hero RB with an Elite QB. McCaffrey was the lone RB anchor, then Josh Allen came in round three as the quarterback edge.",
    firstThree: ["Christian McCaffrey (1.01)", "Chris Olave (2.10)", "Josh Allen (3.01)"],
    rosterPositions: ["6WR", "5RB", "2QB", "1TE", "1K", "1D/ST"],
    read: "Paid for the best running back profile immediately, then locked in quarterback advantage early instead of waiting.",
  },
  "Miles Blue": {
    slot: "2nd",
    finish: "6th",
    method: "Anchor WR with an Elite QB. CeeDee Lamb was the receiver anchor, then Mahomes came in round three.",
    firstThree: ["CeeDee Lamb (1.02)", "Derrick Henry (2.09)", "Patrick Mahomes (3.02)"],
    rosterPositions: ["6WR", "4RB", "2QB", "2TE", "1K", "1D/ST"],
    read: "Took a top receiver first, paired him with Derrick Henry, then bought quarterback security with Mahomes.",
  },
  "Will Price": {
    slot: "3rd",
    finish: "7th",
    method: "Zero RB. Will went WR-WR-WR before taking his first back in round four, then added tight end and quarterback after that.",
    firstThree: ["Tyreek Hill (1.03)", "Davante Adams (2.08)", "Marvin Harrison Jr. (3.03)"],
    rosterPositions: ["6WR", "4RB", "2QB", "2TE", "1D/ST", "1K"],
    read: "Committed hardest to receivers early, which left the roster depending on mid-round backs to become usable starters.",
  },
  "Erik Ohno Dagoberg": {
    slot: "4th",
    finish: "Runner-up",
    method: "Zero RB. Erik opened WR-WR-WR, then took RB-TE-RB before waiting until round seven for quarterback.",
    firstThree: ["Amon-Ra St. Brown (1.04)", "Puka Nacua (2.07)", "Mike Evans (3.04)"],
    rosterPositions: ["6RB", "6WR", "1TE", "1QB", "1K", "1D/ST"],
    read: "Loaded up on receiver value first, then used the middle rounds to patch running back and tight end.",
  },
  "Jacob Moskovitz": {
    slot: "5th",
    finish: "10th / 💩 King",
    method: "Robust RB with an Elite TE. He started RB-RB-TE and had three backs inside the first six rounds.",
    firstThree: ["Breece Hall (1.05)", "Travis Etienne Jr. (2.06)", "Travis Kelce (3.05)"],
    rosterPositions: ["7RB", "5WR", "2QB", "1TE", "1K", "1D/ST"],
    read: "Built around running back volume and Kelce, then took Lamar to complete a very position-advantage focused start.",
  },
  "Travis Roy Rogers": {
    slot: "6th",
    finish: "3rd",
    method: "Robust RB with an Elite QB. He opened RB-RB, grabbed Hurts in round four, and kept hammering receivers through the middle.",
    firstThree: ["Bijan Robinson (1.06)", "Isiah Pacheco (2.05)", "Nico Collins (3.06)"],
    rosterPositions: ["6WR", "4RB", "2QB", "2TE", "1D/ST", "1K"],
    read: "Started with two backs, then used Hurts and a long receiver run to build weekly ceiling.",
  },
  "Christian Engelhardt": {
    slot: "7th",
    finish: "Champion",
    method: "Balanced anchor build. He alternated premium receiver and running back starts, then added quarterback in round six.",
    firstThree: ["Justin Jefferson (1.07)", "Saquon Barkley (2.04)", "Michael Pittman Jr. (3.07)"],
    rosterPositions: ["6WR", "4RB", "2QB", "2TE", "1D/ST", "1K"],
    read: "Did not chase one extreme tactic. The draft was built around proven weekly starters across WR and RB.",
  },
  "Sam Labovitz": {
    slot: "8th",
    finish: "4th",
    method: "Anchor WR with an early TE. Chase anchored the build, then LaPorta came in round four before quarterback in round six.",
    firstThree: ["Ja'Marr Chase (1.08)", "Kyren Williams (2.03)", "Drake London (3.08)"],
    rosterPositions: ["6WR", "4RB", "2QB", "2TE", "1K", "1D/ST"],
    read: "Started with receiver ceiling, took Kyren as the running back anchor, and got tight end out of the way early.",
  },
  "Miles Elliot": {
    slot: "9th",
    finish: "8th",
    method: "Balanced anchor build. He opened WR-RB-RB-WR, then paired McBride and Kyler in rounds five and six.",
    firstThree: ["Garrett Wilson (1.09)", "Jahmyr Gibbs (2.02)", "De'Von Achane (3.09)"],
    rosterPositions: ["6WR", "4RB", "2QB", "2TE", "1K", "1D/ST"],
    read: "Used the turn area to grab two explosive backs after a receiver anchor, then paired McBride with Kyler.",
  },
  "Jakob Cooper": {
    slot: "10th",
    finish: "9th",
    method: "Hero RB / balanced build. Taylor anchored the roster, then Jakob alternated WR, RB, WR, TE, and WR before waiting on quarterback.",
    firstThree: ["Jonathan Taylor (1.10)", "A.J. Brown (2.01)", "Alvin Kamara (3.10)"],
    rosterPositions: ["6WR", "4RB", "2QB", "2TE", "1K", "1D/ST"],
    read: "Used the turn to pair Taylor with A.J. Brown, then kept alternating reliable RB/WR pieces before Burrow in round nine.",
  },
};
const DRAFT_SCOUT_COMPARISONS = {
  "Jakob Cooper": "Jakob moved from a Taylor-led Hero RB build in 2024 to a modified Zero RB approach in 2025, opening Chase and A.J. Brown before touching running back.",
  "Sam Labovitz": "Sam kept the same broad WR/RB balance, but 2025 was more aggressive at quarterback: Josh Allen in round three instead of waiting until round six.",
  "Travis Roy Rogers": "Trav was more running-back heavy in 2024, starting RB-RB. In 2025 he softened that into a balanced RB/WR build and waited longer on quarterback.",
  "Erik Ohno Dagoberg": "Erik made the sharpest tactical flip: Zero RB in 2024 with three straight receivers, then Robust RB in 2025 with Gibbs and Kyren to start.",
  "Will Price": "Will went from full Zero RB in 2024 to the opposite in 2025, opening Saquon, Jonathan Taylor, and Lamar before addressing receiver.",
  "Jacob Moskovitz": "Mosko shifted away from the 2024 scarce-position build of RB-RB-TE-QB and moved toward an Amon-Ra anchor with Jayden Daniels as the early edge.",
  "Nic Hamilton": "Nic kept the early quarterback instinct from 2024, but moved from Hero RB at 1.1 to a modified Zero RB start with two receivers first.",
  "Christian Engelhardt": "Christian stayed balanced both years, but 2025 was more clearly built around positional leverage with McCaffrey plus Brock Bowers inside three rounds.",
  "Miles Blue": "Blue took an elite quarterback in round three both years. The main change was the anchor: CeeDee first in 2024, Derrick Henry first in 2025.",
  "Miles Elliot": "Miles stayed balanced across both drafts. In 2025 he pushed quarterback earlier with Joe Burrow in round three after taking Kyler in round six in 2024.",
};
const ARCHIVE_2025_TEAM_NAME_OVERRIDES = {
  "10w5l": "fantasyboy12345",
  erikohno: "Ricky McFricky",
  helloimpaul: "helloimpaul",
};
const els = {
  status: document.querySelector("#status-message"),
  statusDot: document.querySelector("#status-dot"),
  heroModeLabel: document.querySelector("#hero-mode-label"),
  heroTitle: document.querySelector(".hero h1"),
  heroCopy: document.querySelector("#hero-copy"),
  sleeperLink: document.querySelector('.hero-actions a[href*="sleeper.com"]'),
  brandMark: document.querySelector("#league-brand-mark"),
  season: document.querySelector("#season-metric"),
  week: document.querySelector("#week-metric"),
  teamMetric: document.querySelector("#team-metric"),
  toiletLabel: document.querySelector("#toilet-label"),
  lastPlacePanel: document.querySelector("#last-place-panel"),
  leaderLabel: document.querySelector("#leader-label"),
  leagueLeaderPanel: document.querySelector("#league-leader-panel"),
  champion: document.querySelector("#champion-metric"),
  draftCountdown: document.querySelector("#draft-countdown"),
  draftCountdownValue: document.querySelector("#draft-countdown-value"),
  draftScoutPanel: document.querySelector("#draft-scout-panel"),
  draftScoutSelect: document.querySelector("#draft-scout-select"),
  draftScoutBody: document.querySelector("#draft-scout-body"),
  avatarRail: document.querySelector("#league-avatar-rail"),
  countdown: document.querySelector("#preseason-countdown"),
  countdownValue: document.querySelector("#countdown-value"),
  teamSelect: document.querySelector("#team-select"),
  teamViewStatus: document.querySelector("#team-view-status"),
  teamPanel: document.querySelector("#team-panel"),
  teamPanelSection: document.querySelector("#team-panel-section"),
  weeklySlateSection: document.querySelector("#weekly-slate-section"),
  midweekArticleSection: document.querySelector("#midweek-article-section"),
  midweekArticleCard: document.querySelector("#midweek-article-card"),
  articlesGrid: document.querySelector("#articles-grid"),
  articlesEmpty: document.querySelector("#articles-empty"),
  gamedayTitle: document.querySelector("#gameday-title"),
  gamedayCopy: document.querySelector("#gameday-copy"),
  watchList: document.querySelector("#watch-list"),
  standingsTitle: document.querySelector("#standings-title"),
  standingsEyebrow: document.querySelector("#standings-eyebrow"),
  standingsAction: document.querySelector("#standings-action"),
  standingsProjectionControl: document.querySelector("#standings-projection-control"),
  standingsProjectionToggle: document.querySelector("#standings-projection-toggle"),
  standingsProjectionStatus: document.querySelector("#standings-projection-status"),
  standingsHead: document.querySelector("#standings-head"),
  standingsNote: document.querySelector("#standings-note"),
  refreshStamp: document.querySelector("#refresh-stamp"),
  weeklySlateStamp: document.querySelector("#weekly-slate-stamp"),
  standings: document.querySelector("#standings-body"),
  weekSelect: document.querySelector("#week-select"),
  matchups: document.querySelector("#matchups-list"),
  notes: document.querySelector("#notes-list"),
  archiveSummary: document.querySelector("#archive-summary"),
  archiveBody: document.querySelector("#archive-body"),
  archiveDraftTop: document.querySelector("#archive-draft-top"),
  archivePprTop: document.querySelector("#archive-ppr-top"),
  playoffSummary: document.querySelector("#playoff-summary"),
  playoffList: document.querySelector("#playoff-list"),
  leagueRemoveModal: document.querySelector("#league-remove-modal"),
  leagueRemoveCopy: document.querySelector("#league-remove-copy"),
  leagueRemoveCancel: document.querySelector("#league-remove-cancel"),
  leagueRemoveConfirm: document.querySelector("#league-remove-confirm"),
  transactionSummary: document.querySelector("#transaction-summary"),
  transactionList: document.querySelector("#transaction-list"),
  championCard: document.querySelector("#champion-card"),
  poopCard: document.querySelector("#poop-card"),
  runnerUpPrize: document.querySelector("#runner-up-prize"),
  thirdPlacePrize: document.querySelector("#third-place-prize"),
  archiveChampion: document.querySelector("#archive-champion"),
  archiveToilet: document.querySelector("#archive-toilet"),
};

let currentData = null;
let archiveData = null;
let nflData = null;
let currentWeek = 1;
let selectedRosterId = null;
let avatarLoadingRosterId = null;
let playersById = null;
let playersLoadedAt = 0;
let previewedWeek = null;
let weekCompleteThrough = null;
let temporaryLinkedLeagues = [];
let temporaryLinkedLeagueDraft = null;
let hiddenPermanentLeagueIds = loadRemovedLinkedLeagueIds();
let pendingLeagueRemovalId = "";
let expandedLeagueWatchIds = new Set();
let showProjectedStandings = false;
let standingsSort = { key: "standings", direction: "desc" };
const permanentLinkedLeagueCache = new Map();

init();

function init() {
  document.addEventListener("submit", async (event) => {
    const form = event.target.closest("[data-other-league-form]");
    if (!form) return;
    event.preventDefault();
    await loadTemporaryLinkedLeague(new FormData(form).get("league-url"));
  });
  if (els.weekSelect) {
    buildWeekOptions();
    els.weekSelect.addEventListener("change", async () => {
      currentWeek = Number(els.weekSelect.value);
      previewedWeek = currentWeek;
      if (currentData && !currentData.matchupsByWeek[currentWeek]) {
        currentData.matchupsByWeek[currentWeek] = await fetchOptionalJson(
          `/league/${currentData.league.league_id}/matchups/${currentWeek}`,
          [],
        );
      }
      renderMatchups(currentData?.matchupsByWeek[currentWeek] || [], currentData?.rosters || [], currentData?.users || [], currentWeek);
    });
  }
  if (els.teamSelect) {
    els.teamSelect.addEventListener("change", () => {
      selectedRosterId = els.teamSelect.value === "league" ? "league" : Number(els.teamSelect.value);
      renderSelectedTeam();
      if (currentData) renderStandings(currentData.rosters, currentData.users);
      if (PAGE === "current" && currentData) renderLeagueAvatarRail(currentData.rosters, currentData.users);
      if (PAGE === "archive" && archiveData) renderLeagueAvatarRail(archiveData.rosters, archiveData.users);
      if (selectedRosterId !== "league") scrollToLeagueTable();
    });
  }
  if (els.draftScoutSelect) {
    els.draftScoutSelect.addEventListener("change", () => {
      renderDraftScoutReport(els.draftScoutSelect.value);
    });
  }
  els.standingsProjectionToggle?.addEventListener("change", () => {
    showProjectedStandings = Boolean(els.standingsProjectionToggle.checked);
    if (currentData) renderStandings(currentData.rosters, currentData.users);
  });
  document.addEventListener("click", (event) => {
    const finalsRank = event.target.closest("[data-finals-rank]");
    if (finalsRank) {
      event.preventDefault();
      showFinalsRanking(finalsRank.dataset.finalsRank, finalsRank.dataset.finalsStat || "record");
      return;
    }

    const standingsSortTarget = event.target.closest("[data-standings-sort]");
    if (standingsSortTarget) {
      const key = standingsSortTarget.dataset.standingsSort;
      standingsSort = key === "standings"
        ? { key: "standings", direction: "desc" }
        : standingsSort.key === key
        ? { key, direction: standingsSort.direction === "desc" ? "asc" : "desc" }
        : { key, direction: "desc" };
      if (currentData) renderStandings(currentData.rosters, currentData.users);
      return;
    }
    const addLeague = event.target.closest("[data-other-league-start]");
    if (addLeague) {
      const addedCount = additionalLeagueCount(selectedRosterId);
      if (addedCount >= 3) return;
      temporaryLinkedLeagueDraft = { waxRosterId: Number(selectedRosterId), state: "url", error: "" };
      renderSelectedTeam();
      return;
    }
    const removeLeague = event.target.closest("[data-other-league-remove]");
    if (removeLeague) {
      event.preventDefault();
      event.stopPropagation();
      pendingLeagueRemovalId = removeLeague.dataset.otherLeagueRemove;
      if (els.leagueRemoveCopy) {
        els.leagueRemoveCopy.textContent = `Remove ${removeLeague.dataset.otherLeagueName || "this league"}? It will stay removed.`;
      }
      if (els.leagueRemoveModal) els.leagueRemoveModal.hidden = false;
      return;
    }
    const leaderToggle = event.target.closest("[data-leader-toggle]");
    if (leaderToggle) {
      toggleArchiveLeaders(!document.body.classList.contains("leaders-expanded"));
      return;
    }

    const rosterTarget = event.target.closest("[data-roster-link]");
    if (rosterTarget) {
      selectRosterFromShortcut(Number(rosterTarget.dataset.rosterLink), { scroll: "profile" });
      return;
    }

    const weekPreviewTarget = event.target.closest("[data-week-preview]");
    if (weekPreviewTarget) {
      currentWeek = Number(weekPreviewTarget.dataset.weekPreview);
      previewedWeek = currentWeek;
      if (els.weekSelect) els.weekSelect.value = String(currentWeek);
      renderMatchups(currentData?.matchupsByWeek[currentWeek] || [], currentData?.rosters || [], currentData?.users || [], currentWeek);
      requestAnimationFrame(() => els.matchups?.scrollIntoView({ behavior: "smooth", block: "start" }));
      return;
    }

    const target = event.target.closest("[data-league-view]");
    if (!target) return;
    selectedRosterId = "league";
    if (els.teamSelect) els.teamSelect.value = "league";
    renderSelectedTeam();
    if (currentData) {
      renderStandings(currentData.rosters, currentData.users);
      renderMatchups(currentData.matchupsByWeek[currentWeek] || [], currentData.rosters, currentData.users, currentWeek);
    }
    requestAnimationFrame(() => els.weeklySlateSection?.scrollIntoView({ behavior: "smooth", block: "start" }));
  });
  els.leagueRemoveCancel?.addEventListener("click", closeLeagueRemovalModal);
  els.leagueRemoveConfirm?.addEventListener("click", () => {
    if (!pendingLeagueRemovalId) return;
    if (PERMANENT_LINKED_LEAGUES.some((league) => league.id === pendingLeagueRemovalId)) {
      hiddenPermanentLeagueIds.add(pendingLeagueRemovalId);
      saveRemovedLinkedLeagueIds();
    }
    temporaryLinkedLeagues = temporaryLinkedLeagues.filter((league) => league.id !== pendingLeagueRemovalId);
    closeLeagueRemovalModal();
    renderSelectedTeam();
  });
  els.leagueRemoveModal?.addEventListener("click", (event) => {
    if (event.target === els.leagueRemoveModal) closeLeagueRemovalModal();
  });
  document.addEventListener("toggle", (event) => {
    const accordion = event.target.closest?.("[data-league-watch-id]");
    if (!accordion) return;
    if (accordion.open) expandedLeagueWatchIds.add(accordion.dataset.leagueWatchId);
    else expandedLeagueWatchIds.delete(accordion.dataset.leagueWatchId);
  }, true);

  document.addEventListener("change", async (event) => {
    const teamSelect = event.target.closest("[data-other-league-team]");
    if (!teamSelect || !temporaryLinkedLeagueDraft?.data) return;
    const rosterId = Number(teamSelect.value);
    if (!rosterId) return;
    const data = temporaryLinkedLeagueDraft.data;
    const roster = data.rosters.find((item) => Number(item.roster_id) === rosterId);
    if (!roster) return;
    const addedCount = additionalLeagueCount(temporaryLinkedLeagueDraft.waxRosterId);
    if (addedCount >= 3) return;
    temporaryLinkedLeagues.push({
      id: `${data.league.league_id}-${rosterId}-${Date.now()}`,
      waxRosterId: temporaryLinkedLeagueDraft.waxRosterId,
      ...data,
      rosterId,
    });
    temporaryLinkedLeagueDraft = null;
    await renderSelectedTeam();
  });

  if (PAGE === "articles") {
    renderArticleArchive();
    setStatus("Articles loaded.", "ready");
    return;
  }

  renderFinalsSpotlight();
  const featuredSchedule = featuredFootballSchedule();
  playHolidayParticles(featuredSchedule);
  if (featuredSchedule) {
    const events = sleeperMatchdayEvents(2026, featuredSchedule.week);
    const mode = detectFootballMode(events);
    applyModeTheme(mode);
    renderHeroMode(mode);
    renderFeaturedFootballSchedule(events);
  }
  loadAll();
  window.setInterval(loadAll, AUTO_REFRESH_MS);
}

async function loadAll() {
  permanentLinkedLeagueCache.clear();
  setStatus("Syncing data...", "loading");
  try {
    const currentLeagueId = activeCurrentLeagueId();
    const [current, archive, nfl] = await Promise.all([
      loadSeason(currentLeagueId, {
        includeTransactions: true,
        matchupWeeks: PAGE === "current" || isHistoricalCurrentPreview() ? "available" : null,
      }),
      loadSeason(ARCHIVE_2025_LEAGUE_ID, {
        includeTransactions: PAGE === "archive",
        includeDraft: PAGE === "archive",
        matchupWeeks: PAGE === "current" || PAGE === "archive" ? WEEKS : null,
      }),
      loadNflContext(),
    ]);

    currentData = current;
    archiveData = archive;
    nflData = nfl;
    if (isDraftCompletePreview()) {
      applyDraftCompletePreview(currentData);
    }
    if (isHistoricalCurrentPreview()) {
      currentData.previewMode = "historical-current";
      currentData.rosters = standingsThroughWeek(currentData.rosters, currentData.matchupsByWeek, previewWeek() - 1);
      currentData.week = previewWeek();
    }
    currentWeek = selectedMatchupWeek(currentData.week);
    if (isWeekCompletePreview()) {
      applyWeekCompletePreview(currentData, currentWeek);
    }
    if (els.weekSelect) {
      const limit = visibleMatchupWeekLimit(currentData.week);
      buildWeekOptions(currentLeagueId === CURRENT_LEAGUE_ID && currentData.week >= 15 ? Math.max(limit, 17) : limit);
      els.weekSelect.value = String(currentWeek);
    }

    if (PAGE === "archive") renderArchivePage();
    else if (PAGE === "articles") renderArticlesPage();
    else renderCurrentPage();

    setStatus(`Auto-synced ${formatTime()}`, "ready");
  } catch (error) {
    console.error(error);
    setStatus("Sync failed. Try refreshing in a minute.", "error");
  }
}

async function loadSeason(leagueId, options = {}) {
  const [league, rosters, users, state, winnersBracket, losersBracket] = await Promise.all([
    fetchJson(`/league/${leagueId}`),
    fetchJson(`/league/${leagueId}/rosters`),
    fetchJson(`/league/${leagueId}/users`),
    fetchJson("/state/nfl"),
    fetchOptionalJson(`/league/${leagueId}/winners_bracket`, []),
    fetchOptionalJson(`/league/${leagueId}/losers_bracket`, []),
  ]);

  const specialWeek = isFinalsMode() ? 17 : featuredFootballSchedule()?.week;
  const week = (leagueId === CURRENT_LEAGUE_ID && specialWeek) || displayWeek(league, state);
  const transactions = options.includeTransactions ? await loadTransactions(leagueId) : [];
  const draftPicks = options.includeDraft ? await fetchOptionalJson(`/draft/${ARCHIVE_2025_DRAFT_ID}/picks`, []) : [];
  const matchupWeeks = options.matchupWeeks === "available"
    ? availableMatchupWeeks(week)
    : options.matchupWeeks || (options.includeDraft ? [week, 15, 16, 17] : [week]);
  if (leagueId === CURRENT_LEAGUE_ID && options.matchupWeeks === "available" && week >= 15) {
    matchupWeeks.push(...[16, 17].filter((preview) => !matchupWeeks.includes(preview)));
  }
  const matchupsByWeek = await loadMatchupsForWeeks(leagueId, matchupWeeks);
  const historyRosters = String(leagueId) === ARCHIVE_2025_LEAGUE_ID
    ? standingsThroughWeek(rosters, matchupsByWeek, 14)
    : rosters;
  const history = buildHistory(league, historyRosters, users, winnersBracket, losersBracket);

  return { league, rosters, users, state, week, winnersBracket, losersBracket, transactions, draftPicks, matchupsByWeek, history };
}

function applyDraftCompletePreview(data) {
  if (!data) return;
  data.previewMode = "draft-complete";
  data.league = {
    ...data.league,
    status: "in_season",
    settings: {
      ...data.league.settings,
      start_week: 1,
    },
  };
  data.week = 1;
  data.rosters = data.rosters.map((roster) => ({
    ...roster,
    ...draftPreviewRosterPatch(roster, data.users),
    settings: {
      ...roster.settings,
      wins: 0,
      losses: 0,
      ties: 0,
      fpts: 0,
      fpts_decimal: 0,
      fpts_against: 0,
      fpts_against_decimal: 0,
    },
  }));
  data.matchupsByWeek = {
    ...data.matchupsByWeek,
    1: draftCompletePreviewMatchups(data.rosters, data.users),
  };
  nflData = {
    ...nflData,
    events: draftCompletePreviewEvents(),
    mode: modeDefinition("tnf"),
  };
}

function applyWeekCompletePreview(data, week) {
  if (!data || !week) return;
  weekCompleteThrough = Number(week);
  data.previewMode = "week-complete";
  data.league = {
    ...data.league,
    status: "in_season",
    settings: {
      ...data.league.settings,
      last_scored_leg: week,
    },
  };
  data.rosters = standingsThroughWeek(data.rosters, data.matchupsByWeek, week);
}

function draftPreviewRosterPatch(roster, users) {
  const players = DRAFT_COMPLETE_PREVIEW_ROSTERS[ownerIdentityName(roster, users)];
  if (!players) return {};
  const ids = players.map((player) => player.id);
  return {
    players: ids,
    starters: ids.slice(0, 9),
    previewPlayers: players,
  };
}

const DRAFT_COMPLETE_PREVIEW_ROSTERS = {
  "Milo Manheim": [
    previewPlayer("preview-hurts", "Jalen Hurts", "QB", "PHI"),
    previewPlayer("preview-saquon", "Saquon Barkley", "RB", "PHI"),
    previewPlayer("preview-cook", "James Cook", "RB", "BUF"),
    previewPlayer("preview-ajb", "A.J. Brown", "WR", "PHI"),
    previewPlayer("preview-lamb", "CeeDee Lamb", "WR", "DAL"),
    previewPlayer("preview-kittle", "George Kittle", "TE", "SF"),
    previewPlayer("preview-devonta", "DeVonta Smith", "WR", "PHI"),
    previewPlayer("preview-elliott", "Jake Elliott", "K", "PHI"),
    previewPlayer("preview-eagles", "Eagles D/ST", "D/ST", "PHI"),
    previewPlayer("preview-stroud", "C.J. Stroud", "QB", "HOU"),
    previewPlayer("preview-pollard", "Tony Pollard", "RB", "TEN"),
    previewPlayer("preview-mclaurin", "Terry McLaurin", "WR", "WAS"),
  ],
  "Nic Hamilton": [
    previewPlayer("preview-dak", "Dak Prescott", "QB", "DAL"),
    previewPlayer("preview-gibbs", "Jahmyr Gibbs", "RB", "DET"),
    previewPlayer("preview-kyren", "Kyren Williams", "RB", "LAR"),
    previewPlayer("preview-pickens", "George Pickens", "WR", "DAL"),
    previewPlayer("preview-waddle", "Jaylen Waddle", "WR", "MIA"),
    previewPlayer("preview-ferguson", "Jake Ferguson", "TE", "DAL"),
    previewPlayer("preview-dsmith", "DeVonta Smith", "WR", "PHI"),
    previewPlayer("preview-aubrey", "Brandon Aubrey", "K", "DAL"),
    previewPlayer("preview-cowboys", "Cowboys D/ST", "D/ST", "DAL"),
    previewPlayer("preview-love", "Jordan Love", "QB", "GB"),
    previewPlayer("preview-dobbins", "J.K. Dobbins", "RB", "DEN"),
    previewPlayer("preview-jamo", "Jameson Williams", "WR", "DET"),
  ],
};

function previewPlayer(id, name, position, team) {
  return { id, name, position, team, injuryStatus: "" };
}

function draftCompletePreviewEvents() {
  return [
    presentationEvent("2026-week1-thu-dal-phi", "2026-09-10T00:20:00Z", "DAL @ PHI", "Dallas Cowboys at Philadelphia Eagles", "DAL", "PHI", "NBC"),
  ];
}

function draftCompletePreviewMatchups(rosters, users) {
  const ordered = rostersByDraftOrder(rosters, users);
  const pairings = [
    [0, 11],
    [1, 10],
    [2, 9],
    [3, 8],
    [4, 7],
    [5, 6],
  ];
  return pairings.flatMap((pair, matchupIndex) => pair
    .map((orderedIndex) => ordered[orderedIndex])
    .filter(Boolean)
    .map((roster) => ({
      roster_id: roster.roster_id,
      matchup_id: matchupIndex + 1,
      points: 0,
      starters: roster.starters || [],
      players: roster.players || [],
      starters_points: roster.starters?.map(() => 0) || [],
    })));
}

function rostersByDraftOrder(rosters, users) {
  return [...rosters].sort((a, b) => {
    const draftDiff = draftOrderRank(a, users) - draftOrderRank(b, users);
    if (draftDiff) return draftDiff;
    return ownerIdentityName(a, users).localeCompare(ownerIdentityName(b, users), undefined, { sensitivity: "base" });
  });
}

async function loadNflContext() {
  const previewEvents = historicalPreviewNflEvents();
  if (previewEvents) {
    return {
      season: { year: Number(SEASON_PREVIEW) || 2025 },
      week: { number: previewWeek() },
      events: previewEvents,
      articles: [],
      mode: detectFootballMode(previewEvents),
    };
  }

  const state = await fetchJson("/state/nfl");
  const holiday = featuredFootballSchedule();
  const specialWeek = isFinalsMode() ? 17 : holiday?.week;
  const seasonYear = specialWeek ? 2026 : Number(state.season) || new Date().getFullYear();
  const weekNumber = specialWeek || clampWeek(state.display_week || state.week || 1);
  const events = sleeperMatchdayEvents(seasonYear, weekNumber);
  return {
    season: { year: seasonYear },
    week: { number: weekNumber },
    events,
    articles: [],
    mode: detectFootballMode(events),
  };
}

function sleeperMatchdayEvents(seasonYear, weekNumber) {
  return (SLEEPER_MATCHDAY_SCHEDULE[`${seasonYear}-${weekNumber}`] || []).map(([id, date, away, home, broadcast]) => {
    const state = localGameState(date);
    return {
      id,
      date,
      shortName: `${away} @ ${home}`,
      name: `${away} at ${home}`,
      season: { year: seasonYear, type: 2 },
      status: { type: { state, description: state === "post" ? "Final" : state === "in" ? "Live" : "Scheduled", shortDetail: state === "post" ? "Final" : formatKickoff(date) } },
      competitions: [
        {
          broadcast,
          competitors: [
            { homeAway: "away", team: { abbreviation: away, displayName: away } },
            { homeAway: "home", team: { abbreviation: home, displayName: home } },
          ],
        },
      ],
    };
  });
}

function localGameState(date) {
  const now = currentDate();
  const kickoff = new Date(date);
  const finalWindow = new Date(kickoff.getTime() + 4.5 * 60 * 60 * 1000);
  if (now < kickoff) return "pre";
  if (now < finalWindow) return "in";
  return "post";
}

async function loadMatchupsForWeeks(leagueId, weeks) {
  const uniqueWeeks = [...new Set(weeks.filter(Boolean).map(clampWeek))];
  const entries = await Promise.all(
    uniqueWeeks.map(async (week) => [week, await fetchOptionalJson(`/league/${leagueId}/matchups/${week}`, [])]),
  );
  return Object.fromEntries(entries);
}

async function loadTransactions(leagueId) {
  const weeks = await Promise.all(
    WEEKS.map(async (week) => {
      const transactions = await fetchOptionalJson(`/league/${leagueId}/transactions/${week}`, []);
      return transactions.map((transaction) => ({ ...transaction, leg: transaction.leg || week }));
    }),
  );
  return weeks.flat().filter((transaction) => transaction.status === "complete");
}

async function fetchJson(path) {
  const response = await fetch(`${API_BASE}${path}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`Sleeper returned ${response.status} for ${path}.`);
  return response.json();
}

async function fetchOptionalJson(path, fallback) {
  try {
    return await fetchJson(path);
  } catch (error) {
    console.warn(`Optional Sleeper data unavailable for ${path}.`, error);
    return fallback;
  }
}

function renderCurrentPage() {
  const league = currentData.league;
  const rosters = currentData.rosters;
  const users = currentData.users;
  const history = archiveData.history;
  const leader = sortRosters(rosters, users)[0];
  const showCurrentLeader = hasCompletedWeek(rosters, league);

  applyModeTheme(nflData.mode);
  renderHeroMode(nflData.mode);
  renderFeaturedFootballSchedule(nflData.events);
  renderFinalsSpotlight(currentData, nflData.events);
  renderLeagueAvatar(league);
  if (els.heroTitle) els.heroTitle.textContent = `Waxball ${league.season || "2026"}`;
  if (els.sleeperLink) {
    els.sleeperLink.href = sleeperLeagueUrl(league);
    els.sleeperLink.textContent = "Open Sleeper";
  }
  setHeroCopy(heroLeagueCopy(league));
  renderModeHeroCopy(league);
  els.season.textContent = league.season || "2026";
  els.week.textContent = modeWeekLabel(nflData.mode, league, currentData.week);
  els.toiletLabel.textContent = showCurrentLeader ? "Last Place" : "Prevailing 💩 King";
  els.lastPlacePanel?.classList.toggle("snapshot-tile-loss", showCurrentLeader);
  renderSnapshotManager(els.teamMetric, showCurrentLeader
    ? ownerIdentityName(lastPlaceRoster(rosters), users)
    : archiveRowManagerName(history.biggestLoser, archiveData));
  els.leaderLabel.textContent = showCurrentLeader ? "League Leader" : "Defending Champ";
  els.leagueLeaderPanel?.classList.toggle("snapshot-tile-win", showCurrentLeader);
  renderSnapshotManager(els.champion, showCurrentLeader && leader
    ? ownerIdentityName(leader, users)
    : archiveRowManagerName(history.champion, archiveData));
  if (els.refreshStamp) {
    els.refreshStamp.textContent = `Updated ${formatTime()}`;
  }
  if (els.weeklySlateStamp) {
    els.weeklySlateStamp.textContent = `as of ${formatRefreshStamp()}`;
  }
  renderPreseasonCountdown();
  renderDraftScoutPanel(shouldShowDraftOrderMock(rosters));
  renderLeagueAvatarRail(rosters, users);
  renderMidweekArticleAction();
  renderStandings(rosters, users);
  renderMatchups(currentData.matchupsByWeek[currentWeek] || [], rosters, users, currentWeek);
  renderTeamSelector(rosters, users);
  renderSelectedTeam();
}

function renderArticlesPage() {
  renderLeagueAvatar(currentData.league);
  renderArticleArchive();
  setStatus(`Auto-synced ${formatTime()}`, "ready");
}

function renderMidweekArticleAction() {
  if (!els.midweekArticleSection || !els.midweekArticleCard) return;
  const article = latestPriorWeekArticle();
  const shouldShow = nflData?.mode?.key === "midweek" && !isPreseasonMode() && article;
  els.midweekArticleSection.toggleAttribute("hidden", !shouldShow);
  if (!shouldShow) return;
  els.midweekArticleCard.innerHTML = articleCardMarkup(article, { featured: true });
}

function renderPreseasonCountdown() {
  const now = currentDate();
  if (currentData?.league?.status === "pre_draft") {
    renderCountdown(els.draftCountdown, els.draftCountdownValue, new Date(DRAFT_DAY), now);
  } else {
    els.draftCountdown?.setAttribute("hidden", "");
  }
  renderCountdown(els.countdown, els.countdownValue, new Date(FIRST_2026_KICKOFF), now);
}

function renderDraftScoutPanel(show) {
  if (!els.draftScoutPanel || !els.draftScoutSelect || !els.draftScoutBody) return;
  els.draftScoutPanel.toggleAttribute("hidden", !show);
  if (!show) return;

  const currentValue = els.draftScoutSelect.value;
  els.draftScoutSelect.innerHTML = `
    <option value="">Choose manager</option>
    ${Object.keys(DRAFT_SCOUT_2025).map((manager) => `<option value="${escapeHtml(manager)}">${escapeHtml(manager)}</option>`).join("")}
  `;
  if (currentValue && DRAFT_SCOUT_2025[currentValue]) {
    els.draftScoutSelect.value = currentValue;
    renderDraftScoutReport(currentValue);
  } else {
    els.draftScoutBody.innerHTML = `<p>Select a manager to see his draft review.</p>`;
  }
}

function renderDraftScoutReport(manager) {
  if (!els.draftScoutBody) return;
  const report2025 = DRAFT_SCOUT_2025[manager];
  const report2024 = DRAFT_SCOUT_2024[manager];
  if (!report2025 && !report2024) {
    els.draftScoutBody.innerHTML = `<p>Select a manager to see his draft review.</p>`;
    return;
  }
  els.draftScoutBody.innerHTML = `
    ${draftScoutComparisonHtml(manager)}
    ${draftScoutSeasonHtml("2025", report2025)}
    ${draftScoutSeasonHtml("2024", report2024)}
  `;
}

function draftScoutComparisonHtml(manager) {
  const comparison = DRAFT_SCOUT_COMPARISONS[manager];
  if (!comparison) return "";
  return `
    <div class="draft-scout-comparison">
      <span class="metric-label">Year-to-Year Read</span>
      <p>${escapeHtml(comparison)}</p>
    </div>
  `;
}

function draftScoutSeasonHtml(season, report) {
  if (!report) return "";
  return `
    <section class="draft-scout-season" aria-label="${season} draft review">
      <h3>${season} Draft Review</h3>
      <div class="draft-scout-grid">
        <div>
          <span class="metric-label">Draft Slot</span>
          <strong>${escapeHtml(report.slot)}</strong>
          <p>Finished ${escapeHtml(report.finish)}</p>
        </div>
        <div>
          <span class="metric-label">Method</span>
          <p>${escapeHtml(report.method)}</p>
        </div>
        <div class="wide-card">
          <span class="metric-label">First Three Picks</span>
          <div class="scout-stars">
            ${report.firstThree.map((player) => `<span>${escapeHtml(player)}</span>`).join("")}
          </div>
        </div>
        <div class="wide-card">
          <span class="metric-label">Roster Composition</span>
          <div class="scout-stars">
            ${report.rosterPositions.map((position) => `<span>${escapeHtml(position)}</span>`).join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderCountdown(element, valueElement, target, now = currentDate()) {
  if (!element || !valueElement) return;
  const show = PAGE === "current" && isPreseasonMode() && now < target;
  element.toggleAttribute("hidden", !show);
  const label = element.querySelector("p");
  if (label) label.textContent = formatCountdownTarget(target);
  if (!show) return;
  const diff = Math.max(target - now, 0);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  valueElement.textContent = `${days}d ${hours}h ${minutes}m`;
}

function renderArchivePage() {
  const history = archiveData.history;
  renderLeagueAvatar(currentData.league);
  const archiveToilet = archiveToiletHolder(archiveData);
  if (els.archiveChampion) els.archiveChampion.textContent = archiveRowManagerName(history.champion, archiveData) || "Milo Manheim";
  if (els.archiveToilet) els.archiveToilet.textContent = archiveRowManagerName(archiveToilet, archiveData) || "Jakob Cooper";
  renderArchiveShowpiece(archiveData);
  els.archiveSummary.textContent =
    `${history.season} finished with ${archiveRowManagerName(history.champion, archiveData) || "Milo Manheim"} winning the playoff bracket and ` +
    `${archiveRowManagerName(archiveToilet, archiveData) || "Jakob Cooper"} becoming the 💩 King.`;

  renderArchiveTable(archiveData);
  renderArchiveLeaderPanels(archiveData);
  renderLeagueAvatarRail(archiveData.rosters, archiveData.users);
  renderTeamSelector(archiveData.rosters, archiveData.users);
  renderSelectedTeam();
}

function renderArchiveShowpiece(data) {
  const champion = data.history.champion;
  const poopKing = archiveToiletHolder(data);
  const runnerUp = data.history.rows.find((row) => finalPlace(row, data) === 2);
  const thirdPlace = data.history.rows.find((row) => finalPlace(row, data) === 3);
  const championship = finalMatchupSummary(finalGame(data.winnersBracket), data, "championship");
  const poopFinal = finalMatchupSummary(finalGame(data.losersBracket), data, "poop");

  if (els.championCard && champion) {
    els.championCard.innerHTML = `
      <header>
        ${avatar(champion.roster, data.users)}
        <div>
          <span class="metric-label">Playoff champion</span>
          <strong>${escapeHtml(ownerIdentityName(champion.roster, data.users))}</strong>
          <span class="username">${escapeHtml(champion.team)}</span>
          <p class="result-reward money">$900</p>
        </div>
      </header>
      <p>${escapeHtml(championship.text)}</p>
      <div class="final-score">
        ${championship.scores.map((score) => `<span>${escapeHtml(score)}</span>`).join("")}
      </div>
    `;
  }

  if (els.poopCard && poopKing) {
    els.poopCard.innerHTML = `
      <header>
        ${avatar(poopKing.roster, data.users)}
        <div>
          <span class="metric-label">💩 King</span>
          <strong>${escapeHtml(ownerIdentityName(poopKing.roster, data.users))}</strong>
          <span class="username">${escapeHtml(poopKing.team)}</span>
          <a class="result-reward punishment punishment-link" href="./calendar-reveal.html">Calendar Spread</a>
        </div>
      </header>
      <p>${escapeHtml(poopFinal.text)}</p>
      <div class="final-score">
        ${poopFinal.scores.map((score) => `<span>${escapeHtml(score)}</span>`).join("")}
      </div>
    `;
  }

  renderPrizeCard(els.runnerUpPrize, runnerUp, data, "2nd Place", "$200");
  renderPrizeCard(els.thirdPlacePrize, thirdPlace, data, "3rd Place", "$100");
}

function renderPrizeCard(element, row, data, label, prize) {
  if (!element || !row) return;
  element.innerHTML = `
    ${avatar(row.roster, data.users)}
    <div>
      <span class="metric-label">${escapeHtml(label)}</span>
      <strong>${escapeHtml(ownerIdentityName(row.roster, data.users))}</strong>
      <span class="username">${escapeHtml(row.team)}</span>
      <p>${escapeHtml(prize)}</p>
    </div>
  `;
}

const standingsClinchBadges = {
  top: ["✓", "Clinched No. 1 seed"],
  bye: ["✓", "Clinched a playoff bye"],
  berth: ["✓", "Clinched playoffs"],
  out: ["−", "Eliminated from playoffs"],
};

function standingsClinchStatus(rosters, users, data) {
  const statuses = new Map();
  const settings = data?.league?.settings;
  const playoffTeams = Number(settings?.playoff_teams);
  const remaining = Number(settings?.playoff_week_start) - 1 - completedThroughWeek(data?.league, data?.state);
  if (!playoffTeams || !Number.isInteger(remaining) || remaining > 2 || !rosters.length) return statuses;
  const byeSeeds = playoffTeams === 6 ? 2 : 0;
  const classify = (best, worst) => worst === 1 ? "top"
    : worst <= byeSeeds ? "bye"
    : worst <= playoffTeams ? "berth" : best > playoffTeams ? "out" : "";
  if (remaining <= 0) {
    sortRosters(rosters, users).forEach((roster, index) => {
      statuses.set(Number(roster.roster_id), classify(index + 1, index + 1));
    });
    return statuses;
  }

  // Match the league table's wins-first, fewer-losses-second ordering.
  const records = new Map(rosters.map((roster) => [
    Number(roster.roster_id), 100 * stat(roster, "wins") - stat(roster, "losses"),
  ]));
  const pairs = [];
  for (let week = Number(settings.playoff_week_start) - remaining; week < Number(settings.playoff_week_start); week += 1) {
    const groups = groupBy((data.matchupsByWeek?.[week] || []).filter((row) => row.matchup_id != null), (row) => row.matchup_id);
    const slate = [...groups.values()].map((pair) => pair.map((row) => Number(row.roster_id)));
    const scheduled = slate.flat();
    if (slate.some((pair) => pair.length !== 2) || new Set(scheduled).size !== records.size || scheduled.length !== records.size || scheduled.some((id) => !records.has(id))) return statuses;
    pairs.push(...slate);
  }

  const ranges = new Map([...records.keys()].map((id) => [id, { best: records.size, worst: 1 }]));
  function simulate(index) {
    if (index === pairs.length) {
      for (const [id, result] of records) {
        let best = 1;
        let worst = 1;
        for (const [opponent, total] of records) {
          if (opponent === id) continue;
          if (total > result) best += 1;
          if (total >= result) worst += 1;
        }
        const range = ranges.get(id);
        range.best = Math.min(range.best, best);
        range.worst = Math.max(range.worst, worst);
      }
      return;
    }
    const [a, b] = pairs[index];
    const first = records.get(a);
    const second = records.get(b);
    // Equal records remain open in both directions until season PF is final.
    for (const result of [0, 1, 2]) {
      records.set(a, first + [-1, 0, 100][result]);
      records.set(b, second + [100, 0, -1][result]);
      simulate(index + 1);
    }
    records.set(a, first);
    records.set(b, second);
  }
  simulate(0);
  for (const [id, { best, worst }] of ranges) statuses.set(id, classify(best, worst));
  return statuses;
}

function renderStandings(rosters, users) {
  const isDraftOrder = shouldShowDraftOrderMock(rosters);
  renderStandingsHeader(isDraftOrder);

  if (isDraftOrder) {
    renderDraftOrderMock(rosters, users);
    return;
  }

  const projection = standingsProjectionState(currentData?.week);
  const useProjection = showProjectedStandings && projection.active;
  const displayedRosters = useProjection
    ? standingsThroughWeek(rosters, currentData?.matchupsByWeek || {}, currentData?.week || currentWeek)
    : rosters;
  const projectedResults = useProjection ? projectedResultsByRoster() : new Map();
  const displayedThroughWeek = useProjection ? currentData?.week || currentWeek : completedThroughCurrentSeasonWeek();
  const allPlay = allPlayRecords(currentData?.matchupsByWeek || {}, displayedThroughWeek);
  const playoffStart = Number(currentData?.league?.settings?.playoff_week_start);
  const recentResultsThrough = playoffStart > 0 ? Math.min(displayedThroughWeek, playoffStart - 1) : displayedThroughWeek;
  const recentResults = recentResultsByRoster(currentData?.matchupsByWeek || {}, recentResultsThrough);
  const regularRanks = new Map(sortRosters(rosters, users).map((roster, index) => [Number(roster.roster_id), index + 1]));
  const clinches = PAGE === "current" && !isHistoricalCurrentPreview()
    ? standingsClinchStatus(rosters, users, currentData)
    : new Map();
  const sortedRosters = sortStandingsRows(displayedRosters, users, allPlay);
  const rows = sortedRosters
    .map((roster, index) => {
      const ties = stat(roster, "ties");
      const record = `${stat(roster, "wins")}-${stat(roster, "losses")}${ties ? `-${ties}` : ""}`;
      const selected = Number(selectedRosterId) === Number(roster.roster_id);
      const movement = standingsSort.key === "standings"
        ? useProjection
          ? projectedStandingMovement(roster, index + 1, regularRanks)
          : standingMovement(roster, rosters, users)
        : "";
      return `
        <tr class="${selected ? "selected-row" : ""} ${useProjection ? "projected-row" : ""}">
          <td class="rank">${index + 1}${movement}</td>
          <td>${teamCell(roster, users, { projectedResult: projectedResults.get(Number(roster.roster_id)), clinch: clinches.get(Number(roster.roster_id)) })}</td>
          <td class="record-cell">
            <span class="standings-record">${record}</span>
            ${renderRecentResults(recentResults.get(Number(roster.roster_id)), rosters, users)}
          </td>
          <td>${points(roster, "fpts")}</td>
          <td>${points(roster, "fpts_against")}</td>
          <td class="all-play-column ${allPlayRecordClass(allPlay.get(Number(roster.roster_id)))}">${formatAllPlayRecord(allPlay.get(Number(roster.roster_id)))}</td>
        </tr>
      `;
    })
    .join("");
  els.standings.innerHTML = rows || `<tr><td colspan="5">No standings available.</td></tr>`;
}

function sortStandingsRows(rosters, users, allPlay) {
  if (standingsSort.key === "standings") return sortRosters(rosters, users);
  const direction = standingsSort.direction === "asc" ? 1 : -1;
  const value = (roster) => {
    if (standingsSort.key === "pf") return totalPoints(roster, "fpts");
    if (standingsSort.key === "pa") return totalPoints(roster, "fpts_against");
    if (standingsSort.key === "allPlay") {
      const record = allPlay.get(Number(roster.roster_id));
      return Number(record?.wins || 0) + (Number(record?.ties || 0) * 0.5);
    }
    return 0;
  };
  const defaultOrder = new Map(sortRosters(rosters, users).map((roster, index) => [Number(roster.roster_id), index]));
  return [...rosters].sort((first, second) => {
    const difference = (value(first) - value(second)) * direction;
    if (difference) return difference;
    return defaultOrder.get(Number(first.roster_id)) - defaultOrder.get(Number(second.roster_id));
  });
}

function projectedStandingMovement(roster, projectedRank, regularRanks) {
  const currentRank = regularRanks.get(Number(roster.roster_id));
  if (!currentRank || currentRank === projectedRank) return `<span class="standings-movement neutral">-</span>`;
  const movement = currentRank - projectedRank;
  return `<span class="standings-movement ${movement > 0 ? "up" : "down"}">${movement > 0 ? "+" : ""}${movement}</span>`;
}

function projectedResultsByRoster() {
  const results = new Map();
  const week = Number(currentData?.week || currentWeek);
  const grouped = groupBy(currentData?.matchupsByWeek?.[week] || [], (matchup) => matchup.matchup_id || matchup.roster_id);
  for (const pair of grouped.values()) {
    const [first, second] = pair;
    if (!first || !second) continue;
    const firstScore = scoreFor(first);
    const secondScore = scoreFor(second);
    results.set(Number(first.roster_id), firstScore === secondScore ? "T" : firstScore > secondScore ? "W" : "L");
    results.set(Number(second.roster_id), firstScore === secondScore ? "T" : secondScore > firstScore ? "W" : "L");
  }
  return results;
}

function recentResultsByRoster(matchupsByWeek, throughWeek, limit = 5) {
  const results = new Map();
  for (let week = 1; week <= Number(throughWeek || 0); week += 1) {
    const scheduled = (matchupsByWeek[week] || []).filter((matchup) => Number(matchup.matchup_id) > 0);
    const grouped = groupBy(scheduled, (matchup) => Number(matchup.matchup_id));
    for (const pair of grouped.values()) {
      const [first, second] = pair;
      if (pair.length !== 2 || Number(first.roster_id) === Number(second.roster_id)) continue;
      const firstId = Number(first.roster_id);
      const secondId = Number(second.roster_id);
      const firstScore = scoreFor(first);
      const secondScore = scoreFor(second);
      const firstResult = {
        result: firstScore === secondScore ? "T" : firstScore > secondScore ? "W" : "L",
        opponentId: secondId,
        score: firstScore,
        opponentScore: secondScore,
        week,
      };
      const secondResult = {
        result: firstScore === secondScore ? "T" : secondScore > firstScore ? "W" : "L",
        opponentId: firstId,
        score: secondScore,
        opponentScore: firstScore,
        week,
      };
      results.set(firstId, [...(results.get(firstId) || []), firstResult].slice(-limit));
      results.set(secondId, [...(results.get(secondId) || []), secondResult].slice(-limit));
    }
  }
  return results;
}

function renderRecentResults(results = [], rosters = [], users = []) {
  if (!results.length) return "";
  return `
    <span class="last-five" aria-label="Last five games: ${results.map((result) => result.result).join(" ")}">
      ${results.map((result) => {
        const opponent = standingsTooltipManagerName(result.opponentId, rosters, users);
        const tooltip = `Week ${result.week} vs ${opponent} · ${formatScore(result.score)}-${formatScore(result.opponentScore)}`;
        return `<span class="last-five-result last-five-${result.result.toLowerCase()}" data-tooltip="${escapeHtml(tooltip)}">${result.result}</span>`;
      }).join("")}
    </span>
  `;
}

function standingsTooltipManagerName(rosterId, rosters, users) {
  const manager = rosterManagerName(rosterId, rosters, users);
  if (manager === "Miles Elliot") return "Miles E";
  if (manager === "Miles Blue") return "Blue";
  if (manager === "Jakob Cooper") return "Havi";
  if (manager === "Jacob Moskovitz") return "Mosko";
  return String(manager || "TBD").trim().split(/\s+/)[0] || "TBD";
}

function standingsProjectionState(week) {
  const games = SLEEPER_MATCHDAY_SCHEDULE[`2026-${Number(week)}`] || [];
  const holidayWeek = Number(week) === 12;
  const openingGame = games
    .map((game) => new Date(game[1]))
    .filter((date) => easternParts(date).weekday === (holidayWeek ? 3 : 4))
    .sort((a, b) => a - b)[0];
  if (!openingGame) return { active: false, reason: "Available during the live scoring window" };

  const openingParts = easternParts(openingGame);
  const monday = openingParts.day + (8 - openingParts.weekday) % 7;
  const opensAt = easternDateTime({ ...openingParts, day: monday });
  const closesAt = easternDateTime({ ...openingParts, day: monday + 1 });
  const now = currentDate();
  if (now < opensAt) return { active: false, reason: "Available Monday" };
  if (now >= closesAt) return { active: false, reason: "Week complete · final table shown" };
  return { active: true, reason: "Based off live/current Sleeper totals (not projections)" };
}

function easternDateTime({ year, month, day, hour = 0, minute = 0 }) {
  const targetUtc = Date.UTC(year, month - 1, day, hour, minute);
  const guess = new Date(targetUtc);
  const actual = new Intl.DateTimeFormat("en-US", {
    timeZone: EASTERN_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(guess);
  const value = (type) => Number(actual.find((part) => part.type === type)?.value || 0);
  const actualUtc = Date.UTC(value("year"), value("month") - 1, value("day"), value("hour"), value("minute"));
  return new Date(targetUtc + (targetUtc - actualUtc));
}

function standingMovement(roster, rosters, users) {
  const completedWeek = completedThroughCurrentSeasonWeek();
  if (completedWeek <= 1 || !currentData?.matchupsByWeek?.[completedWeek - 1]) return "";
  const previousRosters = standingsThroughWeek(rosters, currentData.matchupsByWeek, completedWeek - 1);
  const beforeRank = sortRosters(previousRosters, users)
    .findIndex((item) => Number(item.roster_id) === Number(roster.roster_id)) + 1;
  const afterRank = sortRosters(rosters, users)
    .findIndex((item) => Number(item.roster_id) === Number(roster.roster_id)) + 1;
  if (!beforeRank || !afterRank || beforeRank === afterRank) {
    return `<span class="standings-movement neutral">-</span>`;
  }
  const movement = beforeRank - afterRank;
  const direction = movement > 0 ? "up" : "down";
  return `<span class="standings-movement ${direction}">${movement > 0 ? "+" : ""}${movement}</span>`;
}

function renderStandingsHeader(isDraftOrder) {
  const projection = standingsProjectionState(currentData?.week);
  if (!projection.active) showProjectedStandings = false;
  if (els.standingsProjectionControl) {
    els.standingsProjectionControl.hidden = isDraftOrder || PAGE !== "current" || !projection.active;
  }
  if (els.standingsProjectionToggle) {
    els.standingsProjectionToggle.disabled = !projection.active;
    els.standingsProjectionToggle.checked = showProjectedStandings && projection.active;
  }
  if (els.standingsProjectionStatus) els.standingsProjectionStatus.textContent = projection.reason;
  if (els.standingsEyebrow) els.standingsEyebrow.textContent = isDraftOrder ? "Draft room" : showProjectedStandings && projection.active ? "Live projection" : "Sleeper live";
  if (els.standingsTitle) els.standingsTitle.textContent = isDraftOrder ? "Draft Order" : showProjectedStandings && projection.active ? "Projected League Table" : "League Table";
  if (els.standingsAction) els.standingsAction.textContent = isDraftOrder ? "Draft Order" : "League Table";
  const standingsTable = els.standings?.closest("table");
  standingsTable?.classList.toggle("draft-order-table", isDraftOrder);
  standingsTable?.closest(".mobile-table-card")?.classList.toggle("draft-order-card", isDraftOrder);
  const teamControl = els.teamSelect?.closest(".hero-team-control");
  if (teamControl && PAGE === "current") teamControl.hidden = isDraftOrder;
  if (!els.standingsHead) return;
  els.standingsHead.innerHTML = isDraftOrder
    ? `
      <tr>
        <th>#</th>
        <th>Manager</th>
        <th>Team</th>
      </tr>
    `
    : `
      <tr>
        ${standingsResetHeader("#")}
        <th>Team</th>
        ${standingsResetHeader("Rec")}
        ${standingsSortHeader("pf", "PF")}
        ${standingsSortHeader("pa", "PA")}
        ${standingsSortHeader("allPlay", "All-Play", "all-play-column")}
      </tr>
    `;
}

function standingsResetHeader(label) {
  return `
    <th>
      <button class="standings-sort-button" type="button" data-standings-sort="standings" aria-label="Restore league standings order">${label}</button>
    </th>
  `;
}

function standingsSortHeader(key, label, className = "") {
  const active = standingsSort.key === key;
  const ariaSort = active ? (standingsSort.direction === "desc" ? "descending" : "ascending") : "none";
  const arrow = active ? (standingsSort.direction === "desc" ? "↓" : "↑") : "";
  return `
    <th class="${className}" aria-sort="${ariaSort}">
      <button class="standings-sort-button" type="button" data-standings-sort="${key}" aria-label="Sort standings by ${label}${active ? `, currently ${ariaSort}` : ""}">
        <span>${label}</span><span class="standings-sort-arrow" aria-hidden="true">${arrow}</span>
      </button>
    </th>
  `;
}

function renderDraftOrderMock(rosters, users) {
  const rows = sortRosters(rosters, users)
    .map((roster, index) => `
      <tr class="${Number(selectedRosterId) === Number(roster.roster_id) ? "selected-row" : ""}">
        <td class="rank">${index + 1}</td>
        <td>${managerCell(roster, users)}</td>
        <td class="draft-team-name">${escapeHtml(teamName(roster, users))}</td>
      </tr>
    `)
    .join("");
  els.standings.innerHTML = rows || `<tr><td colspan="3">Draft order will appear here.</td></tr>`;
}

function renderLeagueAvatarRail(rosters, users) {
  if (!els.avatarRail || !["current", "archive"].includes(PAGE)) return;
  const ordered = PAGE === "archive"
    ? archiveRowsForTable(archiveData).map((row) => row.roster).filter(Boolean)
    : [...rosters].sort((a, b) => ownerIdentityName(a, users).localeCompare(ownerIdentityName(b, users), undefined, { sensitivity: "base" }));
  document.body.classList.add("has-avatar-rail");
  els.avatarRail.innerHTML = ordered.map((roster) => `
    <button
      class="league-avatar-shortcut ${Number(selectedRosterId) === Number(roster.roster_id) ? "active" : ""}"
      type="button"
      data-roster-link="${escapeHtml(roster.roster_id)}"
      data-avatar-shortcut
      aria-label="Open ${escapeHtml(ownerIdentityName(roster, users))}"
      title="${escapeHtml(ownerIdentityName(roster, users))}"
      aria-busy="${Number(avatarLoadingRosterId) === Number(roster.roster_id)}"
    >
      ${avatar(roster, users, { initialsSource: ownerIdentityName(roster, users) })}
      ${Number(avatarLoadingRosterId) === Number(roster.roster_id) ? `<span class="avatar-loading-overlay" aria-hidden="true"><span></span></span>` : ""}
      <span>${escapeHtml(compactManagerName(ownerIdentityName(roster, users)))}</span>
    </button>
  `).join("");
}

async function selectRosterFromShortcut(rosterId, options = {}) {
  selectedRosterId = Number(rosterId);
  avatarLoadingRosterId = selectedRosterId;
  if (els.teamSelect) els.teamSelect.value = String(selectedRosterId);
  if (PAGE === "archive" && archiveData) renderLeagueAvatarRail(archiveData.rosters, archiveData.users);
  if (PAGE === "current" && currentData) renderLeagueAvatarRail(currentData.rosters, currentData.users);
  try {
    await renderSelectedTeam();
    if (PAGE === "current" && currentData) renderStandings(currentData.rosters, currentData.users);
    if (PAGE === "current" && currentData) renderMatchups(currentData.matchupsByWeek[currentWeek] || [], currentData.rosters, currentData.users, currentWeek);
  } finally {
    if (Number(avatarLoadingRosterId) === Number(rosterId)) avatarLoadingRosterId = null;
    if (PAGE === "archive" && archiveData) renderLeagueAvatarRail(archiveData.rosters, archiveData.users);
    if (PAGE === "current" && currentData) renderLeagueAvatarRail(currentData.rosters, currentData.users);
  }
  if (options.scroll === "profile") {
    scrollToSelectedTeamPanel();
  } else {
    scrollToLeagueTable();
  }
}

function weeklySlatePairs(matchups, week, data) {
  const playoffStart = Number(data?.league?.settings?.playoff_week_start);
  if (playoffStart > 0 && week >= playoffStart) {
    const round = week - playoffStart + 1;
    const byRoster = new Map(matchups.map((row) => [Number(row.roster_id), row]));
    return [data.winnersBracket || [], data.losersBracket || []].flatMap((bracket) => {
      const isToiletBowl = bracket === data.losersBracket;
      const bracketLabel = isToiletBowl
        ? (week === 17 ? "TOILET BOWL 💩" : "TOILET BOWL")
        : (week === 17 ? "CHAMPIONSHIP 🏆" : "PLAYOFFS");
      const games = new Map(bracket.map((game) => [Number(game.m), game]));
      const resolveSlot = (game, slot) => {
        const entry = game[slot];
        const source = game[`${slot}_from`] || entry;
        const sourceOutcome = source?.w != null ? "w" : "l";
        const previous = games.get(Number(source?.[sourceOutcome]));
        const rosterId = Number(entry) || Number(previous?.[sourceOutcome]);
        if (rosterId > 0) return byRoster.get(rosterId) || { roster_id: rosterId };

        if ((week !== 16 && week !== 17) || Number(previous?.r) !== Number(game.r) - 1) return null;
        const sourceWeek = playoffStart + Number(previous.r) - 1;
        // In Sleeper's Toilet Bowl bracket, the team that loses on points advances.
        const advances = sourceOutcome === "w";
        const preferHigherScore = isToiletBowl ? !advances : advances;
        const candidates = ["t1", "t2"].map((previousSlot) => resolveSlot(previous, previousSlot));
        if (candidates.some((candidate) => !candidate)) return null;

        if (sourceWeek <= Number(data.league.settings.last_scored_leg)) {
          const sourceMatchups = data.matchupsByWeek?.[sourceWeek] || [];
          const [first, second] = candidates.map(({ roster_id }) =>
            sourceMatchups.find((row) => Number(row.roster_id) === roster_id));
          // Completed scores are available before Sleeper fills in the next bracket round.
          if (first && second && Number(first.matchup_id) > 0 && first.matchup_id === second.matchup_id) {
            const margin = scoreFor(first) - scoreFor(second);
            if (Math.abs(margin) >= 0.005) {
              const qualified = (margin > 0) === preferHigherScore ? first : second;
              const qualifiedId = Number(qualified.roster_id);
              return byRoster.get(qualifiedId) || { roster_id: qualifiedId };
            }
          }
        }

        const opponents = [...new Set(candidates.flatMap((candidate) =>
          candidate.opponents || [candidate.roster_id]))];
        if (opponents.length < 2) return null;
        const avatarDivider = candidates[0].opponents?.length || 1;
        return {
          pendingOutcome: preferHigherScore ? "Winner" : "Loser",
          sourceWeek,
          opponents,
          avatarDivider,
        };
      };

      return bracket.filter((game) => Number(game.r) === round).flatMap((game) => {
        const placement = week === 16 || week === 17 ? Number(game.p) : 0;
        const isPlacement = placement > 1;
        const pair = ["t1", "t2"].map((slot) => resolveSlot(game, slot));
        if (pair.some((slot) => !slot)) return [];
        if (week !== 17 && !isPlacement && !pair.some((slot) => slot.roster_id)) return [];
        if (pair[0].roster_id && pair[0].roster_id === pair[1].roster_id) return [];
        const leagueSize = Number(data.league.total_rosters) || data.rosters?.length;
        const finish = isToiletBowl && leagueSize ? leagueSize - placement : placement;
        const placementLabel = `${ordinal(finish)}-place game`;
        return [Object.assign(pair, {
          bracketLabel,
          finalBracket: Number(game.p) === 1 ? (isToiletBowl ? "toilet" : "championship") : "",
          placementLabel: isPlacement ? placementLabel : "",
          finish: isPlacement ? finish : null,
          placementWinnerId: isPlacement ? Number(isToiletBowl ? game.l : game.w) : null,
        })];
      });
    });
  }

  const scheduled = matchups.filter((row) => Number(row.matchup_id) > 0);
  return [...groupBy(scheduled, (row) => Number(row.matchup_id)).values()]
    .filter((pair) => pair.length === 2 && Number(pair[0].roster_id) !== Number(pair[1].roster_id));
}

function isFinalsMode() {
  if (PAGE !== "current" || PRESENTATION_PREVIEW || isHistoricalCurrentPreview()) return false;
  const date = easternDateKey();
  return date >= "2026-12-29" && date < "2027-01-06";
}

function finalsRankLink(manager, stat, label) {
  return `<a class="finals-rank-link" href="#finals-rank-dialog" data-finals-rank="${escapeHtml(manager)}" data-finals-stat="${escapeHtml(stat)}" aria-haspopup="dialog">${escapeHtml(label)}</a>`;
}

function finalsRankingGames() {
  const lastScored = Number(currentData?.league.settings?.last_scored_leg || 0);
  const previewWeek = FINALS_PREVIEW && lastScored === 15 ? 16 : 0;
  const games = mergeH2HGames(
    window.WAXBALL_H2H_DATA?.matchups || [],
    currentSeasonCompletedH2HGames(Math.min(16, Math.max(lastScored, previewWeek))),
  );
  return { games, provisional: Boolean(previewWeek && games.some((game) => game.season === 2026 && game.week === 16)) };
}

function finalsRankingBoard(stat) {
  if (stat === "allPlay") {
    const records = allPlayRecords(currentData.matchupsByWeek, 14);
    const rows = currentData.rosters.flatMap((roster) => {
      const record = records.get(Number(roster.roster_id));
      if (!record) return [];
      return [{ manager: ownerIdentityName(roster, currentData.users), value: record.wins + record.ties / 2, detail: formatAllPlayRecord(record) }];
    });
    return { title: "2026 Regular-Season All-Play", note: "Each team’s score compared with every other team each week.", rows };
  }

  const { games, provisional } = finalsRankingGames();
  const week = /^2025w(16|17)$/.exec(stat);
  if (week) {
    const rows = games.filter((game) => game.season === 2025 && game.week === Number(week[1]))
      .flatMap((game) => game.managers.map((manager, index) => {
        const value = Number(game.scores[index]);
        return { manager, value, detail: `${value.toFixed(2)} pts · ${game.stage}` };
      }));
    return { title: `2025 Week ${week[1]} Scores`, note: "Ranked among the matchups played that week.", rows };
  }

  const rowsByManager = new Map();
  games.slice().sort((a, b) => a.season - b.season || a.week - b.week).forEach((game) => {
    const regular = game.week <= 14 && game.stage === "Regular season";
    const seasonStreak = stat === "wins" || stat === "losses";
    if ((stat === "record" && !regular) || (stat === "playoffs" && regular) ||
        (seasonStreak && game.season !== 2026)) return;
    game.managers.forEach((manager, index) => {
      const row = rowsByManager.get(manager) || { manager, wins: 0, losses: 0, ties: 0, streak: 0, high: -Infinity };
      const points = Number(game.scores[index]);
      const opposingPoints = Number(game.scores[1 - index]);
      const result = Math.sign(points - opposingPoints);
      row.wins += Number(result > 0);
      row.losses += Number(result < 0);
      row.ties += Number(result === 0);
      row.streak = result && Math.sign(row.streak) === result ? row.streak + result : result;
      if (points > row.high) {
        row.high = points;
        row.highGame = game;
      }
      rowsByManager.set(manager, row);
    });
  });
  const throughWeek = provisional ? "Week 16 scores are provisional in this preview." : "";
  const definitions = {
    record: ["All-Time Regular-Season Record", "Ranked by winning percentage."],
    playoffs: ["Career Postseason Record", ["Includes playoffs, Toilet Bowl and placement games.", throughWeek].filter(Boolean).join(" ")],
    high: ["Career High Scores", ["Includes regular-season and postseason matchups.", throughWeek].filter(Boolean).join(" ")],
    wins: ["Active Winning Streaks", ["Consecutive 2026 matchup wins. Byes are skipped.", throughWeek].filter(Boolean).join(" ")],
    losses: ["Active Losing Streaks", ["Consecutive 2026 matchup losses. Byes are skipped.", throughWeek].filter(Boolean).join(" ")],
  };
  const [title, note] = definitions[stat];
  const rows = [...rowsByManager.values()].flatMap((row) => {
    if (stat === "high") {
      return [{ manager: row.manager, value: row.high, detail: `${row.high.toFixed(2)} pts · ${row.highGame.season} Week ${row.highGame.week}` }];
    }
    if (stat === "wins" || stat === "losses") {
      const value = stat === "wins" ? row.streak : -row.streak;
      return value > 0
        ? [{ manager: row.manager, value, detail: `${value} ${stat === "wins" ? (value === 1 ? "win" : "wins") : (value === 1 ? "loss" : "losses")}` }]
        : [];
    }
    const value = (row.wins + row.ties / 2) / (row.wins + row.losses + row.ties);
    return [{ manager: row.manager, value, detail: `${row.wins}–${row.losses}${row.ties ? `–${row.ties}` : ""} · ${(value * 100).toFixed(1)}%` }];
  });
  return { title, note, rows };
}

function showFinalsRanking(activeManager, stat) {
  const dialog = document.querySelector("#finals-rank-dialog");
  const { title, note, rows } = finalsRankingBoard(stat);
  rows.sort((a, b) => b.value - a.value || a.manager.localeCompare(b.manager));
  let rank = 0;
  dialog.querySelector("h3").textContent = title;
  dialog.querySelector(".manager-rank-note").textContent = note;
  dialog.querySelector("ol").innerHTML = rows.map((row, index) => {
    if (index === 0 || rows[index - 1].value !== row.value) rank = index + 1;
    const color = window.waxballManagerColor?.(row.manager);
    return `<li${row.manager === activeManager ? ' class="is-active"' : ""}>
      <span${color ? ` style="color: ${escapeHtml(color)}"` : ""}>#${rank}</span>
      <strong>${escapeHtml(row.manager)}</strong>
      <em>${escapeHtml(row.detail)}</em>
    </li>`;
  }).join("");
  dialog.showModal();
  dialog.scrollTop = 0;
}

function finalsPath({ manager, name, seed, record, story }, roster) {
  const color = window.waxballManagerColor?.(manager);
  return `
    <section class="finals-preview-path"${color ? ` style="--finalist-color: ${escapeHtml(color)}"` : ""}>
      <h4>HOW ${escapeHtml(name.toUpperCase())} GOT HERE</h4>
      <dl class="finals-preview-stats" aria-label="Regular-season stats">
        <div><dt>Seed</dt><dd>No. ${seed}</dd></div>
        <div><dt>Record</dt><dd>${escapeHtml(record)}</dd></div>
        <div><dt><abbr title="Points for">PF</abbr></dt><dd>${points(roster, "fpts")}</dd></div>
      </dl>
      ${story.map((paragraph) => `<p>${paragraph}</p>`).join("")}
    </section>
  `;
}

function finalsMatchupDetails(paths, rosters, note) {
  const [first, second] = paths;
  const history = managerMatchupHistoryThrough(first.manager, second.manager, 2026, 16);
  const resultClass = (score, opponentScore) => {
    if (score === opponentScore) return "";
    return score > opponentScore ? "finals-history-winner" : "finals-history-loser";
  };
  const games = history.games.slice().reverse().map((game) => {
    const firstScore = Number(game.scores[game.managers.indexOf(first.manager)]);
    const secondScore = Number(game.scores[game.managers.indexOf(second.manager)]);
    return `
      <li>
        <span>${game.season} · Week ${game.week}</span>
        <strong class="finals-history-sides">
          <span class="${resultClass(firstScore, secondScore)}">${escapeHtml(first.name)} ${firstScore.toFixed(2)}</span>
          <span aria-hidden="true">·</span>
          <span class="${resultClass(secondScore, firstScore)}">${escapeHtml(second.name)} ${secondScore.toFixed(2)}</span>
        </strong>
      </li>
    `;
  }).join("");
  return `
    <div class="finals-preview-details">
      ${paths.map((path, index) => finalsPath(path, rosters[index])).join("")}
      <section class="finals-preview-history">
        <h4>MATCHUP HISTORY</h4>
        <p class="finals-history-sides">
          <strong class="${resultClass(history.firstWins, history.secondWins)}">${escapeHtml(first.name)} ${history.firstWins}</strong>
          <span>–</span>
          <strong class="${resultClass(history.secondWins, history.firstWins)}">${history.secondWins} ${escapeHtml(second.name)}</strong>
          ${history.ties ? `<span>· ${history.ties} tied</span>` : ""}
        </p>
        <ul>${games}</ul>
        <a href="${rivalryPageUrl(first.manager, second.manager)}">Rivalry score ${rivalryScoreOutOf100(history)}/100</a>
        ${note ? `<p class="finals-matchup-note">${escapeHtml(note)}</p>` : ""}
      </section>
    </div>
  `;
}

function renderFinalsSpotlight(data, events = []) {
  const spotlight = document.querySelector("#finals-spotlight");
  if (!spotlight) return;
  const active = isFinalsMode();
  spotlight.hidden = !active;
  if (!active) return;
  if (els.heroModeLabel) els.heroModeLabel.textContent = "Finals Week";
  setHeroCopy("");

  const week = 17;
  const pairs = data ? weeklySlatePairs(data.matchupsByWeek?.[week] || [], week, data) : [];
  const complete = Number(data?.league?.settings?.last_scored_leg) >= week;
  const started = events.some((event) => ["in", "post"].includes(event.status?.type?.state));
  const finals = [
    { key: "championship", icon: "🏆", title: "Championship", stakes: '<strong class="reward-stack finals-stakes"><span class="reward-first">1st: $1100</span><span class="reward-second">2nd: $100</span></strong>' },
    { key: "toilet", icon: "💩", title: "Toilet Bowl Final", stakes: '<strong class="finals-stakes">Loser: BRAZILIAN WAX</strong>' },
  ];

  spotlight.querySelector("#finals-matchups").innerHTML = finals.map(({ key, icon, title, stakes }) => {
    const paths = FINALS_PREVIEW_PATHS[key];
    const livePair = pairs.find((matchup) => matchup.finalBracket === key);
    const pathRosters = data && paths.map(({ manager }) =>
      data.rosters.find((roster) => ownerIdentityName(roster, data.users) === manager));
    const hasPathRosters = Boolean(pathRosters && pathRosters.every(Boolean));
    const liveFinal = hasPathRosters && pathRosters.every((roster) =>
      livePair?.some((entry) => entry.roster_id === roster.roster_id));
    const bracketPending = !livePair?.every((entry) => entry.roster_id);
    const preview = hasPathRosters && !liveFinal && (FINALS_PREVIEW || (bracketPending && !complete && !started));
    const showMatchupDetails = preview || liveFinal;
    const note = key === "championship"
      ? "The first Championship final filled only by two men who've been here before. Blue was 0.80 points from his first title last year. Christian is chasing his second. They both finished 8–6 in 2026, but Blue scored 99.46 more points and won their Week 7 meeting by 45.72. Christian’s only win in the series came by 2.66 in 2024, the closest they’ve ever played. They've never met in the playoffs before."
      : "Sam won their Week 9 meeting by 41.46, but Mosko outscored him by 18.20 in the semifinals. They had the two lowest regular-season points totals, separated by just 9.12. Sam is trying to avoid his first wax, and Mosko is trying to avoid his second.";
    const pair = preview ? pathRosters : livePair;
    const samPath = FINALS_PREVIEW_PATHS.toilet.find(({ name }) => name === "Sam");
    const samRoster = !preview && key === "toilet" && pair && data.rosters.find((roster) =>
      pair.some((entry) => entry.roster_id === roster.roster_id) &&
      ownerIdentityName(roster, data.users) === samPath.manager);
    const status = preview ? "Preview" : complete && pair?.every((entry) => entry.roster_id) ? "Final" : started ? "In progress" : "Upcoming";
    return `
      <section class="finals-card finals-card--${key}" aria-labelledby="finals-${key}-title">
        <header class="finals-card-heading">
          <span class="finals-emblem" aria-hidden="true">${icon}</span>
          <div>
            <h3 id="finals-${key}-title">${title}</h3>
            ${stakes}
          </div>
          ${pair ? `<span class="finals-status">${status}</span>` : ""}
        </header>
        ${pair ? matchupCard(pair, data.rosters, data.users, {
          showManager: true,
          linkToManager: true,
          forceScores: !preview && (complete || started),
          finalScores: !preview && complete,
          recapWeek: !preview && complete ? week : null,
          hideHistory: showMatchupDetails,
          hideScore: preview || !(complete || started),
        }) : `<p class="finals-pending">${data ? "Awaiting the Week 17 bracket." : "Loading the Week 17 bracket…"}</p>`}
        ${showMatchupDetails ? finalsMatchupDetails(paths, pathRosters, note) : samRoster
          ? `<div class="finals-preview-details finals-single-path">${finalsPath(samPath, samRoster)}</div>`
          : ""}
      </section>
    `;
  }).join("");
  spotlight.querySelectorAll(".finals-preview-path p, .finals-matchup-note")
    .forEach((paragraph) => window.waxballColorManagerNames?.(paragraph));
}

function renderMatchupGroups(groups, renderCard) {
  const sections = groupBy(groups, (pair) => pair.placementLabel ? "PLACEMENT MATCHES" : pair.bracketLabel);
  const placement = sections.get("PLACEMENT MATCHES");
  sections.delete("PLACEMENT MATCHES");
  if (placement) sections.set("PLACEMENT MATCHES", placement);
  return [...sections].map(([label, pairs]) => {
    const cards = pairs.map(renderCard).join("");
    return label
      ? `<section class="matchup-subsection" aria-label="${label}"><span class="metric-label">${label}</span>${cards}</section>`
      : cards;
  }).join("");
}

function renderFinalsByes(groups, data) {
  const priorWeek = 16;
  const priorMatchups = data.matchupsByWeek?.[priorWeek] || [];
  const scheduled = new Set(groups.flatMap((pair) => pair.flatMap((entry) => entry.opponents || [entry.roster_id])));
  const scored = Number(data.league.settings.last_scored_leg) >= priorWeek;
  const placements = weeklySlatePairs(priorMatchups, priorWeek, data)
    .filter((pair) => pair.finish && pair.every(({ roster_id }) => roster_id && !scheduled.has(roster_id)))
    .sort((first, second) => first.finish - second.finish);
  const previewWinners = { 5: "Nic Hamilton", 7: "Will Price" };
  const entries = placements.flatMap((pair) => {
    const [first, second] = pair;
    const hasScores = scored && Number(first.matchup_id) > 0 && first.matchup_id === second.matchup_id;
    const margin = hasScores ? scoreFor(first) - scoreFor(second) : 0;
    const winnerId = pair.placementWinnerId || (Math.abs(margin) >= .005
      ? (margin > 0 ? first.roster_id : second.roster_id)
      : null);
    const previewWinner = FINALS_PREVIEW && !winnerId && pair.find(({ roster_id }) => {
      const roster = data.rosters.find((item) => item.roster_id === roster_id);
      return roster && ownerIdentityName(roster, data.users) === previewWinners[pair.finish];
    });
    const winner = pair.find((team) => team.roster_id === winnerId) || previewWinner;
    if (!winner) {
      return [{ label: `${ordinal(pair.finish)} / ${ordinal(pair.finish + 1)}`, teams: pair }];
    }
    return [
      { label: ordinal(pair.finish), teams: [winner], preview: Boolean(previewWinner) },
      { label: ordinal(pair.finish + 1), teams: [winner === first ? second : first] },
    ];
  });
  if (!entries.length) return "";
  return `
    <section class="matchup-subsection" aria-label="Week 17 byes">
      <span class="metric-label">Week 17 byes${entries.some((entry) => entry.preview) ? " · Preview" : ""}</span>
      <div class="matchup-card finals-bye-list">
        ${entries.map(({ label, teams }) => `
          <div class="finals-bye-row">
            <strong class="finals-bye-place">${label}</strong>
            <div class="finals-bye-teams">
              ${teams.map(({ roster_id }) => {
                const roster = data.rosters.find((item) => item.roster_id === roster_id);
                if (!roster) return "";
                const manager = ownerIdentityName(roster, data.users);
                return `<button type="button" class="finals-bye-team" data-roster-link="${roster_id}">
                  ${avatar(roster, data.users)}
                  <span>${escapeHtml(compactManagerName(manager))}</span>
                </button>`;
              }).join("")}
            </div>
            ${teams.length > 1 ? '<small>Placement pending</small>' : ""}
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

function renderMatchups(matchups, rosters, users, week) {
  if (!els.matchups) return;
  const groups = weeklySlatePairs(matchups, week, currentData);
  if (!groups.length) {
    els.matchups.innerHTML = `
      <p class="muted">
        ${currentData?.league.status === "pre_draft" ? "Matchups will unlock after the draft and schedule generation." : `No matchup data is available for week ${week} yet.`}
      </p>
    `;
    return;
  }

  const heatedKeys = heatedRivalryKeys(groups, rosters, users);
  const recapWeek = tuesdayRecapWeek();
  if (isTuesdayMode() && recapWeek && !isTuesdayWeekPreviewActive()) {
    const recapMatchups = currentData.matchupsByWeek[recapWeek] || [];
    const recapGroups = weeklySlatePairs(recapMatchups, recapWeek, currentData);
    const previousHeatedKeys = heatedRivalryKeys(recapGroups, rosters, users);
    const recapTags = matchupWeekExtremeTags(recapGroups);
    const nextWeek = recapWeek + 1;
    els.matchups.innerHTML = `
      <div class="matchup-subsection">
        <span class="metric-label">Week ${recapWeek} recap</span>
        ${renderMatchupGroups(recapGroups, (pair) => matchupCard(pair, rosters, users, {
          forceScores: true,
          finalScores: true,
          recapWeek,
          heatedRivalry: previousHeatedKeys.has(matchupPairKey(pair)),
          extremeTag: recapTags.get(matchupPairKey(pair)),
        }))}
      </div>
      ${nextWeek <= 18 ? `<button class="button matchup-preview-button" type="button" data-week-preview="${nextWeek}">Show Week ${nextWeek} preview</button>` : ""}
    `;
    return;
  }
  const completedSlate = isMatchupWeekCompleted(week);
  const completedTags = completedSlate ? matchupWeekExtremeTags(groups) : new Map();
  const slate = renderMatchupGroups(groups, (pair) => matchupCard(pair, rosters, users, {
    heatedRivalry: heatedKeys.has(matchupPairKey(pair)),
    forceScores: completedSlate,
    finalScores: completedSlate,
    recapWeek: completedSlate ? Number(week) : null,
    extremeTag: completedTags.get(matchupPairKey(pair)),
  }));
  els.matchups.innerHTML = slate + (Number(week) === 17 ? renderFinalsByes(groups, currentData) : "");
}

function renderTeamSelector(rosters, users) {
  if (!els.teamSelect) return;
  const optionName = (roster) => (PAGE === "current" ? ownerIdentityName(roster, users) : teamName(roster, users));
  const sorted = [...rosters].sort((a, b) => optionName(a).localeCompare(optionName(b)));
  const leagueOption = PAGE === "current" ? `<option value="league">LEAGUE VIEW</option>` : "";
  const options = sorted
    .map((roster) => `<option value="${roster.roster_id}">${escapeHtml(optionName(roster))}</option>`)
    .join("");
  els.teamSelect.innerHTML = leagueOption + options;
  if (
    !selectedRosterId ||
    (selectedRosterId !== "league" && !rosters.some((roster) => roster.roster_id === selectedRosterId))
  ) {
    const previewRoster = isDraftCompletePreview()
      ? rosters.find((roster) => ownerIdentityName(roster, users) === "Milo Manheim")
      : null;
    selectedRosterId = previewRoster?.roster_id || (PAGE === "current" ? "league" : sorted[0]?.roster_id || null);
  }
  if (selectedRosterId) els.teamSelect.value = String(selectedRosterId);
}

async function renderSelectedTeam() {
  if (!els.teamPanel || !selectedRosterId) return;
  const generalMode = selectedRosterId === "league";
  document.body.classList.toggle("has-selected-team", !generalMode);
  els.teamPanelSection?.toggleAttribute("hidden", generalMode);
  els.weeklySlateSection?.toggleAttribute("hidden", !generalMode);
  if (els.teamViewStatus && !generalMode) {
    els.teamViewStatus.textContent = `Currently viewing ${teamNameByRosterId(selectedRosterId)}`;
  }
  if (selectedRosterId === "league") {
    if (els.teamPanel) els.teamPanel.innerHTML = "";
    return;
  }
  els.teamPanel.classList.remove("league-command-panel");
  els.teamPanel.querySelectorAll("[data-league-watch-id]").forEach((accordion) => {
    if (accordion.open) expandedLeagueWatchIds.add(accordion.dataset.leagueWatchId);
    else expandedLeagueWatchIds.delete(accordion.dataset.leagueWatchId);
  });

  const source = PAGE === "archive" ? archiveData : currentData;
  const history = archiveData.history;
  const roster = source.rosters.find((item) => item.roster_id === selectedRosterId);
  if (!roster) return;
  if (PAGE === "archive") {
    await renderArchiveSelectedTeam(roster);
    return;
  }

  const selectedCompletedWeek = tuesdayRecapWeek();
  const selectedMatchupWeek = isTuesdayMode() && !isTuesdayWeekPreviewActive() && selectedCompletedWeek
    ? selectedCompletedWeek
    : currentWeek;
  const selectedRecapWeek = isTuesdayMode() && Number(selectedMatchupWeek) === Number(selectedCompletedWeek) && !isTuesdayWeekPreviewActive() ? selectedCompletedWeek : null;
  const matchup = selectedTeamMatchup(roster, currentData.matchupsByWeek[selectedMatchupWeek] || [], currentData.rosters, currentData.users, {
    forceScores: Boolean(selectedRecapWeek) || isMatchupWeekCompleted(selectedMatchupWeek),
  });
  const opponentRoster = matchup.opponentRoster;
  const selectedIsHeated = isHeatedSelectedMatchup(matchup, currentData.matchupsByWeek[selectedMatchupWeek] || [], currentData.rosters, currentData.users);
  const rosterHasPlayers = [...(matchup.mine?.players || []), ...(roster.players || [])].some((playerId) => playerId !== "0");
  const opponentHasPlayers = [...(matchup.opponent?.players || []), ...(opponentRoster?.players || [])].some((playerId) => playerId !== "0");
  let playerContext = null;
  let opponentContext = null;

  if (rosterHasPlayers && shouldShowPlayersToWatch()) {
    playerContext = await teamPlayerContext(roster, nflData.events, matchup.mine);
  }
  if (opponentRoster && opponentHasPlayers && shouldShowPlayersToWatch()) {
    opponentContext = await teamPlayerContext(opponentRoster, nflData.events, matchup.opponent);
  }
  const temporaryLeagueContexts = shouldShowPlayersToWatch()
    ? await additionalLeagueWatchContexts(roster.roster_id)
    : [];
  const crossLeagueNotes = playerCrossLeagueNotes(
    playerContext,
    opponentContext,
    temporaryLeagueContexts,
    opponentRoster ? teamName(opponentRoster, source.users) : "Waxball opponent",
  );
  const playersToWatch = shouldShowPlayersToWatch()
    ? `
      <article class="things-watch-panel">
        <div class="watch-panel-title">
          <div class="watch-panel-heading">
            <span class="metric-label">Players to Watch</span>
            <span class="watch-lineup-key" aria-label="Lineup status key">
              <span class="watch-lineup-badge is-starting">S</span> Starting
              <span class="watch-lineup-badge is-benched">B</span> Benched
              <span class="watch-lineup-badge is-reserve">IR</span> Injured Reserve
            </span>
          </div>
          ${temporaryLeagueAddLink(roster.roster_id)}
        </div>
        ${temporaryLeagueEntryMarkup(roster.roster_id)}
        ${temporaryLeagueContexts.length
          ? leagueWatchAccordion("Waxball", thingsToWatchPanel(playerContext, opponentContext, matchup, roster, opponentRoster, source.users, crossLeagueNotes), "", avatar(roster, source.users), "waxball")
          : thingsToWatchPanel(playerContext, opponentContext, matchup, roster, opponentRoster, source.users, crossLeagueNotes)}
        ${temporaryLeagueContexts.map((context) => temporaryLeagueWatchMarkup(context, crossLeagueNotes)).join("")}
      </article>
    `
    : "";
  const historicalRosterSnapshot = isHistoricalCurrentPreview()
    ? historicalRosterSnapshots(matchup, roster, opponentRoster, source.users, playerContext, opponentContext)
    : "";
  const matchupFocusResultClass = selectedRecapWeek ? selectedMatchupResultClass(matchup) : "";

  els.teamPanel.innerHTML = `
    ${selectedRecapWeek ? "" : tuesdayLastWeekResult(roster, source.rosters, source.users)}
    <div class="matchup-focus-card ${selectedIsHeated ? "heated-rivalry-card" : ""} ${matchupFocusResultClass}">
      <div class="matchup-focus-head">
        ${selectedRecapWeek ? `<span class="metric-label">Week ${selectedRecapWeek} result</span>` : ""}
        ${matchupScoreBadge(matchup)}
      </div>
      ${matchupVersusShowpiece(roster, opponentRoster, source.users, matchup)}
      ${matchupHistoryPanel(roster, opponentRoster, source.users, { heatedRivalry: selectedIsHeated, recapWeek: selectedRecapWeek })}
      ${tuesdayNextMatchup(roster, source.rosters, source.users, selectedRecapWeek)}
    </div>
    ${historicalRosterSnapshot}
    ${playersToWatch}
    <button class="button league-view-button" type="button" data-league-view>See All Matchups in League View</button>
  `;
}

function selectedMatchupResultClass(matchup) {
  if (!matchup?.mine || !matchup?.opponent) return "";
  const mine = scoreFor(matchup.mine);
  const opponent = scoreFor(matchup.opponent);
  if (mine > opponent) return "matchup-focus-win";
  if (mine < opponent) return "matchup-focus-loss";
  return "matchup-focus-tie";
}

function tuesdayLastWeekResult(roster, rosters, users) {
  if (!isTuesdayMode()) return "";
  const recapWeek = tuesdayRecapWeek();
  if (!recapWeek) return "";
  const matchup = selectedTeamMatchup(roster, currentData.matchupsByWeek[recapWeek] || [], rosters, users, { forceScores: true });
  if (!matchup?.mine || !matchup?.opponentRoster) return "";
  return `
    <article class="matchup-focus-card last-week-result-card">
      <span class="metric-label">Last week result</span>
      <h3>${escapeHtml(matchupResultText(roster, matchup.opponentRoster, users, scoreFor(matchup.mine), scoreFor(matchup.opponent), { final: true }))}</h3>
      ${matchupScoreLine(matchup, roster, matchup.opponentRoster, users)}
    </article>
  `;
}

function tuesdayNextMatchup(roster, rosters, users, recapWeek) {
  if (!isTuesdayMode() || !recapWeek) return "";
  const nextWeek = recapWeek + 1;
  const matchup = selectedTeamMatchup(roster, currentData.matchupsByWeek[nextWeek] || [], rosters, users);
  if (!matchup?.mine || !matchup?.opponentRoster) return "";
  return `
    <article class="next-matchup-mini">
      <span class="metric-label">Next matchup</span>
      <div>
        ${avatar(roster, users, { initialsSource: ownerIdentityName(roster, users) })}
        <strong>${escapeHtml(ownerIdentityName(roster, users))}</strong>
        <span>vs</span>
        ${avatar(matchup.opponentRoster, users, { initialsSource: ownerIdentityName(matchup.opponentRoster, users) })}
        <strong>${escapeHtml(ownerIdentityName(matchup.opponentRoster, users))}</strong>
      </div>
    </article>
  `;
}

async function renderArchiveSelectedTeam(roster) {
  const history = archiveData.history;
  const historyRow = historyForRoster(roster, history);
  const players = await loadPlayers();
  const drafted = draftedPlayersForRoster(roster, archiveData.draftPicks);
  const finalPlayers = finalPlayersForRoster(roster, players);
  const finalIds = new Set(finalPlayers.map((player) => player.id));
  const kept = drafted.filter((player) => finalIds.has(player.id));
  const postseason = postseasonRecord(roster, archiveData);
  const combined = combinedRecord(roster, postseason);

  els.teamPanel.innerHTML = `
    <div class="team-panel-main">
      <header>
        ${avatar(roster, archiveData.users)}
        <div class="team-copy">
          <h3>${escapeHtml(teamName(roster, archiveData.users))}</h3>
          <span class="username">${escapeHtml(ownerIdentityName(roster, archiveData.users))}</span>
        </div>
      </header>
      <div class="mini-stats archive-mini-stats">
        <div><span class="metric-label">Regular Season</span><strong>${historyRow ? recordText(historyRow) : "--"}</strong></div>
        <div><span class="metric-label">With Playoffs</span><strong>${combined}</strong></div>
        <div><span class="metric-label">Regular Finish</span><strong>${historyRow ? ordinal(historyRow.rank) : "--"}</strong></div>
        <div><span class="metric-label">Playoff Finish</span><strong>${escapeHtml(playoffFinish(roster, archiveData))}</strong></div>
      </div>
    </div>
    <div class="team-panel-grid archive-profile-grid">
      <article class="wide-card">
        <span class="metric-label">2025 Final Profile</span>
        <p class="muted">${escapeHtml(archiveFinalProfile(roster, archiveData))}</p>
      </article>
      <article>
        <span class="metric-label">Drafted Roster</span>
        ${playerSimpleList(drafted, "No draft picks found for this roster.")}
      </article>
      <article>
        <span class="metric-label">Season-ending Roster</span>
        ${playerSimpleList(finalPlayers, "No final roster found.")}
      </article>
      <article>
        <span class="metric-label">Stayed From Draft</span>
        ${playerSimpleList(kept, "No drafted players remained on the final roster.")}
      </article>
    </div>
  `;
}

function renderArchiveTable(data) {
  const allPlay = allPlayRecords(data.matchupsByWeek || {}, 14);
  els.archiveBody.innerHTML = archiveRowsForTable(data)
    .map((row) => `
      <tr>
        <td class="rank">${row.rank}</td>
        <td>${teamCell(row.roster, data.users)}</td>
        <td>${recordText(row)}</td>
        <td>${Number(row.pointsFor).toFixed(2)}</td>
        <td><span class="${finishMovementClass(row, data)}">${escapeHtml(finalFinishLabel(row, data))}</span></td>
        <td class="all-play-column ${allPlayRecordClass(allPlay.get(Number(row.roster?.roster_id)))}">${formatAllPlayRecord(allPlay.get(Number(row.roster?.roster_id)))}</td>
      </tr>
    `)
    .join("");
}

function allPlayRecords(matchupsByWeek, throughWeek) {
  const records = new Map();
  for (let week = 1; week <= Number(throughWeek || 0); week += 1) {
    const scores = (matchupsByWeek[week] || [])
      .map((matchup) => ({ rosterId: Number(matchup.roster_id), score: scoreFor(matchup) }))
      .filter((entry) => Number.isFinite(entry.rosterId) && Number.isFinite(entry.score));
    for (let firstIndex = 0; firstIndex < scores.length; firstIndex += 1) {
      for (let secondIndex = firstIndex + 1; secondIndex < scores.length; secondIndex += 1) {
        const first = scores[firstIndex];
        const second = scores[secondIndex];
        if (!records.has(first.rosterId)) records.set(first.rosterId, { wins: 0, losses: 0, ties: 0 });
        if (!records.has(second.rosterId)) records.set(second.rosterId, { wins: 0, losses: 0, ties: 0 });
        const firstRecord = records.get(first.rosterId);
        const secondRecord = records.get(second.rosterId);
        if (first.score > second.score) {
          firstRecord.wins += 1;
          secondRecord.losses += 1;
        } else if (first.score < second.score) {
          firstRecord.losses += 1;
          secondRecord.wins += 1;
        } else {
          firstRecord.ties += 1;
          secondRecord.ties += 1;
        }
      }
    }
  }
  return records;
}

function formatAllPlayRecord(record) {
  if (!record) return "--";
  return `${record.wins}-${record.losses}${record.ties ? `-${record.ties}` : ""}`;
}

function allPlayRecordClass(record) {
  if (!record || record.wins === record.losses) return "";
  return record.wins > record.losses ? "all-play-winning" : "all-play-losing";
}

function archiveRowsForTable(data) {
  return data?.history?.rows || [];
}

function renderArchiveLeaderPanels(data) {
  if (els.archiveDraftTop) {
    const topPicks = [...(data.draftPicks || [])]
      .sort((a, b) => Number(a.pick_no) - Number(b.pick_no))
      .slice(0, 12);
    els.archiveDraftTop.innerHTML = topPicks.length
      ? expandableLeaderList(topPicks.map((pick) => archiveDraftLeaderItem(pick, data)), "Show picks 6-12")
      : `<ol class="leader-list"><li><div class="leader-copy"><strong>No draft picks found.</strong></div></li></ol>`;
  }

  if (els.archivePprTop) {
    els.archivePprTop.innerHTML = expandableLeaderList(
      PPR_LEADERS_2025.map((leader) => archivePprLeaderItem(leader, data)),
      "Show players 6-12",
    );
  }

  toggleArchiveLeaders(document.body.classList.contains("leaders-expanded"));
}

function expandableLeaderList(items, summary) {
  const firstFive = items.slice(0, 5).join("");
  const extra = items.slice(5).join("");
  const hideLabel = summary.replace(/^Show/i, "Hide");
  return `
    <ol class="leader-list">
      ${firstFive}
    </ol>
    ${extra ? `
      <ol class="leader-list leader-list-extra" hidden>
        ${extra}
      </ol>
      <button class="leader-toggle" type="button" data-leader-toggle data-show-label="${escapeHtml(summary)}" data-hide-label="${escapeHtml(hideLabel)}">
        ${escapeHtml(summary)}
      </button>
    ` : ""}
  `;
}

function toggleArchiveLeaders(expanded) {
  document.body.classList.toggle("leaders-expanded", expanded);
  document.querySelectorAll(".leader-list-extra").forEach((list) => {
    list.hidden = !expanded;
  });
  document.querySelectorAll("[data-leader-toggle]").forEach((button) => {
    button.textContent = expanded ? button.dataset.hideLabel : button.dataset.showLabel;
    button.setAttribute("aria-expanded", String(expanded));
  });
}

function archiveDraftLeaderItem(pick, data) {
  const player = draftPickPlayer(pick);
  const manager = draftManagerByRosterId(pick.roster_id, data);
  return `
    <li>
      <div class="leader-copy">
        <strong>${escapeHtml(player.name)}</strong>
        <span>${escapeHtml(player.position)} · ${escapeHtml(player.team)}</span>
        <span class="leader-source">Drafted by ${escapeHtml(manager)}</span>
      </div>
    </li>
  `;
}

function archivePprLeaderItem(leader, data) {
  const pick = draftPickForPlayer(leader.name, data.draftPicks || []);
  const manager = pick ? draftManagerByRosterId(pick.roster_id, data) : "Undrafted in Waxball";
  return `
    <li>
      <div class="leader-copy">
        <strong>${escapeHtml(leader.name)}</strong>
        <span>${escapeHtml(leader.position)} · ${escapeHtml(leader.team)}</span>
        <span class="leader-source">${pick ? "Drafted by " : ""}${escapeHtml(manager)}</span>
      </div>
    </li>
  `;
}

function draftPickPlayer(pick) {
  return {
    name: `${pick.metadata?.first_name || ""} ${pick.metadata?.last_name || ""}`.trim() || String(pick.player_id || "Unknown player"),
    position: pick.metadata?.position || "NFL",
    team: pick.metadata?.team || "FA",
  };
}

function draftPickForPlayer(playerName, picks) {
  const target = normalizePlayerName(playerName);
  return picks.find((pick) => normalizePlayerName(draftPickPlayer(pick).name) === target);
}

function draftManagerByRosterId(rosterId, data) {
  const roster = data.rosters.find((item) => Number(item.roster_id) === Number(rosterId));
  return roster ? ownerIdentityName(roster, data.users) : "Unknown manager";
}

function renderPlayoffs(data) {
  const history = data.history;
  els.playoffSummary.innerHTML = `
    <div><span class="metric-label">Champion</span><strong>${escapeHtml(history.champion?.team || "--")}</strong></div>
    <div><span class="metric-label">Runner-up</span><strong>${escapeHtml(history.runnerUp?.team || "--")}</strong></div>
    <div><span class="metric-label">💩 King</span><strong>${escapeHtml(archiveToiletHolder(data)?.team || "--")}</strong></div>
  `;
  els.playoffList.innerHTML = [
    `<div class="bracket-section-title">Championship Bracket</div>`,
    ...bracketCards(data.winnersBracket, data.rosters, data.users, "Playoffs"),
    `<div class="bracket-section-title">Toilet Bowl Bracket</div>`,
    ...bracketCards(data.losersBracket, data.rosters, data.users, "Toilet Bowl"),
  ].join("");
}

function renderTransactions(data) {
  const recentWaiver = latestTransaction(data.transactions, ["waiver", "free_agent"]);
  const recentTrade = latestTransaction(data.transactions, ["trade"]);
  const highlights = [recentWaiver, recentTrade].filter(Boolean);
  els.transactionSummary.innerHTML = `
    <div><span class="metric-label">Latest waiver/FA</span><strong>${escapeHtml(transactionHeadline(recentWaiver, data.rosters, data.users))}</strong></div>
    <div><span class="metric-label">Latest trade</span><strong>${escapeHtml(transactionHeadline(recentTrade, data.rosters, data.users))}</strong></div>
  `;
  els.transactionList.innerHTML = highlights.length
    ? highlights.map((transaction, index) => activityItem(transaction, data.rosters, data.users, index)).join("")
    : `<p class="muted">No completed waiver or trade activity found.</p>`;
  hydrateTransactionDetails(highlights, data);
}

function renderArticleArchive() {
  if (!els.articlesGrid || !els.articlesEmpty) return;
  const published = publishedArticles2026();
  els.articlesEmpty.toggleAttribute("hidden", published.length > 0);
  els.articlesGrid.innerHTML = [...published].reverse().map((article) => articleCardMarkup(article)).join("");
}

function articleCardMarkup(article, options = {}) {
  const thumbnail = article.thumbnail
    ? `<img src="${escapeHtml(article.thumbnail)}" alt="" loading="lazy" />`
    : `<span class="article-cover-placeholder"><strong>Week ${escapeHtml(article.week)}</strong><small>Cover coming soon</small></span>`;
  return `
    <article class="article-card ${options.featured ? "featured-article-card" : ""}">
      <a href="${escapeHtml(article.url)}" target="_blank" rel="noreferrer">
        <div class="article-thumb">${thumbnail}</div>
        <div class="article-card-copy">
          <p class="eyebrow">Week ${escapeHtml(article.week)}</p>
          <h3>${articleHeadlineMarkup(article)}</h3>
          ${article.publishedAt ? `<p>${escapeHtml(formatArticleDate(article.publishedAt))}</p>` : ""}
          <span class="button primary">Read article</span>
        </div>
      </a>
    </article>
  `;
}

function articleHeadlineMarkup(article) {
  const headline = escapeHtml(article?.headline || "");
  return Number(article?.week) === 2
    ? headline.replace(/\bHIS\b/, "<em>HIS</em>")
    : headline;
}

function latestPriorWeekArticle() {
  const targetWeek = Number(currentWeek) - 1;
  if (targetWeek < 1) return null;
  return publishedArticles2026()
    .filter((article) => Number(article.week) <= targetWeek)
    .at(-1) || null;
}

function publishedArticles2026() {
  return ARTICLES_2026
    .filter((article) => article?.published && article.url && article.headline)
    .sort((a, b) => Number(a.week) - Number(b.week));
}

function formatArticleDate(value) {
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
}

function heroLeagueCopy(league) {
  if (isFinalsMode() || featuredFootballSchedule()) return "";
  if (isDraftCompletePreview()) {
    return "Draft complete preview: the draft countdown is gone, standings are live, the team selector is back, and Week 1 matchups are ready for Sleeper data.";
  }
  if (isHistoricalCurrentPreview()) {
    return `${league.season} preview mode: Thursday Week ${currentWeek}, rebuilt from Sleeper matchups, rosters, avatars, and standings through the prior week.`;
  }
  if (isPreseasonMode()) {
    return "Waxball is back for its 3rd season. This site will update automatically throughout the year and act as an archive for previous seasons. Godspeed boys, and happy Waxing.";
  }
  if (hideHeroSubtitleForMode()) {
    return "";
  }
  const modeCopy = syncModeHeroCopy();
  if (modeCopy) return modeCopy;
  if (!currentSeasonHasResults()) {
    return nextScheduledGameCopy(nflData?.events || [], nflData?.mode) || nflData?.mode?.copy;
  }
  if (currentSeasonHasResults()) {
    const leader = sortRosters(currentData.rosters, currentData.users)[0];
    const last = lastPlaceRoster(currentData.rosters);
    return `${teamName(leader, currentData.users)} leads Waxball right now, while ${teamName(last, currentData.users)} is staring at the danger zone. Matchups and player windows update as the week unfolds.`;
  }
  if (league.status === "pre_draft" || isMatchupPreviewMode()) {
    return "Waxball is back for its 3rd season. This site will update automatically throughout the year and act as an archive for previous seasons. Godspeed boys, and happy Waxing.";
  }
  return "";
}

async function renderModeHeroCopy(league) {
  if (!els.heroCopy || isFinalsMode() || PAGE !== "current" || isPreseasonMode() || isDraftCompletePreview() || isHistoricalCurrentPreview()) return;
  const holiday = featuredFootballSchedule();
  const label = nflData?.mode?.label;
  if (!holiday && !["Tuesday", "Wednesday", "Friday", "Saturday", "Sunday", "Monday"].includes(label)) return;
  setHeroCopyLoading();
  try {
    const modeCopy = await (holiday ? currentWeekTopPprCopy() : asyncModeHeroCopy());
    setHeroCopy(modeCopy || "");
  } catch (error) {
    console.warn("Mode hero copy unavailable.", error);
    setHeroCopy("");
  }
}

function setHeroCopyLoading() {
  if (!els.heroCopy) return;
  els.heroCopy.textContent = "";
  els.heroCopy.classList.add("hero-copy-loading");
  els.heroCopy.setAttribute("role", "status");
  els.heroCopy.setAttribute("aria-label", "Loading subtitle");
  els.heroCopy.innerHTML = '<span class="hero-copy-spinner" aria-hidden="true"></span>';
  els.heroCopy.hidden = false;
}

function setHeroCopy(copy) {
  if (!els.heroCopy) return;
  const text = String(copy || "").trim();
  els.heroCopy.classList.remove("hero-copy-loading");
  els.heroCopy.removeAttribute("role");
  els.heroCopy.removeAttribute("aria-label");
  els.heroCopy.textContent = "";
  text.split("\n").filter(Boolean).forEach((line) => {
    const lineElement = document.createElement("span");
    lineElement.className = "hero-copy-line";
    const gamePreview = line.match(/^(TNF game|SNF game|MNF game|Next NFL game): (.+?) - (.+)\.$/);
    if (gamePreview) {
      const [, kind, matchup, timing] = gamePreview;
      const titles = {
        "TNF game": "Thursday Night Football",
        "SNF game": "Sunday Night Football",
        "MNF game": "Monday Night Football",
        "Next NFL game": "Next NFL game",
      };
      lineElement.classList.add("hero-game-preview-line", "holiday-feature");
      const label = document.createElement("span");
      label.className = "eyebrow hero-game-preview-label";
      label.textContent = titles[kind];
      const teams = document.createElement("strong");
      teams.className = "hero-game-preview-matchup";
      teams.textContent = matchup;
      const details = document.createElement("span");
      details.className = "hero-game-preview-kickoff";
      details.textContent = timing.replace(" on ", " · ");
      lineElement.append(label, teams, details);
      els.heroCopy.appendChild(lineElement);
      return;
    }
    if (line === "Previous week top PPR players:") lineElement.classList.add("hero-scorer-recap-title");
    const scorer = line.match(/^(Top Week \d+ Player So Far|[1-3])[:.] (.+?) \((\d+\.\d{2})\)(.*)$/);
    let details = lineElement;
    let cursor = 0;
    if (scorer) {
      const [, title, name, points] = scorer;
      lineElement.classList.add("hero-top-scorer");
      const label = document.createElement("span");
      label.className = "hero-top-scorer-label";
      const ranked = /^\d$/.test(title);
      if (ranked) lineElement.classList.add("hero-scorer-recap-entry");
      label.textContent = ranked ? `#${title}` : title;
      const player = document.createElement("strong");
      player.className = "hero-top-scorer-name";
      player.textContent = name;
      const score = document.createElement("span");
      score.className = "hero-top-scorer-points";
      score.textContent = `${points} PPR`;
      details = document.createElement("span");
      details.className = "hero-top-scorer-details";
      lineElement.append(label, player, score, details);
      cursor = line.length - scorer[4].length;
      const owner = ranked ? scorer[4].match(/^( - )([^[]+?)(?=\s*(?:\[\[|$))/) : null;
      const color = owner && window.waxballManagerColor?.(owner[2]);
      if (color) {
        const manager = document.createElement("span");
        manager.className = "article-manager-name";
        manager.style.setProperty("--article-manager-color", color);
        manager.textContent = owner[2];
        details.append(owner[1], manager);
        cursor += owner[0].length;
      }
    }
    const statusPattern = /\[\[(STARTED|BENCHED|UNROSTERED|WIN|LOSS|DRAW)\]\]/g;
    for (const match of line.matchAll(statusPattern)) {
      details.append(document.createTextNode(line.slice(cursor, match.index)));
      const status = document.createElement("span");
      const resultLabels = { WIN: "W", LOSS: "L", DRAW: "D" };
      const isResult = Boolean(resultLabels[match[1]]);
      status.className = `${isResult ? "hero-manager-result" : "hero-lineup-status"} is-${match[1].toLowerCase()}`;
      status.textContent = isResult
        ? resultLabels[match[1]]
        : `(${match[1][0]}${match[1].slice(1).toLowerCase()})`;
      details.append(status);
      cursor = match.index + match[0].length;
    }
    details.append(document.createTextNode(line.slice(cursor)));
    els.heroCopy.appendChild(lineElement);
  });
  els.heroCopy.hidden = !text;
}

function hideHeroSubtitleForMode() {
  return ["Wednesday", "Friday", "Saturday", "Sunday", "Monday"].includes(nflData?.mode?.label);
}

function syncModeHeroCopy() {
  const label = nflData?.mode?.label;
  if (label === "Thursday") {
    return thursdayGameCopy(nflData?.events || [], nflData?.mode);
  }
  if (label === "Saturday") {
    return saturdayFootballCopy(nflData?.events || []);
  }
  return "";
}

async function asyncModeHeroCopy() {
  const label = nflData?.mode?.label;
  if (label === "Tuesday") {
    return previousWeekTopPprCopy();
  }
  if (label === "Wednesday") {
    return previousWeekTopPprAndTnfCopy();
  }
  if (label === "Friday") {
    return thursdayTopPprCopy();
  }
  if (label === "Saturday") {
    return saturdayTopPprAndSnfCopy();
  }
  if (label === "Sunday") {
    return sundayTopPprAndSnfCopy();
  }
  if (label === "Monday") {
    return mondayTopPprAndMnfCopy();
  }
  return "";
}

function modeWeekLabel(mode, league, week) {
  if (isPreseasonMode()) return "Preseason";
  if (league?.status === "pre_draft") return "Pre-draft";
  const playoffStart = Number(league?.settings?.playoff_week_start);
  const weekLabel = playoffStart > 0 && week >= playoffStart
    ? `Playoff Week ${week - playoffStart + 1}`
    : `Week ${week}`;
  return mode?.weekLabelPrefix ? `${mode.weekLabelPrefix} ${weekLabel}` : weekLabel;
}

function nextScheduledGameCopy(events, mode) {
  const game = prioritizedGameForMode(events, mode);
  if (!game) return "";
  const parsed = parseGame(game);
  return `Next NFL game: ${parsed.shortName} - ${parsed.kickoff}${parsed.broadcast ? ` on ${parsed.broadcast}` : ""}.`;
}

function thursdayGameCopy(events, mode) {
  const day = easternParts(modeRolloverDate());
  const game = events.find((event) => {
    const kickoff = easternParts(event.date);
    return kickoff.weekday === 4 && kickoff.year === day.year && kickoff.month === day.month && kickoff.day === day.day;
  }) || thursdayNightGame(events);
  if (!game) return nextScheduledGameCopy(events, mode);
  const parsed = parseGame(game);
  return `TNF game: ${parsed.shortName} - ${parsed.kickoff}${parsed.broadcast ? ` on ${parsed.broadcast}` : ""}.`;
}

function prioritizedGameForMode(events, mode) {
  if (mode?.label === "Sunday" || mode?.label === "Saturday") {
    return sundayNightGame(events) || nextScheduledGame(events);
  }
  if (mode?.label === "Wednesday" || mode?.label === "Thursday") {
    return thursdayNightGame(events) || nextScheduledGame(events);
  }
  return nextScheduledGame(events);
}

function nextScheduledGame(events) {
  const now = currentDate();
  return [...events]
    .filter((event) => event.status?.type?.state !== "post" && new Date(event.date) >= now)
    .sort((a, b) => new Date(a.date) - new Date(b.date))[0] || null;
}

function thursdayNightGame(events) {
  return [...events]
    .filter((event) => {
      const kickoff = new Date(event.date);
      const parts = easternParts(kickoff);
      return parts.weekday === 4 && event.status?.type?.state !== "post" && kickoff >= currentDate();
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date))[0] || null;
}

function sundayNightGame(events) {
  return [...events]
    .filter((event) => {
      const kickoff = new Date(event.date);
      const parts = easternParts(kickoff);
      return parts.weekday === 0 && event.status?.type?.state !== "post" && kickoff >= currentDate();
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date))[0] || null;
}

function mondayNightGame(events) {
  return [...events]
    .filter((event) => {
      const kickoff = new Date(event.date);
      const parts = easternParts(kickoff);
      return parts.weekday === 1 && event.status?.type?.state !== "post" && kickoff >= currentDate();
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date))[0] || null;
}

function latestCompletedGameForWeekday(events, weekday) {
  return [...events]
    .filter((event) => event.status?.type?.state === "post" && easternParts(event.date).weekday === weekday)
    .sort((a, b) => new Date(b.date) - new Date(a.date))[0] || null;
}

function saturdayFootballCopy(events) {
  const game = sundayNightGame(events) || nextScheduledGame(events);
  if (!game) return "";
  const parsed = parseGame(game);
  return `SNF game: ${parsed.shortName} - ${parsed.kickoff}${parsed.broadcast ? ` on ${parsed.broadcast}` : ""}.`;
}

function mondayFootballCopy(events) {
  const game = mondayNightGame(events) || nextScheduledGame(events);
  if (!game) return "";
  const parsed = parseGame(game);
  return `MNF game: ${parsed.shortName} - ${parsed.kickoff}${parsed.broadcast ? ` on ${parsed.broadcast}` : ""}.`;
}

async function thursdayTopPprCopy() {
  const thursdayGame = latestCompletedGameForWeekday(nflData?.events || [], 4);
  if (!thursdayGame) return "";
  const topPlayer = await topPprPlayersForWeek(currentWeek, new Set(nflTeamsForEvent(thursdayGame)), 1);
  if (!topPlayer.length) return "";
  const leader = topPlayer[0];
  return topPprLeaderCopy("Thursday top PPR player", leader);
}

async function saturdayTopPprAndSnfCopy() {
  const events = nflData?.events || [];
  const recapGame = latestCompletedGameForWeekday(events, 5) || latestCompletedGameForWeekday(events, 4);
  const snfText = saturdayFootballCopy(events);
  let topPlayerText = "";
  if (recapGame) {
    const topPlayer = await topPprPlayersForWeek(currentWeek, new Set(nflTeamsForEvent(recapGame)), 1);
    if (topPlayer.length) {
      const leader = topPlayer[0];
      const day = easternParts(recapGame.date).weekday === 5 ? "Friday" : "Thursday";
      topPlayerText = topPprLeaderCopy(`${day} top PPR player`, leader);
    }
  }
  return [topPlayerText, snfText].filter(Boolean).join("\n");
}

async function currentWeekTopPprCopy() {
  const [leader] = await topPprPlayersForWeek(currentWeek, null, 1);
  return leader ? topPprLeaderCopy(`Top Week ${currentWeek} Player So Far`, leader) : "";
}

async function sundayTopPprAndSnfCopy() {
  const topPlayerText = await currentWeekTopPprCopy();
  const snfText = saturdayFootballCopy(nflData?.events || []);
  return [topPlayerText, snfText].filter(Boolean).join("\n");
}

async function mondayTopPprAndMnfCopy() {
  const topPlayerText = await currentWeekTopPprCopy();
  const mnfText = mondayFootballCopy(nflData?.events || []);
  return [topPlayerText, mnfText].filter(Boolean).join("\n");
}

async function previousWeekTopPprAndTnfCopy() {
  const topPlayersText = await previousWeekTopPprCopy({ fallback: false }).catch((error) => {
    console.warn("Previous week top PPR unavailable.", error);
    return "";
  });
  const tnfText = thursdayGameCopy(nflData?.events || [], nflData?.mode)
    || nextScheduledGameCopy(nflData?.events || [], nflData?.mode);
  return [topPlayersText, tnfText].filter(Boolean).join("\n");
}

async function fridayTnfRecapCopy() {
  const tnf = latestCompletedGameForWeekday(nflData?.events || [], 4);
  if (!tnf) return nextScheduledGameCopy(nflData?.events || [], nflData?.mode) || nflData?.mode?.copy || "";
  const parsed = parseGame(tnf);
  const topPlayer = await topPprPlayersForWeek(currentWeek, new Set(nflTeamsForEvent(tnf)), 1);
  const score = finalGameScore(tnf);
  const scoreText = score ? ` ${score}.` : ".";
  const leaderText = topPlayer.length
    ? ` ${topPprLeaderCopy("Top PPR player", topPlayer[0])}`
    : " Top PPR player will appear once Sleeper scores the rostered TNF players.";
  return `TNF final: ${parsed.shortName}${scoreText}${leaderText}`;
}

async function previousWeekTopPprCopy(options = {}) {
  const week = isTuesdayMode() ? (tuesdayRecapWeek() || Math.max(1, currentWeek - 1)) : Math.max(1, currentWeek - 1);
  const topPlayers = await topPprPlayersForWeek(week, null, 3);
  if (!topPlayers.length) {
    return options.fallback === false ? "" : nextScheduledGameCopy(nflData?.events || [], nflData?.mode) || "";
  }
  const leaders = topPlayers
    .map((item, index) => {
      if (!item.roster) return `${index + 1}. ${item.player.name} (${item.points.toFixed(2)}) [[UNROSTERED]]`;
      const owner = ownerIdentityName(item.roster, currentData.users);
      return `${index + 1}. ${item.player.name} (${item.points.toFixed(2)}) - ${owner}${weekResultMarker(week, item.roster)}${lineupStatusMarker(item)}`;
    })
    .join("\n");
  return `Previous week top PPR players:\n${leaders}`;
}

async function topPprPlayersForWeek(week, teamFilter = null, limit = 3) {
  const players = await loadPlayers();
  if (PAGE === "current" && Number(week) === Number(currentWeek) && currentData?.league?.league_id) {
    const latestMatchups = await fetchOptionalJson(
      `/league/${currentData.league.league_id}/matchups/${week}`,
      currentData.matchupsByWeek?.[week] || [],
    );
    if (latestMatchups.length) currentData.matchupsByWeek[week] = latestMatchups;
  }
  const matchups = currentData?.matchupsByWeek?.[week] || [];
  const rosteredPlayers = matchups.flatMap((matchup) => {
    const roster = currentData.rosters.find((item) => Number(item.roster_id) === Number(matchup.roster_id));
    if (!roster) return [];
    return Object.entries(matchup.players_points || {}).map(([playerId, points]) => {
      const player = playerSummary(playerId, players);
      const started = (matchup.starters || []).map(String).includes(String(playerId));
      return player ? { roster, player, points: Number(points) || 0, lineupStatus: started ? "started" : "benched" } : null;
    }).filter(Boolean);
  });
  const season = Number(currentData?.league?.season || currentDate().getFullYear());
  const weeklyStats = await fetchOptionalJson(`/stats/nfl/regular/${season}/${week}`, {});
  const fullLeaguePlayers = Object.entries(weeklyStats || {}).map(([playerId, stats]) => {
    const player = playerSummary(playerId, players);
    const points = Number(stats?.pts_ppr);
    if (!player || !Number.isFinite(points)) return null;
    const rostered = rosteredPlayers.find((item) => String(item.player.id) === String(playerId));
    return rostered ? { ...rostered, points } : { roster: null, player, points, lineupStatus: "unrostered" };
  }).filter(Boolean);
  const candidates = fullLeaguePlayers.length ? fullLeaguePlayers : rosteredPlayers;
  return candidates
    .filter((item) => item.points > 0)
    .filter((item) => !teamFilter || teamFilter.has(item.player.team))
    .sort((a, b) => b.points - a.points)
    .slice(0, limit);
}

function topPprLeaderCopy(label, leader) {
  const player = `${leader.player.name} (${leader.points.toFixed(2)})`;
  if (!leader.roster) return `${label}: ${player} [[UNROSTERED]].`;
  const owner = ownerIdentityName(leader.roster, currentData.users);
  return `${label}: ${player} for ${owner}${lineupStatusMarker(leader)}.`;
}

function lineupStatusMarker(player) {
  if (player.lineupStatus === "benched") return " [[BENCHED]]";
  if (player.lineupStatus === "unrostered") return " [[UNROSTERED]]";
  return "";
}

function weekResultMarker(week, roster) {
  if (!roster) return "";
  const matchups = currentData?.matchupsByWeek?.[week] || [];
  const mine = matchups.find((matchup) => Number(matchup.roster_id) === Number(roster.roster_id));
  if (!mine) return "";
  const opponent = matchups.find((matchup) => (
    Number(matchup.roster_id) !== Number(roster.roster_id)
    && Number(matchup.matchup_id) === Number(mine.matchup_id)
  ));
  if (!opponent) return "";
  const mineScore = scoreFor(mine);
  const opponentScore = scoreFor(opponent);
  if (mineScore === opponentScore) return " [[DRAW]]";
  return mineScore > opponentScore ? " [[WIN]]" : " [[LOSS]]";
}

function finalGameScore(event) {
  const competitors = event.competitions?.[0]?.competitors || [];
  const away = competitors.find((competitor) => competitor.homeAway === "away");
  const home = competitors.find((competitor) => competitor.homeAway === "home");
  const awayScore = Number(away?.score);
  const homeScore = Number(home?.score);
  if (!Number.isFinite(awayScore) || !Number.isFinite(homeScore)) return "";
  return `${away?.team?.abbreviation || "Away"} ${awayScore}, ${home?.team?.abbreviation || "Home"} ${homeScore}`;
}

function teamNameChanges(current, archive) {
  return current.rosters
    .map((roster) => {
      const archived = archive.rosters.find((oldRoster) => oldRoster.owner_id === roster.owner_id);
      if (!archived) return null;
      const oldName = teamName(archived, archive.users);
      const newName = teamName(roster, current.users);
      return oldName !== newName ? { owner: ownerName(roster, current.users), oldName, newName } : null;
    })
    .filter(Boolean);
}

function currentSeasonHasResults() {
  return hasCompletedWeek(currentData?.rosters || [], currentData?.league || {});
}

function isPreseasonMode() {
  if (isHistoricalCurrentPreview()) return false;
  if (isDraftCompletePreview()) return false;
  return PAGE === "current" && !isModePreview() && currentDate() < new Date(DRAFT_DAY);
}

function isModePreview() {
  return Boolean(previewModeDefinition());
}

function isDraftCompletePreview() {
  return PAGE === "current" && DRAFT_COMPLETE_PREVIEW;
}

function isWeekCompletePreview() {
  return PAGE === "current" && WEEK_COMPLETE_PREVIEW;
}

function isHistoricalCurrentPreview() {
  return PAGE === "current" && (
    (SEASON_PREVIEW === "2025" && Number.isInteger(WEEK_PREVIEW) && WEEK_PREVIEW >= 1) ||
    isPresentationPreview()
  );
}

function previewWeek() {
  if (isPresentationPreview()) return 8;
  return isHistoricalCurrentPreview() ? clampWeek(WEEK_PREVIEW) : 0;
}

function isPresentationPreview() {
  return ["tnf", "friday", "saturday", "snf"].includes(PRESENTATION_PREVIEW);
}

function activeCurrentLeagueId() {
  return isHistoricalCurrentPreview() ? ARCHIVE_2025_LEAGUE_ID : CURRENT_LEAGUE_ID;
}

function currentPosition(roster, rosters, users = currentData?.users || []) {
  const rank = sortRosters(rosters, users).findIndex((item) => item.roster_id === roster.roster_id) + 1;
  return rank ? `#${rank}` : "--";
}

function currentMatchupStanding(roster, rosters) {
  if (!roster) return "--";
  const position = currentPosition(roster, rosters);
  const record = `${stat(roster, "wins")}-${stat(roster, "losses")}`;
  return `${position} · ${record}`;
}

function teamNameByRosterId(rosterId) {
  const roster = currentData?.rosters?.find((item) => Number(item.roster_id) === Number(rosterId));
  return roster ? teamName(roster, currentData.users) : "team view";
}

function managerNameByRosterId(rosterId) {
  const roster = currentData?.rosters?.find((item) => Number(item.roster_id) === Number(rosterId));
  return roster ? ownerIdentityName(roster, currentData.users) : "";
}

function isMatchupPreviewMode() {
  return currentData?.previewMode === "matchups";
}

function lastPlaceRoster(rosters) {
  return [...rosters].sort((a, b) => {
    const lossDiff = stat(b, "losses") - stat(a, "losses");
    if (lossDiff) return lossDiff;
    const winDiff = stat(a, "wins") - stat(b, "wins");
    if (winDiff) return winDiff;
    return totalPoints(a, "fpts") - totalPoints(b, "fpts");
  })[0];
}

function latestTransaction(transactions, types) {
  return transactions
    .filter((transaction) => types.includes(transaction.type))
    .sort((a, b) => b.created - a.created)[0];
}

function transactionHeadline(transaction, rosters, users) {
  if (!transaction) return "None found";
  const teams = (transaction.roster_ids || []).map((id) => rosterName(id, rosters, users)).join(" / ");
  const type = transaction.type === "trade" ? "Trade" : transaction.type === "waiver" ? "Waiver" : "Free agent";
  return `${type}: ${teams || "League move"}`;
}

function archiveTeamSummary(historyRow, data) {
  if (!historyRow) return "No 2025 row found for this team.";
  const rankText = `finished #${historyRow.rank}`;
  const pfRank = statRank(historyRow.roster, data.rosters, "fpts", "desc");
  const paRank = statRank(historyRow.roster, data.rosters, "fpts_against", "asc");
  return `${historyRow.team} ${rankText} at ${recordText(historyRow)}, ranked #${pfRank} in points for and #${paRank} in fewest points against.`;
}

function archiveRowManagerName(row, data) {
  if (!row?.roster || !data?.users) return "";
  return ownerIdentityName(row.roster, data.users);
}

function recordText(row) {
  return row.record?.replace(/-0$/, "") || "--";
}

function archiveQuirks(historyRow, data) {
  if (!historyRow) return `<p class="muted">No quirks available.</p>`;
  const roster = historyRow.roster;
  const quirks = [
    `${historyRow.finish}`,
    `#${statRank(roster, data.rosters, "fpts", "desc")} scoring offense`,
    `#${statRank(roster, data.rosters, "fpts_against", "asc")} luck/defense by PA`,
  ];
  if (historyRow.rosterId === data.history.champion?.rosterId) quirks.push("won the championship bracket");
  if (historyRow.rosterId === archiveToiletHolder(data)?.rosterId) quirks.push("ended as 💩 King");
  return `
    <ul class="player-list">
      ${quirks.map((quirk) => `<li><strong>${escapeHtml(quirk)}</strong><span>2025</span></li>`).join("")}
    </ul>
  `;
}

function archiveFinalProfile(roster, data) {
  const historyRow = historyForRoster(roster, data.history);
  if (!historyRow) return "No 2025 profile is available for this team.";
  const name = historyRow.team;
  const record = recordText(historyRow);
  const finish = ordinal(historyRow.rank);
  const champion = data.history.champion;
  const toiletHolder = archiveToiletHolder(data);
  const title = `${name} went ${record} in the regular season and finished ${finish}.`;

  if (historyRow.rosterId === champion?.rosterId) {
    const final = finalGame(data.winnersBracket);
    return `${title} EvianDon won the playoff bracket, finishing the run by beating ${rosterName(final?.l, data.rosters, data.users)} in the championship final.`;
  }

  if (historyRow.rosterId === toiletHolder?.rosterId) {
    const final = finalGame(data.losersBracket);
    const survivor = final ? rosterName(final.l, data.rosters, data.users) : "the Toilet Bowl survivor";
    return `${title} Papi Coop lost the Toilet Bowl final to ${survivor}, becoming the 2025 💩 King.`;
  }

  if (historyRow.rank <= 6) {
    const elimination = data.winnersBracket.find((game) => game.l === historyRow.rosterId);
    if (elimination) {
      return `${title} He made the playoff bracket and was knocked out by ${rosterName(elimination.w, data.rosters, data.users)} in ${roundLabel(elimination, "playoff")}.`;
    }
    return `${title} He made the playoff bracket and stayed alive deeper than his seed suggested.`;
  }

  const survival = [...data.losersBracket].reverse().find((game) => game.l === historyRow.rosterId);
  if (survival) {
    return `${title} He landed in the Toilet Bowl and survived by beating ${rosterName(opponentInGame(survival, historyRow.rosterId), data.rosters, data.users)} in ${roundLabel(survival, "poop")}.`;
  }

  const danger = data.losersBracket.find((game) => game.w === historyRow.rosterId);
  if (danger) {
    return `${title} He landed in the Toilet Bowl and was pushed toward danger by ${rosterName(opponentInGame(danger, historyRow.rosterId), data.rosters, data.users)} in ${roundLabel(danger, "poop")}.`;
  }

  return `${title} His playoff or Toilet Bowl path was not recorded in the bracket feed.`;
}

function draftedPlayersForRoster(roster, picks) {
  return picks
    .filter((pick) => Number(pick.roster_id) === Number(roster.roster_id))
    .sort((a, b) => a.pick_no - b.pick_no)
    .map((pick) => ({
      id: String(pick.player_id),
      name: `${pick.metadata?.first_name || ""} ${pick.metadata?.last_name || ""}`.trim() || String(pick.player_id),
      position: normalizeRosterPosition(pick.metadata?.position || ""),
      team: pick.metadata?.team || "",
      pick: pick.pick_no,
      round: pick.round,
    }))
    .sort((a, b) => positionSort(a.position) - positionSort(b.position) || a.name.localeCompare(b.name));
}

function finalPlayersForRoster(roster, players) {
  const reserveIds = new Set((roster.reserve || []).map(String));
  const playerIds = [...new Set([...(roster.players || []), ...(roster.reserve || [])].map(String))];
  return playerIds
    .filter((playerId) => playerId && playerId !== "0")
    .map((playerId) => {
      if (/^[A-Z]{2,3}$/.test(String(playerId))) {
        return { id: String(playerId), name: `${playerId} D/ST`, position: "D/ST", team: String(playerId), ir: reserveIds.has(String(playerId)) };
      }
      const summary = playerSummary(playerId, players);
      return summary ? { ...summary, position: normalizeRosterPosition(summary.position), id: String(playerId), ir: reserveIds.has(String(playerId)) } : null;
    })
    .filter(Boolean)
    .sort((a, b) => positionSort(a.position) - positionSort(b.position) || a.name.localeCompare(b.name));
}

function playerSimpleList(players, fallback) {
  if (!players?.length) return `<p class="muted">${escapeHtml(fallback)}</p>`;
  return `
    <ul class="player-list compact-player-list">
      ${players.map((player) => `<li>${playerNameHtml(player)}<span>${playerTagHtml(player)}</span></li>`).join("")}
    </ul>
  `;
}

function playerTagHtml(player) {
  const tags = [];
  if (player.position) tags.push(escapeHtml(player.position));
  if (player.team) tags.push(escapeHtml(player.team));
  if (player.ir) tags.push("IR");
  return tags.length ? tags.join(" · ") : "NFL";
}

function postseasonRecord(roster, data) {
  const historyRow = historyForRoster(roster, data.history);
  const bracket = historyRow?.rank <= 6 ? data.winnersBracket : data.losersBracket;
  return bracket.reduce(
    (record, game) => {
      if (game.w !== roster.roster_id && game.l !== roster.roster_id) return record;
      const won = historyRow?.rank <= 6 ? game.w === roster.roster_id : game.l === roster.roster_id;
      record[won ? "wins" : "losses"] += 1;
      return record;
    },
    { wins: 0, losses: 0 },
  );
}

function combinedRecord(roster, postseason) {
  return `${stat(roster, "wins") + postseason.wins}-${stat(roster, "losses") + postseason.losses}`;
}

function playoffFinish(roster, data) {
  const historyRow = historyForRoster(roster, data.history);
  if (!historyRow) return "--";
  if (historyRow.rosterId === data.history.champion?.rosterId) return "Playoff champion";
  if (historyRow.rosterId === data.history.runnerUp?.rosterId) return "Runner-up";
  if (historyRow.rosterId === archiveToiletHolder(data)?.rosterId) return "💩 King";
  if (historyRow.rosterId === data.history.toiletWinner?.rosterId) return "Toilet Bowl survivor";
  const bracket = historyRow.rank <= 6 ? data.winnersBracket : data.losersBracket;
  const placement = bracket.find((game) => game.p && (game.t1 === historyRow.rosterId || game.t2 === historyRow.rosterId));
  if (placement) {
    const place = finalPlace(historyRow, data);
    return ordinal(place);
  }
  return historyRow.rank <= 6 ? "Playoff team" : "Toilet Bowl";
}

function archiveToiletHolder(data) {
  const final = finalGame(data.losersBracket);
  const holderRosterId = final?.w || data.history.biggestLoser?.rosterId;
  return data.history.rows.find((row) => row.rosterId === holderRosterId) || data.history.biggestLoser;
}

function finalMatchupSummary(game, data, type) {
  const week = playoffWeekForRound(game?.r);
  const matchup = matchupForGame(game, data.matchupsByWeek[week] || []);
  const t1Name = rosterManagerName(game?.t1, data.rosters, data.users);
  const t2Name = rosterManagerName(game?.t2, data.rosters, data.users);
  const t1Score = scoreFor(matchup.find((item) => item.roster_id === game?.t1));
  const t2Score = scoreFor(matchup.find((item) => item.roster_id === game?.t2));

  if (type === "poop") {
    const king = rosterManagerName(game?.w, data.rosters, data.users);
    const survivor = rosterManagerName(game?.l, data.rosters, data.users);
    return {
      text: `${king} became 💩 King after losing the final matchup to ${survivor}.`,
      scores: [`${t1Name} ${formatScore(t1Score)}`, `${t2Name} ${formatScore(t2Score)}`],
    };
  }

  const winner = rosterManagerName(game?.w, data.rosters, data.users);
  const loser = rosterManagerName(game?.l, data.rosters, data.users);
  const margin = Math.abs(t1Score - t2Score);
  const marginText = Number.isFinite(margin) ? ` by a slim ${margin.toFixed(1)}pt margin` : "";
  return {
    text: `${winner} beat ${loser}${marginText} in the championship final.`,
    scores: [`${t1Name} ${formatScore(t1Score)}`, `${t2Name} ${formatScore(t2Score)}`],
  };
}

function matchupForGame(game, matchups) {
  if (!game) return [];
  const direct = matchups.filter((item) => item.matchup_id === game.m);
  if (direct.some((item) => item.roster_id === game.t1) && direct.some((item) => item.roster_id === game.t2)) return direct;
  return matchups.filter((item) => item.roster_id === game.t1 || item.roster_id === game.t2);
}

function playoffWeekForRound(round) {
  return Number(round || 1) + 14;
}

function formatScore(score) {
  return Number(score || 0).toFixed(2).replace(/\.00$/, "");
}

function finalFinishLabel(row, data) {
  const place = finalPlace(row, data);
  if (!place) return row.finish;
  let label = ordinal(place);
  if (row.rosterId === data.history.champion?.rosterId) label = "🏆";
  if (row.rosterId === archiveToiletHolder(data)?.rosterId) label = "💩 King";
  const movement = Number(row.rank) - Number(place);
  if (!Number.isFinite(movement) || movement === 0) return label;
  return `${label} ${movement > 0 ? "▲" : "▼"}${Math.abs(movement)}`;
}

function finishMovementClass(row, data) {
  const place = finalPlace(row, data);
  const movement = Number(row.rank) - Number(place);
  if (!Number.isFinite(movement) || movement === 0) return "finish-move same";
  return `finish-move ${movement > 0 ? "up" : "down"}`;
}

function finalPlace(row, data) {
  const id = row.rosterId;
  const winPlacement = playoffPlacement(id, data.winnersBracket, true);
  if (winPlacement) return winPlacement;
  const loserPlacement = playoffPlacement(id, data.losersBracket, false);
  if (loserPlacement) return 6 + loserPlacement;
  return row.rank;
}

function playoffPlacement(rosterId, bracket, normalWinner) {
  for (const game of bracket) {
    if (!game.p || (game.t1 !== rosterId && game.t2 !== rosterId)) continue;
    const badSideWon = game.w === rosterId;
    if (normalWinner) return badSideWon ? game.p : game.p + 1;
    const survivorSlot = 6 - game.p;
    return badSideWon ? survivorSlot + 1 : survivorSlot;
  }
  return null;
}

function opponentInGame(game, rosterId) {
  return game.t1 === rosterId ? game.t2 : game.t1;
}

function draftTeamMap(picks) {
  return new Map(
    picks
      .filter((pick) => pick.player_id && pick.metadata?.team)
      .map((pick) => [String(pick.player_id), pick.metadata.team]),
  );
}

function roundLabel(game, bracketType) {
  if (!game) return bracketType === "poop" ? "the Toilet Bowl" : "the playoff bracket";
  if (bracketType === "playoff") {
    if (game.p === 1) return "the championship final";
    if (game.p === 3) return "the third-place game";
    if (game.p === 5) return "the fifth-place game";
    return game.r === 1 ? "the playoff quarterfinal" : "the playoff semifinal";
  }
  if (game.p === 1) return "the Toilet Bowl final";
  if (game.p === 3) return "the Toilet Bowl third-place game";
  if (game.p === 5) return "the Toilet Bowl fifth-place game";
  return game.r === 1 ? "the first Toilet Bowl round" : "the second Toilet Bowl round";
}

function ordinal(value) {
  const number = Number(value);
  const suffix = number % 10 === 1 && number % 100 !== 11 ? "st" : number % 10 === 2 && number % 100 !== 12 ? "nd" : number % 10 === 3 && number % 100 !== 13 ? "rd" : "th";
  return `${number}${suffix}`;
}

function positionSort(position) {
  return { QB: 1, RB: 2, WR: 3, TE: 4, K: 5, "D/ST": 6, DEF: 6 }[normalizeRosterPosition(position)] || 9;
}

function normalizeRosterPosition(position) {
  if (position === "DEF") return "D/ST";
  return position || "";
}

function statRank(roster, rosters, key, direction) {
  const sorted = [...rosters].sort((a, b) => {
    const diff = totalPoints(a, key) - totalPoints(b, key);
    return direction === "asc" ? diff : -diff;
  });
  return sorted.findIndex((item) => item.roster_id === roster.roster_id) + 1;
}

function playHolidayParticles(schedule) {
  if (!schedule?.particles || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const layer = document.createElement("div");
  layer.className = "thanksgiving-leaves";
  layer.setAttribute("aria-hidden", "true");
  const particles = schedule.particles;
  for (let index = 0; index < 16; index += 1) {
    const leaf = document.createElement("span");
    leaf.textContent = particles[index % particles.length];
    leaf.style.setProperty("--leaf-x", `${(index + Math.random()) * 6.25}%`);
    leaf.style.setProperty("--leaf-drift", `${Math.round(Math.random() * 100 - 50)}px`);
    leaf.style.setProperty("--leaf-delay", `${(Math.random() * 1.2).toFixed(2)}s`);
    leaf.style.setProperty("--leaf-time", `${(2.6 + Math.random() * 1.3).toFixed(2)}s`);
    leaf.style.setProperty("--leaf-size", `${(0.85 + Math.random() * 0.65).toFixed(2)}rem`);
    layer.appendChild(leaf);
  }
  document.body.appendChild(layer);
  window.setTimeout(() => layer.remove(), 5300);
}

function thanksgivingWeekendDate() {
  if (PAGE !== "current" || PRESENTATION_PREVIEW || isHistoricalCurrentPreview() || isPreseasonMode()) return "";
  const { year, month, day } = easternParts(modeRolloverDate());
  return year === 2026 && month === 11 && day >= 25 && day <= 30 ? day : 0;
}

function featuredFootballSchedule() {
  if (PAGE !== "current" || PRESENTATION_PREVIEW || isHistoricalCurrentPreview() || isPreseasonMode()) return null;
  const { year, month, day } = easternParts(modeRolloverDate());
  if (year !== 2026) return null;
  if (thanksgivingWeekendDate()) return {
    week: 12, month, day, end: 30, watchStart: day===28?29:day, watchEnd: day===28||day===29?30:day,
    particles: ["🍁", "🍂"],
    feature: {
      25: ["Wednesday Night Football", "GB @ LAR"], 26: ["Thanksgiving Night Football", "KC @ BUF"],
      27: ["Black Friday Football", "DEN @ PIT"], 28: ["Sunday Night Football Preview", "LV @ CLE"],
      29: ["Sunday Night Football", "LV @ CLE"], 30: ["Monday Night Football", "CAR @ TB"],
    }[day],
    dayLabels: { 26: "Thanksgiving, Nov 26", 27: "Black Friday, Nov 27" },
  };
  if (month === 12 && day >= 18 && day <= 21) return {
    week: 15, month, day, end: 21, watchStart: Math.max(day, 19), watchEnd: day === 20 ? 21 : Math.max(day, 19),
    feature: {
      18: ["Saturday Football Preview", "SEA @ PHI"], 19: ["Saturday Football Doubleheader", "SEA @ PHI"],
      20: ["Sunday Night Football", "DET @ MIN"], 21: ["Monday Night Football", "NE @ KC"],
    }[day],
  };
  if (month === 12 && day >= 24 && day <= 28) return {
    week: 16, month, day, end: 28, watchStart: day, watchEnd: day === 27 ? 28 : day,
    theme: "christmas", particles: ["❄️", "✦"],
    feature: {
      24: ["Christmas Eve Football", "HOU @ PHI"], 25: ["Christmas Day Tripleheader", "GB @ CHI"],
      26: ["Saturday Football Doubleheader", "CIN @ IND"], 27: ["Sunday Night Football", "JAX @ DAL"],
      28: ["Monday Night Football", "NYG @ DET"],
    }[day],
    dayLabels: { 24: "Christmas Eve, Dec 24", 25: "Christmas Day, Dec 25" },
  };
  return null;
}

function featuredFootballGames(events, schedule) {
  return events.filter(event => {
    const kickoff = easternParts(event.date);
    return kickoff.year === 2026 && kickoff.month === schedule.month && kickoff.day >= schedule.day && kickoff.day <= schedule.end;
  }).sort((a,b)=>new Date(a.date)-new Date(b.date));
}

function renderFeaturedFootballSchedule(events) {
  const panel = document.querySelector("#thanksgiving-weekend");
  if (!panel) return;
  const schedule = featuredFootballSchedule();
  panel.hidden = !schedule;
  if (!schedule) return;
  setHeroCopy("");
  const games = featuredFootballGames(events, schedule);
  const [label, matchup] = schedule.feature;
  const featured = games.find(event=>event.shortName===matchup);
  if (!featured) {
    panel.innerHTML = "";
    panel.hidden = true;
    return;
  }
  const wasExpanded = panel.querySelector("details")?.open;
  const game = parseGame(featured);
  const kickoff = new Intl.DateTimeFormat(undefined, {
    timeZone: displayTimeZone(), hour: "numeric", minute: "2-digit",
  });
  const days = groupBy(games, (event) => easternParts(event.date).day);
  const dayLabel=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",weekday:"long",month:"short",day:"numeric"});
  panel.innerHTML = `
    <div class="holiday-feature">
      <p class="eyebrow">${label}</p>
      <h2>${escapeHtml(game.shortName)}</h2>
      <p>${escapeHtml([game.kickoff, game.broadcast, featured.status.type.state === "pre" ? "" : game.status].filter(Boolean).join(" · "))}</p>
    </div>
    ${games.length > 1 ? `<details class="holiday-next-up"${wasExpanded ? " open" : ""}>
      <summary>Next Up <span>${games.length} games</span></summary>
      <div class="holiday-days">${[...days].map(([date, slate]) => `
        <section>
          <h3>${escapeHtml(schedule.dayLabels?.[date]||dayLabel.format(new Date(slate[0].date)))}</h3>
          <ul>${slate.map((event) => {
            const item = parseGame(event);
            const state = event.status.type.state;
            const timing = `${kickoff.format(new Date(event.date))} ${localTimezoneLabel()}`;
            return `<li><strong>${escapeHtml(item.shortName)}</strong><span>${escapeHtml([timing, item.broadcast, state === "pre" ? "" : item.status].filter(Boolean).join(" · "))}</span></li>`;
          }).join("")}</ul>
        </section>`).join("")}</div>
    </details>` : ""}`;
}

function detectFootballMode(events) {
  const preview = previewModeDefinition();
  if (preview) return preview;
  if (isPreseasonMode()) return modeDefinition("preseason");
  const today = modeRolloverParts();
  const month = today.month - 1;
  const day = today.weekday;
  const holiday = thanksgivingWeekendDate();
  const isThanksgiving = holiday ? holiday === 26 : month === 10 && day === 4 && today.day >= 22 && today.day <= 28;
  const liveOrToday = events.filter((event) => isToday(event.date) || event.status?.type?.state === "in");
  const isPlayoffs = liveOrToday.some((event) => event.season?.type === 3);

  if (isThanksgiving) {
    return {
      key: "thanksgiving",
      label: "Thanksgiving mode",
      title: "Thanksgiving Football Board",
      copy: "",
      isGameday: true,
    };
  }
  if (isPlayoffs) {
    return {
      key: "playoffs",
      label: "Playoff mode",
      title: "Win-or-Go-Home Watch",
      copy: "",
      isGameday: true,
    };
  }
  return modeDefinition(["snf", "mnf", "tuesday", "wednesday", "tnf", "friday", "saturday"][day] || "midweek");
}

function previewModeDefinition() {
  if (PRESENTATION_PREVIEW === "wednesday") return modeDefinition("wednesday");
  if (PRESENTATION_PREVIEW === "tnf") return modeDefinition("tnf");
  if (PRESENTATION_PREVIEW === "friday") return modeDefinition("friday");
  if (PRESENTATION_PREVIEW === "saturday") return modeDefinition("saturday");
  if (PRESENTATION_PREVIEW === "snf") return modeDefinition("snf");
  return null;
}

function historicalPreviewNflEvents() {
  if (!isHistoricalCurrentPreview()) return null;
  if (PRESENTATION_PREVIEW === "tnf") return presentationTnfEvents();
  if (PRESENTATION_PREVIEW === "friday") return presentationFridayEvents();
  if (PRESENTATION_PREVIEW === "saturday") return presentationSaturdayEvents();
  if (PRESENTATION_PREVIEW === "snf") return presentationSnfEvents();
  if (SEASON_PREVIEW === "2025" && previewWeek() === 8) {
    return [
      {
        id: "2025-week8-tnf-min-lac",
        date: "2025-10-24T00:15:00Z",
        shortName: "MIN @ LAC",
        name: "Minnesota Vikings at Los Angeles Chargers",
        season: { year: 2025, type: 2 },
        status: { type: { state: "pre", description: "Scheduled", shortDetail: formatKickoff("2025-10-24T00:15:00Z") } },
        competitions: [
          {
            broadcast: "Prime Video",
            competitors: [
              { homeAway: "away", team: { abbreviation: "MIN", displayName: "Minnesota Vikings" } },
              { homeAway: "home", team: { abbreviation: "LAC", displayName: "Los Angeles Chargers" } },
            ],
          },
        ],
      },
    ];
  }
  return null;
}

function presentationTnfEvents() {
  return [
    presentationEvent("2025-week8-tnf-min-lac", "2025-10-24T00:15:00Z", "MIN @ LAC", "Minnesota Vikings at Los Angeles Chargers", "MIN", "LAC", "Prime Video"),
  ];
}

function presentationFridayEvents() {
  return [
    presentationEvent("2025-week8-fri-recap-min-lac", "2025-10-24T00:15:00Z", "MIN @ LAC", "Minnesota Vikings at Los Angeles Chargers", "MIN", "LAC", "Prime Video", "post"),
    ...presentationSnfEvents(),
  ];
}

function presentationSaturdayEvents() {
  return presentationSnfEvents();
}

function presentationSnfEvents() {
  return [
    presentationEvent("2025-week8-sun-early-atl-mia", "2025-10-26T17:00:00Z", "ATL @ MIA", "Atlanta Falcons at Miami Dolphins", "ATL", "MIA", "FOX"),
    presentationEvent("2025-week8-sun-early-nyj-cin", "2025-10-26T17:00:00Z", "NYJ @ CIN", "New York Jets at Cincinnati Bengals", "NYJ", "CIN", "CBS"),
    presentationEvent("2025-week8-sun-early-cle-ne", "2025-10-26T17:00:00Z", "CLE @ NE", "Cleveland Browns at New England Patriots", "CLE", "NE", "CBS"),
    presentationEvent("2025-week8-sun-early-chi-bal", "2025-10-26T17:00:00Z", "CHI @ BAL", "Chicago Bears at Baltimore Ravens", "CHI", "BAL", "CBS"),
    presentationEvent("2025-week8-sun-late-dal-den", "2025-10-26T20:25:00Z", "DAL @ DEN", "Dallas Cowboys at Denver Broncos", "DAL", "DEN", "FOX"),
    presentationEvent("2025-week8-sun-late-gb-pit", "2025-10-27T00:20:00Z", "GB @ PIT", "Green Bay Packers at Pittsburgh Steelers", "GB", "PIT", "NBC"),
  ];
}

function presentationEvent(id, date, shortName, name, away, home, broadcast, state = "pre") {
  const final = state === "post";
  return {
    id,
    date,
    shortName,
    name,
    season: { year: 2025, type: 2 },
    status: { type: { state, description: final ? "Final" : "Scheduled", shortDetail: final ? "Final" : formatKickoff(date) } },
    competitions: [
      {
        broadcast,
        competitors: [
          { homeAway: "away", team: { abbreviation: away, displayName: `${away} Football` } },
          { homeAway: "home", team: { abbreviation: home, displayName: `${home} Football` } },
        ],
      },
    ],
  };
}

function modeDefinition(key) {
  const modes = {
    preseason: {
      key: "midweek",
      label: "Preseason mode",
      title: "Preseason Board",
      copy: "",
      isGameday: false,
    },
    midweek: {
      key: "midweek",
      label: "Midweek mode",
      title: "Midweek Board",
      copy: "",
      isGameday: false,
    },
    tuesday: {
      key: "midweek",
      label: "Tuesday",
      title: "Waiver Tuesday",
      copy: "",
      isGameday: false,
      weekLabelPrefix: "Tuesday",
    },
    wednesday: {
      key: "midweek",
      label: "Wednesday",
      title: "Wednesday Football Board",
      copy: "",
      isGameday: true,
      weekLabelPrefix: "Wednesday",
    },
    tnf: {
      key: "tnf",
      label: "Thursday",
      title: "TNF Preview",
      copy: "",
      isGameday: true,
      weekLabelPrefix: "Thursday",
    },
    friday: {
      key: "midweekend",
      label: "Friday",
      title: "Friday Reset",
      copy: "",
      isGameday: false,
      weekLabelPrefix: "Friday",
    },
    saturday: {
      key: "midweekend",
      label: "Saturday",
      title: "Saturday Setup",
      copy: "",
      isGameday: false,
      weekLabelPrefix: "Saturday",
    },
    midweekend: {
      key: "midweekend",
      label: "Midweekend mode",
      title: "Midweekend Mode",
      copy: "",
      isGameday: false,
    },
    snf: {
      key: "snf",
      label: "Sunday",
      title: "Sunday War Room",
      copy: "",
      isGameday: true,
      weekLabelPrefix: "Sunday",
    },
    mnf: {
      key: "mnf",
      label: "Monday",
      title: "MNF Sweat",
      copy: "",
      isGameday: true,
      weekLabelPrefix: "Monday",
    },
    "snf-preview": {
      key: "snf",
      label: "SNF preview",
      title: "SNF Preview",
      copy: "",
      isGameday: false,
    },
  };
  return modes[key] || modes.midweek;
}

function applyModeTheme(mode) {
  document.body.dataset.theme = featuredFootballSchedule()?.theme || mode.key;
}

function renderHeroMode(mode) {
  if (els.heroModeLabel && mode?.label) {
    els.heroModeLabel.textContent = isFinalsMode() ? "Finals Week"
      : featuredFootballSchedule()?.theme === "christmas" ? "Christmas Week"
      : thanksgivingWeekendDate() === 26 ? "Thanksgiving Football"
      : PAGE === "current" && !isPreseasonMode() ? weekdayName() : mode.label;
  }
}

function managerDatabaseHref(manager) {
  if (!manager || manager === "Sleeper owner") return "";
  const slug = manager.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return slug ? `./managers.html#${slug}` : "";
}

function renderSnapshotManager(element, manager) {
  const href = managerDatabaseHref(manager);
  if (!href) {
    element.textContent = manager || "--";
    return;
  }

  const link = document.createElement("a");
  link.href = href;
  link.textContent = manager;
  const color = window.waxballManagerColor?.(manager);
  if (color) link.style.color = color;
  element.replaceChildren(link);
}

function renderLeagueAvatar(league) {
  const avatarSrc = league?.avatar ? `https://sleepercdn.com/avatars/thumbs/${league.avatar}` : WAXBALL_AVATAR_SRC;
  setSiteAvatar(WAXBALL_AVATAR_SRC);
  if (!els.brandMark) return;
  els.brandMark.innerHTML = `<img alt="" src="${avatarSrc}" />`;
  els.brandMark.classList.add("has-image");
}

function sleeperLeagueUrl(league) {
  if (!league?.league_id) return "https://sleeper.com/";
  const suffix = league.status === "pre_draft" ? "/predraft" : "";
  return `https://sleeper.com/leagues/${league.league_id}${suffix}`;
}

function setSiteAvatar(src) {
  const icon = document.querySelector('link[rel="icon"]') || document.createElement("link");
  icon.rel = "icon";
  icon.href = src;
  icon.type = "image/png";
  if (!icon.parentNode) document.head.appendChild(icon);

  const touchIcon = document.querySelector('link[rel="apple-touch-icon"]') || document.createElement("link");
  touchIcon.rel = "apple-touch-icon";
  touchIcon.href = src;
  if (!touchIcon.parentNode) document.head.appendChild(touchIcon);
}

function hasCompletedWeek(rosters, league) {
  if (league.status === "pre_draft") return false;
  return rosters.some((roster) => stat(roster, "wins") || stat(roster, "losses") || totalPoints(roster, "fpts"));
}

function featuredFootballWatchDate(date, schedule) {
  const kickoff = easternParts(date);
  return kickoff.year === 2026 && kickoff.month === schedule.month
    && kickoff.day >= schedule.watchStart && kickoff.day <= schedule.watchEnd;
}
function nextMatchdayGames(events) {
  const schedule = featuredFootballSchedule();
  if (schedule) {
    return featuredFootballGames(events, schedule).filter(event=>featuredFootballWatchDate(event.date,schedule));
  }
  const targetEvents = targetGameWindowEvents(events);
  if (targetEvents.length) {
    return targetEvents;
  }
  if (PAGE === "current" && targetMatchdayWeekdays(events).length) return [];
  const todayKey = easternDateKey();
  const upcoming = events
    .filter((event) => event.status?.type?.state === "in" || easternDateKey(event.date) >= todayKey)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  const source = upcoming.length ? upcoming : events.slice().sort((a, b) => new Date(a.date) - new Date(b.date));
  const first = source[0];
  if (!first) return [];
  const key = easternDateKey(first.date);
  return source.filter((event) => easternDateKey(event.date) === key);
}

function targetGameWindowEvents(events) {
  if (PAGE !== "current") return [];
  const todayKey = modeDateKey();
  const targetWeekdays = targetMatchdayWeekdays(events);
  if (!targetWeekdays.length) return [];
  const earliestKey = targetWeekdays.includes(3) && targetWeekdays.includes(4)
    ? displayDateKey(fantasyWeekWindowStart())
    : todayKey;
  return (events || [])
    .filter((event) => {
      const key = displayDateKey(event.date);
      if (event.status?.type?.state === "post" && key !== todayKey) return false;
      const eventDay = datePartsForZone(event.date, displayTimeZone()).weekday;
      return key >= earliestKey && targetWeekdays.includes(eventDay);
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date));
}

function targetMatchdayWeekdays(events) {
  const todayKey = modeDateKey();
  const upcoming = (events || [])
    .filter((event) => event.status?.type?.state === "in" || displayDateKey(event.date) >= todayKey)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  const referenceDay = isPreseasonMode() && upcoming[0]
    ? datePartsForZone(upcoming[0].date, displayTimeZone()).weekday
    : modeRolloverParts().weekday;
  const windows = {
    2: [3, 4],
    3: [4],
    4: [4],
    5: [0, 1],
    6: [0, 1],
    0: [0, 1],
    1: [1],
  };
  return windows[referenceDay] || [];
}

function isTuesdayMode() {
  return PAGE === "current" && !isPreseasonMode() && modeRolloverParts().weekday === 2;
}

function isTuesdayWeekPreviewActive() {
  return isTuesdayMode() && previewedWeek && Number(previewedWeek) === Number(currentWeek);
}

function tuesdayRecapWeek() {
  if (!isTuesdayMode()) return 0;
  const completed = completedThroughCurrentSeasonWeek();
  return Math.max(completed, latestScoredMatchupWeek());
}

function latestScoredMatchupWeek() {
  if (!currentData?.matchupsByWeek) return 0;
  return Object.keys(currentData.matchupsByWeek)
    .map(Number)
    .filter((week) => week > 0 && hasScoredMatchupWeek(week))
    .sort((a, b) => b - a)[0] || 0;
}

function hasScoredMatchupWeek(week) {
  const matchups = currentData?.matchupsByWeek?.[week] || [];
  const groups = Array.from(groupBy(matchups, (matchup) => matchup.matchup_id || matchup.roster_id).values());
  return groups.some((pair) => pair?.[0] && pair?.[1] && (scoreFor(pair[0]) > 0 || scoreFor(pair[1]) > 0));
}

function weekdayName(value = currentDate()) {
  return new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: displayTimeZone() }).format(modeRolloverDate(value));
}

function isFantasyRelevantArticle(article) {
  const text = `${article.headline || ""} ${article.description || ""}`.toLowerCase();
  return /injur|fantasy|depth|camp|starter|questionable|doubtful|out\b|ir\b|holdout|contract|suspension|waiver/.test(text);
}

function parseGame(event) {
  const competition = event.competitions?.[0] || {};
  const status = event.status?.type?.shortDetail || event.status?.type?.description || "Scheduled";
  const odds = competition.odds?.[0]?.details || "";
  return {
    shortName: event.shortName || event.name || "NFL game",
    kickoff: formatKickoff(event.date),
    status,
    broadcast: competition.broadcast || competition.broadcasts?.[0]?.names?.join(", ") || "",
    odds,
    watchNote: watchNoteForGame(event),
  };
}

function watchNoteForGame(event) {
  const competition = event.competitions?.[0] || {};
  const total = competition.odds?.[0]?.overUnder;
  if (event.status?.type?.state === "in") return "Live game: monitor usage, red-zone trips, injuries, and late-swap fallout.";
  if (total && Number(total) >= 47) return "Higher-total environment: prioritize skill players tied to passing volume and red-zone roles.";
  if (event.status?.type?.state === "pre") return "Before kickoff: confirm inactives, weather, and any last-minute depth chart surprises.";
  return "Review snap roles, injury reports, and matchup leverage for fantasy decisions.";
}

function selectedTeamMatchup(roster, matchups, rosters, users, options = {}) {
  if (currentData?.league.status === "pre_draft") {
    return {
      title: "Pre-draft",
      detail: "Matchups will populate after the draft and Sleeper schedule generation.",
      deltaLabel: "Status",
      deltaValue: "Pending",
      deltaClass: "neutral",
    };
  }
  const mine = matchups.find((matchup) => matchup.roster_id === roster.roster_id);
  if (!mine) return { title: "No matchup posted", detail: "Sleeper has not published this matchup yet.", deltaLabel: "Status", deltaValue: "Pending", deltaClass: "neutral" };
  const opponent = matchups.find((matchup) => matchup.matchup_id === mine.matchup_id && matchup.roster_id !== roster.roster_id);
  if (!opponent) return { title: "Bye or solo matchup", detail: `${teamName(roster, users)} has no opponent attached in Sleeper for this week.`, mine, deltaLabel: "Status", deltaValue: "Solo", deltaClass: "neutral" };
  const opponentRoster = rosters.find((item) => item.roster_id === opponent.roster_id);
  const mineScore = scoreFor(mine);
  const opponentScore = scoreFor(opponent);
  const diff = mineScore - opponentScore;
  const showScores = options.forceScores || shouldShowMatchupScores();
  const deltaValue = isMatchupPreviewMode() && !showScores ? "0.00" : Math.abs(diff).toFixed(2);
  const deltaLabel = diff > 0 ? "Ahead by" : diff < 0 ? "Behind by" : "Tied";
  const deltaClass = diff > 0 ? "ahead" : diff < 0 ? "behind" : "neutral";
  if (isMatchupPreviewMode()) {
    return {
      title: `${teamName(roster, users)} vs ${teamName(opponentRoster, users)}`,
      detail: "",
      mine,
      opponent,
      opponentRoster,
      deltaLabel: showScores ? deltaLabel : "Pregame",
      deltaValue,
      deltaClass: showScores ? deltaClass : "neutral",
    };
  }
  return {
    title: `${teamName(roster, users)} vs ${teamName(opponentRoster, users)}`,
    detail: showScores
      ? matchupResultText(roster, opponentRoster, users, mineScore, opponentScore, { final: isDisplayedMatchupFinal() })
      : "",
    mine,
    opponent,
    opponentRoster,
    deltaLabel,
    deltaValue,
    deltaClass,
  };
}

function shouldShowMatchupScores() {
  if (isHistoricalCurrentPreview() && nflData?.mode?.key === "tnf") return false;
  if (PAGE === "current" && !isPreseasonMode()) return hasCompletedGameInCurrentWeekWindow();
  if (isMatchupPreviewMode()) return ["midweekend", "snf", "mnf"].includes(nflData?.mode?.key);
  return (nflData?.events || []).some((event) => event.status?.type?.state === "post");
}

function hasCompletedGameInCurrentWeekWindow() {
  const day = easternParts().weekday;
  if (!featuredFootballSchedule() && (day === 2 || day === 3)) return false;
  return (nflData?.events || []).some((event) => {
    if (event.status?.type?.state !== "post") return false;
    const date = new Date(event.date);
    return date >= fantasyWeekWindowStart() && date <= currentDate();
  });
}

function fantasyWeekWindowStart() {
  const now = currentDate();
  const day = easternParts(now).weekday;
  const daysSinceTuesday = (day + 5) % 7;
  const start = new Date(now);
  start.setDate(start.getDate() - daysSinceTuesday);
  start.setHours(0, 0, 0, 0);
  return start;
}

function isDisplayedMatchupFinal() {
  if (PAGE !== "current" || isHistoricalCurrentPreview()) return true;
  if (isWeekCompletePreview()) return true;
  const lastScored = Number(currentData?.league?.settings?.last_scored_leg || 0);
  if (lastScored >= currentWeek) return true;
  return Number(currentWeek) < Number(currentData?.week || currentWeek);
}

function isMatchupWeekCompleted(week) {
  const targetWeek = Number(week || 0);
  if (!targetWeek || !currentData?.league) return false;
  if (isWeekCompletePreview() && targetWeek <= Number(weekCompleteThrough || currentWeek || 0)) return true;
  const lastScored = Number(currentData.league.settings?.last_scored_leg || 0);
  const completedThrough = completedThroughCurrentSeasonWeek();
  return targetWeek <= Math.max(lastScored, completedThrough);
}

function matchupResultText(roster, opponentRoster, users, mineScore, opponentScore, options = {}) {
  const margin = Math.abs(mineScore - opponentScore).toFixed(2);
  if (!options.final) {
    return `${teamName(roster, users)} ${mineScore.toFixed(2)} - ${teamName(opponentRoster, users)} ${opponentScore.toFixed(2)}.`;
  }
  if (mineScore > opponentScore) {
    return `${teamName(roster, users)} won by ${margin}.`;
  }
  if (mineScore < opponentScore) {
    return `${teamName(roster, users)} lost to ${teamName(opponentRoster, users)} by ${margin}.`;
  }
  return `${teamName(roster, users)} tied ${teamName(opponentRoster, users)}.`;
}

function shouldShowPlayersToWatch() {
  return nextMatchdayGames(nflData?.events || []).length > 0;
}

function matchupScoreBadge(matchup) {
  if (!shouldShowMatchupScores()) {
    return "";
  }
  return `
    <div class="matchup-delta ${matchup.deltaClass}">
      <span>${escapeHtml(matchup.deltaLabel)}</span>
      <strong>${escapeHtml(matchup.deltaValue)}</strong>
    </div>
  `;
}

function matchupHistoryPanel(roster, opponentRoster, users, options = {}) {
  if (!roster || !opponentRoster) return "";
  const firstManager = ownerIdentityName(roster, users);
  const secondManager = ownerIdentityName(opponentRoster, users);
  const summary = managerMatchupHistory(firstManager, secondManager);
  const heatLabel = options.heatedRivalry ? `<span class="heated-rivalry-pill">Heated rivalry</span>` : "";
  if (!summary.games.length) {
    return `
      <div class="matchup-history-card ${options.heatedRivalry ? "heated" : ""}">
        <span class="metric-label">Manager history</span>
        <strong>First meeting</strong>
        <p>${escapeHtml(firstManager)} and ${escapeHtml(secondManager)} have no completed Waxball matchup on record.</p>
      </div>
    `;
  }
  const last = summary.games.at(-1);
  const waxStats = waxStatHighlightsForSeries(summary);
  const changedStats = options.recapWeek
    ? waxStats.filter((stat) => Number(stat.game?.season) === Number(currentData?.league?.season || 2026) && Number(stat.game?.week) === Number(options.recapWeek))
    : [];
  const rivalryUrl = rivalryPageUrl(firstManager, secondManager);
  const scoreDelta = options.recapWeek ? rivalryScoreChangeText(firstManager, secondManager, options.recapWeek) : "";
  const lastMeetingTile = options.recapWeek ? "" : `
        <div>
          <span>Last meeting</span>
          <b>${escapeHtml(h2hGameLabel(last))}</b>
          <em>${escapeHtml(h2hResultText(last))}</em>
        </div>
  `;
  return `
    <div class="matchup-history-card ${options.heatedRivalry ? "heated" : ""}">
      <span class="metric-label">Manager history</span>${heatLabel}
      <strong>${escapeHtml(firstManager)} ${escapeHtml(formatH2HRecord(summary))} ${escapeHtml(secondManager)}</strong>
      <div class="matchup-history-facts">
        ${lastMeetingTile}
        <div>
          <span>Rivalry score</span>
          <a class="matchup-rivalry-link" href="${rivalryUrl}"><b>${rivalryScoreOutOf100(summary)}/100${scoreDelta ? ` (${scoreDelta})` : ""}</b></a>
        </div>
        ${changedStats.length ? `
          <div class="matchup-wax-stats changed">
            <span>Changed this week</span>
            ${changedStats.map((stat) => `<b>${escapeHtml(stat.label)}</b><em>${escapeHtml(stat.detail)}</em>`).join("")}
          </div>
        ` : ""}
        ${waxStats.length ? `
          <div class="matchup-wax-stats">
            <span>Wax Stats</span>
            ${waxStats.map((stat) => `<b>${escapeHtml(stat.label)}</b><em>${escapeHtml(stat.detail)}</em>`).join("")}
          </div>
        ` : ""}
      </div>
    </div>
  `;
}

function heatedRivalryKeys(groups, rosters, users) {
  const scored = groups
    .map((pair) => ({ key: matchupPairKey(pair), score: rivalryScoreForMatchupPair(pair, rosters, users) }))
    .filter((item) => item.key && item.score > 0);
  if (!scored.length) return new Set();
  const highest = Math.max(...scored.map((item) => item.score));
  return new Set(scored.filter((item) => item.score === highest).map((item) => item.key));
}

function isHeatedSelectedMatchup(matchup, matchups, rosters, users) {
  if (!matchup?.mine || !matchup?.opponent) return false;
  const grouped = groupBy(matchups, (item) => item.matchup_id || item.roster_id);
  const groups = Array.from(grouped.values());
  return heatedRivalryKeys(groups, rosters, users).has(matchupPairKey([matchup.mine, matchup.opponent]));
}

function matchupPairKey(pair) {
  if (!pair?.[0]?.roster_id || !pair?.[1]?.roster_id) return "";
  return pair
    .map((matchup) => Number(matchup.roster_id))
    .sort((a, b) => a - b)
    .join("-");
}

function rivalryScoreForMatchupPair(pair, rosters, users) {
  const [first, second] = pair || [];
  if (!first || !second) return 0;
  const firstRoster = rosters.find((item) => item.roster_id === first.roster_id);
  const secondRoster = rosters.find((item) => item.roster_id === second.roster_id);
  if (!firstRoster || !secondRoster) return 0;
  const summary = managerMatchupHistory(ownerIdentityName(firstRoster, users), ownerIdentityName(secondRoster, users));
  return summary.games.length ? rivalryScoreOutOf100(summary) : 0;
}

function matchupHistoryLine(first, second, rosters, users, options = {}) {
  if (!first || !second) return "";
  const firstRoster = rosters.find((item) => item.roster_id === first.roster_id);
  const secondRoster = rosters.find((item) => item.roster_id === second.roster_id);
  if (!firstRoster || !secondRoster) return "";
  const firstManager = ownerIdentityName(firstRoster, users);
  const secondManager = ownerIdentityName(secondRoster, users);
  const summary = managerMatchupHistory(firstManager, secondManager);
  const scoreDelta = options.recapWeek ? rivalryScoreChangeText(firstManager, secondManager, options.recapWeek) : "";
  if (!summary.games.length) {
    return `
      <div class="matchup-history-line ${options.heatedRivalry ? "heated" : ""}">
        <div class="matchup-history-record">
          <span>H2H</span>
          <strong>First meeting</strong>
        </div>
      </div>
    `;
  }
  const rivalryUrl = rivalryPageUrl(firstManager, secondManager);
  return `
    <div class="matchup-history-line ${options.heatedRivalry ? "heated" : ""}">
      <div class="matchup-history-record">
        <span>H2H</span>
        <strong>${escapeHtml(compactManagerName(firstManager))} ${escapeHtml(formatH2HRecord(summary))} ${escapeHtml(compactManagerName(secondManager))}</strong>
      </div>
      <div class="matchup-history-score">
        <a class="matchup-rivalry-link" href="${rivalryUrl}"><em>Rivalry score ${rivalryScoreOutOf100(summary)}/100${scoreDelta ? ` (${scoreDelta})` : ""}</em></a>
      </div>
    </div>
  `;
}

function rivalryScoreChangeText(firstManager, secondManager, recapWeek) {
  const season = Number(currentData?.league?.season || 2026);
  const after = managerMatchupHistory(firstManager, secondManager);
  const before = managerMatchupHistoryThrough(firstManager, secondManager, season, recapWeek - 1);
  const delta = rivalryScoreOutOf100(after) - rivalryScoreOutOf100(before);
  if (!delta) return "no change";
  return `${delta > 0 ? "+" : ""}${delta}`;
}

function managerMatchupHistoryThrough(firstManager, secondManager, throughSeason, throughWeek) {
  const games = allH2HGames()
    .filter((game) => game.managers?.includes(firstManager) && game.managers?.includes(secondManager))
    .filter((game) => Number(game.season) < throughSeason || (Number(game.season) === throughSeason && Number(game.week) <= throughWeek))
    .sort((a, b) => (Number(a.season) - Number(b.season)) || (Number(a.week) - Number(b.week)) || String(a.id || "").localeCompare(String(b.id || "")));
  return summarizeH2HGames(games, firstManager, secondManager);
}

function rivalryPageUrl(firstManager, secondManager) {
  const params = new URLSearchParams({
    managerA: firstManager,
    managerB: secondManager,
    highlight: "rivalry-score",
  });
  return `./h2h.html?${params.toString()}#compare`;
}

function managerMatchupHistory(firstManager, secondManager) {
  const games = allH2HGames()
    .filter((game) => game.managers?.includes(firstManager) && game.managers?.includes(secondManager))
    .sort((a, b) => (Number(a.season) - Number(b.season)) || (Number(a.week) - Number(b.week)) || String(a.id || "").localeCompare(String(b.id || "")));
  return summarizeH2HGames(games, firstManager, secondManager);
}

function summarizeH2HGames(games, firstManager, secondManager) {
  return games.reduce((summary, game) => {
    const firstIndex = game.managers.indexOf(firstManager);
    const secondIndex = game.managers.indexOf(secondManager);
    const firstScore = Number(game.scores?.[firstIndex] || 0);
    const secondScore = Number(game.scores?.[secondIndex] || 0);
    summary.firstPoints += firstScore;
    summary.secondPoints += secondScore;
    summary.margins.push(Math.abs(firstScore - secondScore));
    if (firstScore > secondScore) summary.firstWins += 1;
    else if (secondScore > firstScore) summary.secondWins += 1;
    else summary.ties += 1;
    return summary;
  }, { games, firstWins: 0, secondWins: 0, ties: 0, firstPoints: 0, secondPoints: 0, margins: [] });
}

function allH2HGames() {
  const staticGames = window.WAXBALL_H2H_DATA?.matchups || [];
  return mergeH2HGames(staticGames, currentSeasonCompletedH2HGames());
}

function mergeH2HGames(...groups) {
  const gamesByKey = new Map();
  groups.flat().forEach((game) => {
    const key = h2hGameKey(game);
    if (key) gamesByKey.set(key, game);
  });
  return [...gamesByKey.values()];
}

function h2hGameKey(game) {
  const managers = game?.managers || [];
  if (!game || managers.length < 2) return "";
  return [
    Number(game.season || 0),
    Number(game.week || 0),
    ...managers.map((manager) => String(manager || "").trim()).sort(),
  ].join("||");
}

function currentSeasonCompletedH2HGames(throughWeek) {
  if (PAGE !== "current" || !currentData?.matchupsByWeek) return [];
  const completedThrough = throughWeek ?? Math.max(
    completedThroughCurrentSeasonWeek(),
    isTuesdayMode() ? latestScoredMatchupWeek() : 0,
  );
  return Object.entries(currentData.matchupsByWeek).flatMap(([week, matchups]) => {
    if (Number(week) > completedThrough) return [];
    const scheduled = matchups.filter((matchup) => Number(matchup.matchup_id) > 0);
    const grouped = groupBy(scheduled, (matchup) => Number(matchup.matchup_id));
    return Array.from(grouped.values()).flatMap((pair, index) => {
      if (pair.length !== 2) return [];
      const [first, second] = pair;
      const firstScore = scoreFor(first);
      const secondScore = scoreFor(second);
      if (!firstScore && !secondScore) return [];
      const firstRoster = currentData.rosters.find((roster) => roster.roster_id === first.roster_id);
      const secondRoster = currentData.rosters.find((roster) => roster.roster_id === second.roster_id);
      if (!firstRoster || !secondRoster) return [];
      return [{
        id: `2026-w${week}-m${index + 1}`,
        season: 2026,
        week: Number(week),
        stage: "Regular season",
        managers: [ownerIdentityName(firstRoster, currentData.users), ownerIdentityName(secondRoster, currentData.users)],
        teams: [teamName(firstRoster, currentData.users), teamName(secondRoster, currentData.users)],
        scores: [firstScore, secondScore],
      }];
    });
  });
}

function completedThroughCurrentSeasonWeek() {
  if (!currentData?.league) return Math.max(0, Number(currentWeek || 1) - 1);
  if (isWeekCompletePreview()) return Number(weekCompleteThrough || currentWeek || 1);
  return completedThroughWeek(currentData.league, currentData.state);
}

function formatH2HRecord(summary) {
  return summary.ties ? `${summary.firstWins}-${summary.secondWins}-${summary.ties}` : `${summary.firstWins}-${summary.secondWins}`;
}

function rivalryScoreOutOf100(summary) {
  if (!summary?.games?.length) return 0;
  const gamesPlayed = summary.games.length;
  const recordGap = Math.abs(summary.firstWins - summary.secondWins) / gamesPlayed;
  const recordBalance = 1 - recordGap;
  const averageMargin = summary.margins.reduce((sum, margin) => sum + margin, 0) / gamesPlayed;
  const closeness = 86 / (averageMargin + 4);
  const meetings = gamesPlayed * 5.5;
  const stakes = summary.games.reduce((sum, game) => sum + gameRivalryWeight(game), 0);
  const scoringJuice = summary.games.reduce((sum, game) => sum + Number(game.scores[0] || 0) + Number(game.scores[1] || 0), 0) / gamesPlayed / 20;
  const tiesBonus = summary.ties * 3;
  return Math.max(1, Math.min(100, Math.round(closeness + meetings + stakes + (recordBalance * 20) + scoringJuice + tiesBonus)));
}

function waxStatHighlightsForSeries(summary) {
  const seriesIds = new Set(summary.games.map((game) => game.id));
  const allGames = allH2HGames();
  const sideRows = allGames.flatMap((game) => [0, 1].map((index) => {
    const other = index === 0 ? 1 : 0;
    const points = Number(game.scores?.[index] || 0);
    const opponentPoints = Number(game.scores?.[other] || 0);
    return {
      game,
      manager: game.managers?.[index] || "",
      opponent: game.managers?.[other] || "",
      points,
      opponentPoints,
      margin: points - opponentPoints,
      result: points === opponentPoints ? "T" : points > opponentPoints ? "W" : "L",
    };
  }));
  const stats = [
    ...waxSideStat("Highest one-week score", sideRows, (row) => row.points, "max", (row) => `${row.manager} dropped ${row.points.toFixed(2)} in ${h2hGameLabel(row.game)}.`),
    ...waxSideStat("Lowest one-week score", sideRows, (row) => row.points, "min", (row) => `${row.manager} put up ${row.points.toFixed(2)} in ${h2hGameLabel(row.game)}.`),
    ...waxSideStat("Lowest score in a win", sideRows.filter((row) => row.result === "W"), (row) => row.points, "min", (row) => `${row.manager} escaped ${row.points.toFixed(2)}-${row.opponentPoints.toFixed(2)} in ${h2hGameLabel(row.game)}.`),
    ...waxSideStat("Highest score in a loss", sideRows.filter((row) => row.result === "L"), (row) => row.points, "max", (row) => `${row.manager} lost with ${row.points.toFixed(2)} in ${h2hGameLabel(row.game)}.`),
    ...waxGameStat("Tightest game ever", allGames, (game) => Math.abs(Number(game.scores?.[0] || 0) - Number(game.scores?.[1] || 0)), "min", (game) => `${game.managers?.[0]} ${Number(game.scores?.[0] || 0).toFixed(2)} vs ${game.managers?.[1]} ${Number(game.scores?.[1] || 0).toFixed(2)}.`),
    ...waxGameStat("Biggest blowout", allGames, (game) => Math.abs(Number(game.scores?.[0] || 0) - Number(game.scores?.[1] || 0)), "max", (game) => `${h2hResultText(game)}.`),
    ...waxGameStat("Highest-scoring matchup", allGames, (game) => Number(game.scores?.[0] || 0) + Number(game.scores?.[1] || 0), "max", (game) => `${(Number(game.scores?.[0] || 0) + Number(game.scores?.[1] || 0)).toFixed(2)} combined points in ${h2hGameLabel(game)}.`),
    ...waxGameStat("Lowest-scoring matchup", allGames, (game) => Number(game.scores?.[0] || 0) + Number(game.scores?.[1] || 0), "min", (game) => `${(Number(game.scores?.[0] || 0) + Number(game.scores?.[1] || 0)).toFixed(2)} combined points in ${h2hGameLabel(game)}.`),
  ];
  const seen = new Set();
  return stats
    .filter((stat) => seriesIds.has(stat.game.id))
    .filter((stat) => {
      const key = `${stat.label}-${stat.game.id}-${stat.detail}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

function waxSideStat(label, rows, valueFn, mode, detailFn) {
  return tiedRecords(rows, valueFn, mode).map((row) => ({
    label,
    detail: detailFn(row),
    game: row.game,
  }));
}

function waxGameStat(label, games, valueFn, mode, detailFn) {
  return tiedRecords(games, valueFn, mode).map((game) => ({
    label,
    detail: detailFn(game),
    game,
  }));
}

function tiedRecords(items, valueFn, mode) {
  if (!items.length) return [];
  const values = items.map(valueFn);
  const target = mode === "min" ? Math.min(...values) : Math.max(...values);
  return items.filter((item) => Math.abs(valueFn(item) - target) < 0.005);
}

function gameRivalryWeight(game) {
  let weight = gameStakeWeight(game);
  const outcomes = H2H_SEASON_OUTCOMES[Number(game.season)];
  if (!outcomes) return weight;
  const winner = h2hWinnerManager(game);
  const loser = h2hLoserManager(game);
  if (winner === outcomes.champion) weight += 4;
  if (outcomes.money.includes(winner)) weight += 2.5;
  if (loser === outcomes.toiletBowlLoser) weight += 3.5;
  return weight;
}

function gameStakeWeight(game) {
  const finalBadge = finalWeekPlacementBadge(game);
  if (finalBadge === "Championship game") return 34;
  if (finalBadge === "Toilet Bowl final") return 32;
  if (finalBadge === "3rd-place game") return 22;
  if (finalBadge === "5th-place game") return 16;
  if (finalBadge === "7th-place game") return 13;
  const stage = game.stage || "";
  let weight = 0;
  if (stage === "Championship") weight += 34;
  else if (stage === "Toilet Bowl final") weight += 32;
  else if (stage === "3rd-place game") weight += 22;
  else if (stage === "5th-place game") weight += 16;
  else if (stage === "Playoffs") weight += 20;
  else if (stage === "Toilet Bowl") weight += 18;
  else if (stage === "Toilet Bowl placement") weight += 12;
  return weight;
}

function finalWeekPlacementBadge(game) {
  const season = Number(game.season);
  const week = Number(game.week);
  const teams = game.teams || [];
  if (game.stage === "Championship") return "Championship game";
  if (game.stage === "3rd-place game") return "3rd-place game";
  if (game.stage === "5th-place game") return "5th-place game";
  if (game.stage === "Toilet Bowl final") return "Toilet Bowl final";
  if (season === 2024 && week === 16 && teams.includes("Balls? Say Less.") && teams.includes("blueball")) return "5th-place game";
  if (season === 2024 && week === 16 && teams.includes("Leaping Jesters") && teams.includes("Daddy Campbell")) return "7th-place game";
  if (season === 2025 && week === 17 && game.stage === "Toilet Bowl placement") return "7th-place game";
  return "";
}

function h2hWinnerManager(game) {
  const [firstScore, secondScore] = (game.scores || []).map((score) => Number(score || 0));
  if (firstScore === secondScore) return "";
  return firstScore > secondScore ? game.managers?.[0] : game.managers?.[1];
}

function h2hLoserManager(game) {
  const [firstScore, secondScore] = (game.scores || []).map((score) => Number(score || 0));
  if (firstScore === secondScore) return "";
  return firstScore < secondScore ? game.managers?.[0] : game.managers?.[1];
}

function h2hGameLabel(game) {
  const stage = game.stage && game.stage !== "Regular season" ? ` ${game.stage}` : "";
  return `${game.season} Week ${game.week}${stage}`;
}

function h2hResultText(game) {
  const [firstManager, secondManager] = game.managers || [];
  const [firstScore, secondScore] = (game.scores || []).map((score) => Number(score || 0));
  if (firstScore === secondScore) return `${firstManager} tied ${secondManager} ${firstScore.toFixed(2)}-${secondScore.toFixed(2)}`;
  const winner = firstScore > secondScore ? firstManager : secondManager;
  const loser = firstScore > secondScore ? secondManager : firstManager;
  const winnerScore = Math.max(firstScore, secondScore).toFixed(2);
  const loserScore = Math.min(firstScore, secondScore).toFixed(2);
  return `${winner} beat ${loser} ${winnerScore}-${loserScore}`;
}

function compactManagerName(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "";
  if (parts[0] === "Miles" && parts[1]) return `Miles ${parts[1][0]}`;
  if (parts[0] === "Travis") return "Travis";
  if (parts[0] === "Nic") return "Nic";
  return parts[0];
}

function scrollToLeagueTable() {
  requestAnimationFrame(() => {
    document.querySelector("#standings")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function scrollToSelectedTeamPanel() {
  requestAnimationFrame(() => {
    const target = PAGE === "archive" ? document.querySelector(".archive-team-lab") : document.querySelector("#team-panel-section");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function matchupVersusShowpiece(roster, opponentRoster, users, matchup) {
  return `
    <div class="matchup-versus-showpiece">
      ${matchupVersusTeam(roster, users, matchup?.mine)}
      <span class="big-versus">vs</span>
      ${matchupVersusTeam(opponentRoster, users, matchup?.opponent)}
    </div>
  `;
}

function matchupVersusTeam(roster, users, matchupTeam) {
  if (!roster) return "";
  return `
    <div class="matchup-versus-team">
      ${avatar(roster, users)}
      <div class="team-copy">
        <strong>${escapeHtml(teamName(roster, users))}</strong>
        <span class="matchup-manager-score">${matchupTeam ? scoreFor(matchupTeam).toFixed(2) : "--"}</span>
      </div>
    </div>
  `;
}

async function teamPlayerContext(roster, events, matchup = null) {
  if (isDraftCompletePreview() && roster.previewPlayers?.length) {
    const starterIds = matchup?.starters?.length ? matchup.starters : roster.starters || [];
    const starterSet = new Set(starterIds);
    const starters = starterIds
      .map((id) => roster.previewPlayers.find((player) => player.id === id))
      .filter(Boolean);
    const bench = roster.previewPlayers.filter((player) => !starterSet.has(player.id));
    const teamsInNextGames = new Set(nextMatchdayGames(events).flatMap((event) => nflTeamsForEvent(event)));
    const watch = [...starters, ...bench]
      .filter((player) => teamsInNextGames.has(player.team))
      .sort((a, b) => playerEventSortValue(a, events) - playerEventSortValue(b, events) || a.name.localeCompare(b.name));
    return { starters, bench, watch };
  }
  const players = await loadPlayers();
  const starterIds = (matchup?.starters?.length ? matchup.starters : roster.starters || []).filter((id) => id && id !== "0");
  const starterSet = new Set(starterIds);
  const sourcePlayers = matchup?.players?.length ? matchup.players : roster.players || [];
  const benchIds = sourcePlayers.filter((id) => id && id !== "0" && !starterSet.has(id));
  const starters = starterIds.map((id) => playerSummary(id, players)).filter(Boolean);
  const reserveIds = new Set((roster.reserve || []).map(String));
  const bench = benchIds.map((id) => {
    const player = playerSummary(id, players);
    return player && { ...player, ir: reserveIds.has(String(id)) };
  }).filter(Boolean);
  const teamsInNextGames = new Set(nextMatchdayGames(events).flatMap((event) => nflTeamsForEvent(event)));
  const watch = [...starters, ...bench]
    .filter((player) => teamsInNextGames.has(player.team) || isSleeperPlayerInTargetWindow(player))
    .sort((a, b) => playerEventSortValue(a, events) - playerEventSortValue(b, events) || a.name.localeCompare(b.name));
  return { starters, bench, watch };
}

async function loadPlayers() {
  if (playersById && Date.now() - playersLoadedAt < 10 * 60 * 1000) return playersById;
  playersById = await fetchJson("/players/nfl");
  playersLoadedAt = Date.now();
  return playersById;
}

function playerSummary(playerId, players) {
  const player = players[playerId];
  if (!player) return null;
  return {
    id: playerId,
    name: player.full_name || `${player.first_name || ""} ${player.last_name || ""}`.trim() || playerId,
    position: player.position || "",
    team: player.team || "",
    injuryStatus: player.injury_status || "",
    gameStart: sleeperPlayerGameStart(player),
  };
}

function sleeperPlayerGameStart(player) {
  return player.game_start_time
    || player.game_start
    || player.game_date
    || player.metadata?.game_start_time
    || player.metadata?.game_start
    || player.metadata?.game_date
    || "";
}

function playerList(players, fallback) {
  if (!players?.length) return `<p class="muted">${escapeHtml(fallback)}</p>`;
  return `
    <ul class="player-list">
      ${players.slice(0, 10).map((player) => `<li>${playerNameHtml(player)}<span>${escapeHtml([player.position, player.team, player.injuryStatus].filter(Boolean).join(" · ") || "NFL")}</span></li>`).join("")}
    </ul>
  `;
}

function matchupRosterPanel(label, roster, users, context, matchup) {
  if (!roster) {
    return `
      <article class="roster-board">
        <span class="metric-label">${escapeHtml(label)}</span>
        <p class="muted">No opponent is attached yet.</p>
      </article>
    `;
  }
  return `
    <article class="roster-board">
      <header>
        ${avatar(roster, users)}
        <div class="team-copy">
          <span class="metric-label">${escapeHtml(label)}</span>
          <strong>${escapeHtml(teamName(roster, users))}</strong>
          <span class="username">${escapeHtml(ownerIdentityName(roster, users))}</span>
        </div>
      </header>
      ${scoreboardPlayerList(context?.starters, matchup, "Starters will appear after the draft.")}
      <details>
        <summary>Bench</summary>
        ${scoreboardPlayerList(context?.bench, matchup, "Bench will appear after the draft.")}
      </details>
    </article>
  `;
}

function scoreboardPlayerList(players, matchup, fallback) {
  if (!players?.length) return `<p class="muted">${escapeHtml(fallback)}</p>`;
  return `
    <ul class="player-list scoreboard-list">
      ${players.map((player) => scoreboardPlayerRow(player, matchup)).join("")}
    </ul>
  `;
}

function scoreboardPlayerRow(player, matchup) {
  const game = playerGameWindow(player);
  const score = playerCompletedScore(player, matchup, game);
  const meta = [player.position, player.team, game.label].filter(Boolean).join(" · ");
  return `
    <li>
      ${playerNameHtml(player)}
      <span>${escapeHtml(score || meta || "NFL")}</span>
    </li>
  `;
}

function temporarySleeperLeagueId(value) {
  const input = String(value || "").trim();
  if (/^\d{8,}$/.test(input)) return input;
  try {
    const url = new URL(input);
    if (!/(^|\.)sleeper\.(com|app)$/i.test(url.hostname)) return "";
    return url.pathname.match(/\/leagues?\/(\d+)/i)?.[1] || "";
  } catch (error) {
    return "";
  }
}

async function loadTemporaryLinkedLeague(value) {
  const leagueId = temporarySleeperLeagueId(value);
  if (!leagueId || !temporaryLinkedLeagueDraft) {
    if (temporaryLinkedLeagueDraft) temporaryLinkedLeagueDraft.error = "Enter a valid Sleeper league URL or league ID.";
    await renderSelectedTeam();
    return;
  }
  temporaryLinkedLeagueDraft.state = "loading";
  temporaryLinkedLeagueDraft.error = "";
  await renderSelectedTeam();
  try {
    const [league, rosters, users, state] = await Promise.all([
      fetchJson(`/league/${leagueId}`),
      fetchJson(`/league/${leagueId}/rosters`),
      fetchJson(`/league/${leagueId}/users`),
      fetchJson("/state/nfl"),
    ]);
    const week = displayWeek(league, state);
    const matchups = await fetchJson(`/league/${leagueId}/matchups/${week}`);
    temporaryLinkedLeagueDraft = {
      ...temporaryLinkedLeagueDraft,
      state: "team",
      data: { league, rosters, users, matchups, week },
    };
  } catch (error) {
    temporaryLinkedLeagueDraft.state = "url";
    temporaryLinkedLeagueDraft.error = "That league could not be loaded. Check the URL and try again.";
  }
  await renderSelectedTeam();
}

function temporaryLeagueEntryMarkup(waxRosterId) {
  const draft = temporaryLinkedLeagueDraft;
  if (!draft || Number(draft.waxRosterId) !== Number(waxRosterId)) return "";
  if (draft.state === "team" && draft.data) {
    const options = [...draft.data.rosters]
      .sort((a, b) => teamName(a, draft.data.users).localeCompare(teamName(b, draft.data.users)))
      .map((roster) => `<option value="${roster.roster_id}">${escapeHtml(teamName(roster, draft.data.users))} - ${escapeHtml(ownerName(roster, draft.data.users))}</option>`)
      .join("");
    return `
      <label class="other-league-entry other-league-team-picker">
        <span>WHICH TEAM IS YOURS?</span>
        <select data-other-league-team>
          <option value="">Choose team</option>
          ${options}
        </select>
      </label>
    `;
  }
  return `
    <form class="other-league-entry" data-other-league-form>
      <input name="league-url" type="text" inputmode="url" placeholder="League URL or League ID" aria-label="League URL or League ID" ${draft.state === "loading" ? "disabled" : ""}>
      <button class="button" type="submit" ${draft.state === "loading" ? "disabled" : ""}>${draft.state === "loading" ? "Loading..." : "Next"}</button>
      ${draft.error ? `<p>${escapeHtml(draft.error)}</p>` : ""}
    </form>
  `;
}

function temporaryLeagueAddLink(waxRosterId) {
  const addedCount = additionalLeagueCount(waxRosterId);
  const atLimit = addedCount >= 3;
  const manager = trueFirstName(managerNameByRosterId(waxRosterId)).toUpperCase();
  const label = atLimit
    ? "4 TOTAL LEAGUES ADDED"
    : addedCount
      ? "ADD UP TO 4 TOTAL LEAGUES"
      : `HAVE ANOTHER LEAGUE, ${manager}? SEE THOSE PLAYERS TOO (ADD UP TO 4)`;
  return `<button class="other-league-link" type="button" data-other-league-start ${atLimit ? "disabled" : ""}>${label}</button>`;
}

function additionalLeagueCount(waxRosterId) {
  const temporaryCount = temporaryLinkedLeagues.filter((league) => Number(league.waxRosterId) === Number(waxRosterId)).length;
  const manager = managerNameByRosterId(waxRosterId);
  const permanentCount = PERMANENT_LINKED_LEAGUES.filter((league) => league.waxManager === manager && !hiddenPermanentLeagueIds.has(league.id)).length;
  return temporaryCount + permanentCount;
}

async function additionalLeagueWatchContexts(waxRosterId) {
  const leagues = temporaryLinkedLeagues.filter((league) => Number(league.waxRosterId) === Number(waxRosterId));
  const permanent = PERMANENT_LINKED_LEAGUES.filter((league) =>
    league.waxManager === managerNameByRosterId(waxRosterId) && !hiddenPermanentLeagueIds.has(league.id)
  );
  const permanentLeagues = (await Promise.all(permanent.map((league) => loadPermanentLinkedLeague(league, waxRosterId)))).filter(Boolean);
  return Promise.all([...permanentLeagues, ...leagues].map(async (league) => {
    const roster = league.rosters.find((item) => Number(item.roster_id) === Number(league.rosterId));
    const mine = league.matchups.find((item) => Number(item.roster_id) === Number(league.rosterId));
    const opponentMatchup = mine
      ? league.matchups.find((item) => item.matchup_id === mine.matchup_id && Number(item.roster_id) !== Number(league.rosterId))
      : null;
    const opponentRoster = opponentMatchup
      ? league.rosters.find((item) => Number(item.roster_id) === Number(opponentMatchup.roster_id))
      : null;
    const [ownContext, opponentContext] = await Promise.all([
      roster ? teamPlayerContext(roster, nflData.events, mine) : null,
      opponentRoster ? teamPlayerContext(opponentRoster, nflData.events, opponentMatchup) : null,
    ]);
    return { ...league, roster, opponentRoster, ownContext, opponentContext };
  }));
}

async function loadPermanentLinkedLeague(config, waxRosterId) {
  try {
    if (!permanentLinkedLeagueCache.has(config.id)) {
      permanentLinkedLeagueCache.set(config.id, (async () => {
        const [league, rosters, users, state] = await Promise.all([
          fetchJson(`/league/${config.leagueId}`),
          fetchJson(`/league/${config.leagueId}/rosters`),
          fetchJson(`/league/${config.leagueId}/users`),
          fetchJson("/state/nfl"),
        ]);
        const week = displayWeek(league, state);
        const matchups = await fetchJson(`/league/${config.leagueId}/matchups/${week}`);
        return { ...config, waxRosterId: Number(waxRosterId), league, rosters, users, matchups, week };
      })());
    }
    return await permanentLinkedLeagueCache.get(config.id);
  } catch (error) {
    permanentLinkedLeagueCache.delete(config.id);
    console.warn(`Could not load permanent linked league ${config.leagueId}.`, error);
    return null;
  }
}

function playerCrossLeagueNotes(playerContext, opponentContext, temporaryContexts, waxballOpponentName) {
  const groups = [
    { leagueKey: "waxball", leagueName: "Waxball", role: "own", players: watchPlayers(playerContext, false) },
    { leagueKey: "waxball", leagueName: "Waxball", role: "opponent", opponentName: waxballOpponentName, players: watchPlayers(opponentContext, true) },
    ...temporaryContexts.flatMap((context) => [
      { leagueKey: context.id, leagueName: linkedLeagueName(context), role: "own", players: watchPlayers(context.ownContext, false) },
      {
        leagueKey: context.id,
        leagueName: linkedLeagueName(context),
        role: "opponent",
        opponentName: context.opponentRoster ? teamName(context.opponentRoster, context.users) : "Opponent",
        players: watchPlayers(context.opponentContext, true),
      },
    ]),
  ];
  const occurrences = groups.flatMap((group) => group.players.map((player) => ({ ...group, player })));
  const notes = new Map();
  occurrences.forEach((current) => {
    const matches = occurrences.filter((other) => other.player.id === current.player.id && other.leagueKey !== current.leagueKey);
    if (!matches.length) return;
    const ownLeagues = [...new Set(matches.filter((match) => match.role === "own").map((match) => match.leagueName))];
    const opponentTeams = [...new Set(matches
      .filter((match) => match.role === "opponent")
      .map((match) => `${match.opponentName} in ${match.leagueName}`))];
    notes.set(watchPlayerOccurrenceKey(current.leagueKey, current.role, current.player.id), {
      own: ownLeagues.length ? `Also on your roster in ${ownLeagues.join(" and ")}` : "",
      opponent: opponentTeams.length ? `Also rostered by ${opponentTeams.join(" and ")}` : "",
    });
  });
  return notes;
}

function watchPlayerOccurrenceKey(leagueKey, role, playerId) {
  return `${leagueKey}:${role}:${playerId}`;
}

function annotateWatchPlayers(players, leagueKey, role, notes) {
  return players.map((player) => {
    const relationship = notes.get(watchPlayerOccurrenceKey(leagueKey, role, player.id)) || {};
    return {
      ...player,
      ownRelationshipNote: relationship.own || "",
      ownRelationshipConflict: role === "opponent" && Boolean(relationship.own),
      opponentRelationshipNote: relationship.opponent || "",
      opponentRelationshipConflict: role === "own" && Boolean(relationship.opponent),
    };
  });
}

function closeLeagueRemovalModal() {
  pendingLeagueRemovalId = "";
  if (els.leagueRemoveModal) els.leagueRemoveModal.hidden = true;
}

function loadRemovedLinkedLeagueIds() {
  try {
    const storedIds = JSON.parse(window.localStorage.getItem(REMOVED_LINKED_LEAGUES_STORAGE_KEY) || "[]");
    return new Set(Array.isArray(storedIds) ? storedIds : []);
  } catch {
    return new Set();
  }
}

function saveRemovedLinkedLeagueIds() {
  try {
    window.localStorage.setItem(REMOVED_LINKED_LEAGUES_STORAGE_KEY, JSON.stringify([...hiddenPermanentLeagueIds]));
  } catch {
    // The in-memory removal still applies when browser storage is unavailable.
  }
}

function linkedLeagueName(context) {
  return context.displayName || context.league?.name || "Other League";
}

function leagueWatchAccordion(name, content, removeId = "", managerAvatar = "", accordionId = removeId || name.toLowerCase().replace(/[^a-z0-9]+/g, "-")) {
  const isOpen = expandedLeagueWatchIds.has(accordionId);
  return `
    <details class="league-watch-accordion" data-league-watch-id="${escapeHtml(accordionId)}" ${isOpen ? "open" : ""}>
      <summary>
        ${managerAvatar}
        <strong>${escapeHtml(name)}</strong>
        ${removeId ? `<button type="button" data-other-league-remove="${escapeHtml(removeId)}" data-other-league-name="${escapeHtml(name)}" aria-label="Remove ${escapeHtml(name)}">×</button>` : ""}
      </summary>
      <div class="league-watch-content">${content}</div>
    </details>
  `;
}

function temporaryLeagueWatchMarkup(context, crossLeagueNotes) {
  const mine = annotateWatchPlayers(watchPlayers(context.ownContext, false), context.id, "own", crossLeagueNotes);
  const theirs = annotateWatchPlayers(watchPlayers(context.opponentContext, true), context.id, "opponent", crossLeagueNotes);
  const content = groupedWatchColumns(
    mine,
    theirs,
    `${avatar(context.roster, context.users)}<div><span class="metric-label">Your players</span><strong>${escapeHtml(context.roster ? teamName(context.roster, context.users) : "Your team")}</strong></div>`,
    `${avatar(context.opponentRoster, context.users)}<div><span class="metric-label">Hate-watch</span><strong>${escapeHtml(context.opponentRoster ? teamName(context.opponentRoster, context.users) : "Opponent")}</strong></div>`,
    watchFallbackText("No players from this roster"),
    watchFallbackText("No opponent players"),
  );
  return leagueWatchAccordion(linkedLeagueName(context), content, context.id, avatar(context.roster, context.users), context.id);
}

function thingsToWatchPanel(playerContext, opponentContext, matchup, roster, opponentRoster, users, crossLeagueNotes = new Map()) {
  const mine = annotateWatchPlayers(watchPlayers(playerContext, false), "waxball", "own", crossLeagueNotes);
  const theirs = annotateWatchPlayers(watchPlayers(opponentContext, true), "waxball", "opponent", crossLeagueNotes);
  return groupedWatchColumns(
    mine,
    theirs,
    `${avatar(roster, users)}<div><span class="metric-label">Your players</span><strong>${escapeHtml(teamName(roster, users))}</strong></div>`,
    `${avatar(opponentRoster, users)}<div><span class="metric-label">Hate-watch</span><strong>${escapeHtml(opponentRoster ? teamName(opponentRoster, users) : "Opponent")}</strong></div>`,
    watchFallbackText("No players from this roster"),
    watchFallbackText("No opponent players"),
  );
}

function groupedWatchColumns(mine, theirs, mineHeader, theirsHeader, mineFallback, theirsFallback) {
  const groups = groupedWatchPlayers(mine, theirs);
  const rows = groups.length
    ? groups.map((group) => `
        <div class="watch-team-column watch-game-chunk">${group.mine.length ? watchListRows(group.mine, "") : `<p class="watch-empty-slot" aria-hidden="true">&nbsp;</p>`}</div>
        <div class="watch-team-column hate-watch watch-game-chunk">${group.theirs.length ? watchListRows(group.theirs, "") : `<p class="watch-empty-slot" aria-hidden="true">&nbsp;</p>`}</div>
      `).join("")
    : `
        <div class="watch-team-column watch-game-chunk">${watchListRows([], mineFallback)}</div>
        <div class="watch-team-column hate-watch watch-game-chunk">${watchListRows([], theirsFallback)}</div>
      `;
  return `
    <div class="watch-columns watch-columns-synced">
      <div class="watch-team-column watch-team-heading"><header>${mineHeader}</header></div>
      <div class="watch-team-column hate-watch watch-team-heading"><header>${theirsHeader}</header></div>
      ${rows}
    </div>
  `;
}

function groupedWatchPlayers(mine, theirs) {
  const tagged = [
    ...mine.map((player) => ({ side: "mine", player })),
    ...theirs.map((player) => ({ side: "theirs", player })),
  ].sort((a, b) => watchPlayerSort(a.player, b.player));
  const groups = [];
  tagged.forEach((item) => {
    const kickoff = playerGameSortValue(item.player);
    const previous = groups.at(-1);
    if (!previous || kickoff - previous.lastKickoff > 30 * 60 * 1000) {
      groups.push({ mine: [], theirs: [], lastKickoff: kickoff });
    } else {
      previous.lastKickoff = kickoff;
    }
    groups.at(-1)[item.side].push(item.player);
  });
  const sortWithinGroup = (a, b) =>
    lineupStatusRank(a.lineupStatus) - lineupStatusRank(b.lineupStatus) || watchPlayerSort(a, b);
  for (const group of groups) {
    group.mine.sort(sortWithinGroup);
    group.theirs.sort(sortWithinGroup);
  }
  return groups;
}

function historicalRosterSnapshots(matchup, roster, opponentRoster, users, playerContext, opponentContext) {
  if (!matchup?.mine) return "";
  return `
    <div class="team-panel-grid roster-snapshot-grid">
      ${historicalRosterBoard("Week 8 roster snapshot", roster, users, playerContext)}
      ${historicalRosterBoard("Opponent roster snapshot", opponentRoster, users, opponentContext)}
    </div>
  `;
}

function historicalRosterBoard(label, roster, users, context) {
  if (!roster) {
    return `
      <article class="roster-board">
        <span class="metric-label">${escapeHtml(label)}</span>
        <p class="muted">No opponent roster is attached yet.</p>
      </article>
    `;
  }
  return `
    <article class="roster-board">
      <header>
        ${avatar(roster, users)}
        <div class="team-copy">
          <span class="metric-label">${escapeHtml(label)}</span>
          <strong>${escapeHtml(teamName(roster, users))}</strong>
          <span class="username">${escapeHtml(ownerIdentityName(roster, users))}</span>
        </div>
      </header>
      <span class="roster-subhead">Starters</span>
      ${contextualPlayerList(context?.starters, "No starters found in this Sleeper matchup snapshot.")}
      <details open>
        <summary>Bench</summary>
        ${contextualPlayerList(context?.bench, "No bench players found in this Sleeper matchup snapshot.")}
      </details>
    </article>
  `;
}

function contextualPlayerList(players, fallback) {
  if (!players?.length) return `<p class="muted">${escapeHtml(fallback)}</p>`;
  return `
    <ul class="player-list">
      ${players.map((player) => `
        <li>
          ${playerNameHtml(player)}
          <span>${escapeHtml([player.position, player.team || "FA"].filter(Boolean).join(" · "))}</span>
        </li>
      `).join("")}
    </ul>
  `;
}

function matchupScoreLine(matchup, roster, opponentRoster, users) {
  const mineScore = scoreFor(matchup?.mine).toFixed(2);
  const opponentScore = scoreFor(matchup?.opponent).toFixed(2);
  return `
    <div class="current-scoreline">
      <span>${escapeHtml(teamName(roster, users))} <strong>${escapeHtml(mineScore)}</strong></span>
      <span>${escapeHtml(opponentRoster ? teamName(opponentRoster, users) : "Opponent")} <strong>${escapeHtml(opponentScore)}</strong></span>
    </div>
  `;
}

function watchPlayers(context, hateWatch) {
  const players = [
    ...(context?.starters || []).map((player) => ({ ...player, lineupStatus: "starting" })),
    ...(context?.bench || []).map((player) => ({ ...player, lineupStatus: player.ir ? "reserve" : "benched" })),
  ]
    .map((player) => ({ ...player, game: playerGameWindow(player) }))
    .filter((player) => player.game.isTarget)
    .sort(watchPlayerSort);
  return players.map((player) => ({
    ...player,
    note: hateWatch ? `Hate-watch ${player.position || "player"} usage` : `${player.position || "Player"} usage watch`,
  }));
}

function watchPlayerSort(a, b) {
  return playerGameSortValue(a) - playerGameSortValue(b)
    || lineupStatusRank(a.lineupStatus) - lineupStatusRank(b.lineupStatus)
    || watchPositionRank(a.position) - watchPositionRank(b.position)
    || playerSurname(a.name).localeCompare(playerSurname(b.name), undefined, { sensitivity: "base" })
    || a.name.localeCompare(b.name, undefined, { sensitivity: "base" });
}

function lineupStatusRank(status) {
  return status === "starting" ? 0 : 1;
}

function watchPositionRank(position) {
  const order = ["QB", "RB", "WR", "TE", "K", "DEF"];
  const rank = order.indexOf(String(position || "").toUpperCase());
  return rank === -1 ? order.length : rank;
}

function playerSurname(name) {
  const suffixes = new Set(["jr", "sr", "ii", "iii", "iv", "v"]);
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  while (parts.length > 1 && suffixes.has(parts[parts.length - 1].replace(/\./g, "").toLowerCase())) parts.pop();
  return parts[parts.length - 1] || "";
}

function watchListRows(players, fallback) {
  if (!players.length) return `<p class="muted">${escapeHtml(fallback)}</p>`;
  return `
    <ul class="player-list">
      ${players.map((player) => {
        const status = player.lineupStatus || "benched";
        const [badge, label] = {
          starting: ["S", "Starting"],
          benched: ["B", "Benched"],
          reserve: ["IR", "Injured Reserve"],
        }[status];
        return `
        <li>
          <span class="watch-player-name">
            ${playerNameHtml(player)}
            <span class="watch-lineup-badge is-${status}" aria-label="${label}">${badge}</span>
          </span>
          <span class="watch-player-meta">
            ${escapeHtml([player.position, player.team, player.game.label || player.note].filter(Boolean).join(" · "))}
            ${player.ownRelationshipNote ? `<span class="watch-overlap-note ${player.ownRelationshipConflict ? "watch-overlap-conflict" : "watch-overlap-own"}">${escapeHtml(player.ownRelationshipNote)}</span>` : ""}
            ${player.opponentRelationshipNote ? `<span class="watch-overlap-note ${player.opponentRelationshipConflict ? "watch-overlap-conflict" : "watch-overlap-opponent"}">${escapeHtml(player.opponentRelationshipNote)}</span>` : ""}
          </span>
        </li>
      `;
      }).join("")}
    </ul>
  `;
}

function watchFallbackText(prefix) {
  const games = nextMatchdayGames(nflData?.events || []);
  if (!games.length) return `${prefix} are scheduled to play in this window: ${targetWindowFallbackLabel()}.`;
  return `${prefix} are scheduled to play in this window: ${watchWindowLabel(games)}.`;
}

function targetWindowFallbackLabel() {
  const targetWeekdays = targetMatchdayWeekdays(nflData?.events || []);
  if (targetWeekdays.includes(0) && targetWeekdays.includes(1)) return "Sunday and Monday games";
  const labels = {
    0: "Sunday's games",
    1: "Monday night's game",
    3: "Wednesday/Thursday games",
    4: "Thursday night's game",
    6: "Saturday's games",
  };
  return targetWeekdays.map((weekday) => labels[weekday]).filter(Boolean)[0] || "the next NFL window";
}

function watchWindowLabel(games) {
  const sorted = [...games].sort((a, b) => new Date(a.date) - new Date(b.date));
  if (sorted.length <= 2) {
    return sorted.map((event) => {
      const parsed = parseGame(event);
      return `${parsed.shortName} (${parsed.kickoff})`;
    }).join("; ");
  }
  const first = sorted[0];
  const last = sorted[sorted.length - 1];
  const sameDay = displayDateKey(first.date) === displayDateKey(last.date);
  const firstLabel = formatKickoff(first.date);
  const lastLabel = sameDay
    ? new Intl.DateTimeFormat(undefined, { timeZone: displayTimeZone(), hour: "numeric", minute: "2-digit" }).format(new Date(last.date))
    : formatKickoff(last.date);
  return `${sorted.length} games from ${firstLabel} to ${lastLabel}`;
}

function playerNameHtml(player) {
  return `<strong>${escapeHtml(player.name)}</strong>`;
}

function playerGameSortValue(player) {
  const time = Number(player?.game?.sortTime);
  return Number.isFinite(time) ? time : Number.MAX_SAFE_INTEGER;
}

function playerEventSortValue(player, events = nflData?.events || []) {
  const event = events.find((item) => nflTeamsForEvent(item).includes(player.team));
  const time = new Date(event?.date || player.gameStart || "").getTime();
  return Number.isFinite(time) ? time : Number.MAX_SAFE_INTEGER;
}

function playerGameWindow(player) {
  const events = nflData?.events || [];
  const event = events.find((item) => nflTeamsForEvent(item).includes(player.team));
  if (!event && player.gameStart) {
    const state = localGameState(player.gameStart);
    return {
      label: state === "post" ? "Final" : state === "in" ? "Live" : formatKickoff(player.gameStart),
      isTarget: isSleeperPlayerInTargetWindow(player),
      complete: state === "post",
      sortTime: new Date(player.gameStart).getTime(),
    };
  }
  if (!event) return { label: "No game found", isTarget: false, complete: false };
  const state = event.status?.type?.state;
  const holiday = featuredFootballSchedule();
  const isTarget = holiday ? featuredFootballWatchDate(event.date, holiday) : state === "in" || nextMatchdayGames(events).includes(event);
  return {
    label: state === "post" ? "Final" : state === "in" ? "Live" : formatKickoff(event.date),
    isTarget,
    complete: state === "post",
    sortTime: new Date(event.date).getTime(),
  };
}

function isSleeperPlayerInTargetWindow(player) {
  if (!player?.gameStart) return false;
  const holiday = featuredFootballSchedule();
  if (holiday) return featuredFootballWatchDate(player.gameStart, holiday);
  if (localGameState(player.gameStart) === "post" && displayDateKey(player.gameStart) !== modeDateKey()) return false;
  const targetWeekdays = targetMatchdayWeekdays(nflData?.events || []);
  if (!targetWeekdays.length) return false;
  return targetWeekdays.includes(datePartsForZone(player.gameStart, displayTimeZone()).weekday);
}

function playerCompletedScore(player, matchup, game) {
  if (!game.complete || !player.id || !matchup?.players_points) return "";
  const score = matchup.players_points[player.id];
  return Number.isFinite(Number(score)) ? `${Number(score).toFixed(2)} pts` : "";
}

function playerWatchList(playerContext, nfl) {
  if (!playerContext?.watch?.length) {
    const nextGames = nextMatchdayGames(nfl.events);
    if (!nextGames.length) return `<p class="muted">No NFL matchday watch items yet.</p>`;
    return `<p class="muted">After the draft, this will flag rostered players tied to the next NFL matchday and injury report.</p>`;
  }
  return playerList(playerContext.watch, "No player watch items.");
}

function nflTeamsForEvent(event) {
  return (event.competitions?.[0]?.competitors || [])
    .map((competitor) => competitor.team?.abbreviation)
    .filter(Boolean);
}

function matchupCard(pair, rosters, users, options = {}) {
  const [first, second] = pair;
  const pending = Boolean(first.pendingOutcome || second?.pendingOutcome);
  const firstScore = scoreFor(first);
  const secondScore = second ? scoreFor(second) : 0;
  const matchupOptions = {
    ...options,
    finalScores: options.finalScores && !pending,
    tied: Boolean(second && firstScore === secondScore),
  };
  const classNames = [
    "matchup-card",
    options.heatedRivalry ? "heated-rivalry-card" : "",
    ...(options.extremeTag ? String(options.extremeTag).split(" ").map((tag) => `matchup-card-${tag}`) : []),
  ].filter(Boolean).join(" ");
  return `
    <div class="${classNames}">
      ${pair.placementLabel ? `<div class="metric-label matchup-placement">${escapeHtml(pair.placementLabel)}</div>` : ""}
      <div class="matchup-row">
        ${matchupTeam(first, rosters, users, firstScore > secondScore, "", matchupOptions)}
        <div class="versus">vs</div>
        ${second ? matchupTeam(second, rosters, users, secondScore > firstScore, "away", matchupOptions) : `<div class="matchup-team away"><span class="avatar">--</span><div class="team-copy"><strong>Bye</strong></div></div>`}
      </div>
      ${options.hideHistory ? "" : matchupHistoryLine(first, second, rosters, users, options)}
    </div>
  `;
}

function matchupWeekExtremeTags(groups) {
  const scored = groups
    .filter((pair) => pair?.[0]?.roster_id && pair?.[1]?.roster_id)
    .map((pair) => ({
      key: matchupPairKey(pair),
      margin: Math.abs(scoreFor(pair[0]) - scoreFor(pair[1])),
    }))
    .filter((item) => item.key);
  if (!scored.length) return new Map();
  const closest = Math.min(...scored.map((item) => item.margin));
  const blowout = Math.max(...scored.map((item) => item.margin));
  const tags = new Map();
  scored.forEach((item) => {
    if (item.margin === closest) tags.set(item.key, "closest");
    if (item.margin === blowout) tags.set(item.key, tags.get(item.key) ? "closest blowout" : "blowout");
  });
  return tags;
}

function matchupTeam(matchup, rosters, users, leads, side = "", options = {}) {
  if (matchup.pendingOutcome) {
    const opponents = matchup.opponents.map((id) => rosters.find((item) => Number(item.roster_id) === id));
    const names = opponents.map((roster, index) => roster
      ? compactManagerName(ownerIdentityName(roster, users))
      : `Roster ${matchup.opponents[index]}`);
    const divider = matchup.avatarDivider;
    const avatarLabel = [names.slice(0, divider), names.slice(divider)]
      .map((group) => group.join(" vs. "))
      .join(", or ");
    return `
      <div class="matchup-team ${side}">
        <div class="matchup-opponent-avatars" role="img" aria-label="${escapeHtml(avatarLabel)}">
          ${opponents.map((roster, index) => `
            ${index === divider ? '<span aria-hidden="true">/</span>' : ""}
            ${avatar(roster, users)}
          `).join("")}
        </div>
        <div class="team-copy">
          <strong>Week ${matchup.sourceWeek} ${matchup.pendingOutcome}</strong>
          <span class="score">0.00</span>
        </div>
      </div>
    `;
  }
  const roster = rosters.find((item) => item.roster_id === matchup.roster_id);
  const manager = options.showManager && roster ? ownerIdentityName(roster, users) : "";
  const managerColor = manager && window.waxballManagerColor?.(manager);
  const managerStyle = managerColor ? ` style="--matchup-manager-color: ${escapeHtml(managerColor)}"` : "";
  const scoreLabel = options.forceScores || shouldShowMatchupScores()
    ? matchup.points == null && matchup.custom_points == null ? "—" : scoreFor(matchup).toFixed(2)
    : currentMatchupStanding(roster, rosters);
  const isSelected = Number(selectedRosterId) === Number(matchup.roster_id);
  const resultState = options.finalScores ? options.tied ? "result-tie" : leads ? "result-win" : "result-loss" : "";
  const selectedResult = isSelected && options.finalScores && !options.tied
    ? leads ? "selected-win" : "selected-loss"
    : "";
  const managerHref = options.linkToManager ? managerDatabaseHref(manager) : "";
  const team = roster ? teamName(roster, users) : `Roster ${matchup.roster_id}`;
  const tag = managerHref ? "a" : "button";
  const target = managerHref
    ? `href="${escapeHtml(managerHref)}" aria-label="Open ${escapeHtml(manager)} in the Manager Database"`
    : `type="button" data-roster-link="${escapeHtml(matchup.roster_id)}" aria-label="Open ${escapeHtml(team)} team page"`;
  return `
    <${tag} class="matchup-team ${side} ${resultState} ${selectedResult}"${managerStyle} ${target}>
      ${avatar(roster, users)}
      <div class="team-copy">
        <strong>${escapeHtml(team)}</strong>
        ${manager ? `<span class="finals-manager">${escapeHtml(manager)}</span>` : ""}
        ${options.hideScore ? "" : `<span class="score ${leads ? "leads" : ""}">${escapeHtml(scoreLabel)}</span>`}
      </div>
    </${tag}>
  `;
}

function standingsThroughWeek(rosters, matchupsByWeek, throughWeek) {
  const totals = new Map(
    rosters.map((roster) => [Number(roster.roster_id), {
      wins: 0,
      losses: 0,
      ties: 0,
      fpts: 0,
      fptsAgainst: 0,
    }]),
  );

  for (let week = 1; week <= throughWeek; week += 1) {
    const matchups = matchupsByWeek[week] || [];
    const grouped = groupBy(matchups, (matchup) => matchup.matchup_id || matchup.roster_id);
    for (const pair of grouped.values()) {
      const [first, second] = pair;
      if (!first) continue;
      const firstTotal = totals.get(Number(first.roster_id));
      if (!firstTotal) continue;
      const firstScore = scoreFor(first);
      firstTotal.fpts += firstScore;
      if (!second) continue;
      const secondTotal = totals.get(Number(second.roster_id));
      const secondScore = scoreFor(second);
      firstTotal.fptsAgainst += secondScore;
      if (secondTotal) {
        secondTotal.fpts += secondScore;
        secondTotal.fptsAgainst += firstScore;
      }
      if (firstScore > secondScore) {
        firstTotal.wins += 1;
        if (secondTotal) secondTotal.losses += 1;
      } else if (firstScore < secondScore) {
        firstTotal.losses += 1;
        if (secondTotal) secondTotal.wins += 1;
      } else {
        firstTotal.ties += 1;
        if (secondTotal) secondTotal.ties += 1;
      }
    }
  }

  return rosters.map((roster) => {
    const total = totals.get(Number(roster.roster_id));
    if (!total) return roster;
    return {
      ...roster,
      settings: {
        ...roster.settings,
        wins: total.wins,
        losses: total.losses,
        ties: total.ties,
        fpts: Math.floor(total.fpts),
        fpts_decimal: Math.round((total.fpts % 1) * 100),
        fpts_against: Math.floor(total.fptsAgainst),
        fpts_against_decimal: Math.round((total.fptsAgainst % 1) * 100),
      },
    };
  });
}

function buildHistory(league, rosters, users, winnersBracket, losersBracket) {
  const sorted = sortRosters(rosters);
  const final = finalGame(winnersBracket);
  const loserFinal = finalGame(losersBracket);
  const championRosterId = Number(league.metadata?.latest_league_winner_roster_id) || final?.w || null;
  const runnerUpRosterId = final?.p === 1 ? final.l : null;
  const toiletWinnerRosterId = loserFinal?.l || null;
  const biggestLoserRosterId = loserFinal?.w || null;

  const rows = sorted.map((roster, index) => {
    const finish = historyFinish(roster, index, championRosterId, runnerUpRosterId, toiletWinnerRosterId, biggestLoserRosterId);
    return {
      ownerId: roster.owner_id,
      rosterId: roster.roster_id,
      roster,
      rank: index + 1,
      team: teamName(roster, users),
      owner: ownerName(roster, users),
      record: `${stat(roster, "wins")}-${stat(roster, "losses")}`,
      pointsFor: points(roster, "fpts"),
      pointsAgainst: points(roster, "fpts_against"),
      finish,
    };
  });

  return {
    leagueId: league.league_id,
    season: league.season || "2025",
    rows,
    champion: rows.find((row) => row.rosterId === championRosterId),
    runnerUp: rows.find((row) => row.rosterId === runnerUpRosterId),
    toiletWinner: rows.find((row) => row.rosterId === toiletWinnerRosterId),
    biggestLoser: rows.find((row) => row.rosterId === biggestLoserRosterId),
  };
}

function bracketCards(bracket, rosters, users, label) {
  return bracket
    .slice()
    .sort((a, b) => (a.r || 0) - (b.r || 0) || (a.m || 0) - (b.m || 0))
    .map((game) => `
      <div class="bracket-game">
        <span class="bracket-meta">${label} Round ${game.r || "?"} · Game ${game.m || "?"}</span>
        <strong>${escapeHtml(rosterName(game.t1, rosters, users))} vs ${escapeHtml(rosterName(game.t2, rosters, users))}</strong>
        <span class="muted">Winner: ${escapeHtml(rosterName(game.w, rosters, users))}</span>
      </div>
    `);
}

function activityItem(transaction, rosters, users, index = 0) {
  const names = (transaction.roster_ids || []).map((id) => rosterName(id, rosters, users)).join(" / ");
  const adds = Object.keys(transaction.adds || {}).length;
  const drops = Object.keys(transaction.drops || {}).length;
  const type = transaction.type === "trade" ? "Trade" : transaction.type === "waiver" ? "Waiver" : "Free agent";
  const detail = transaction.type === "trade" ? `${transaction.roster_ids.length} teams involved` : `${adds} add${adds === 1 ? "" : "s"}, ${drops} drop${drops === 1 ? "" : "s"}`;
  return `
    <div class="activity-item">
      <span class="activity-meta">Week ${transaction.leg} · ${type}${transaction.created ? ` · ${escapeHtml(transactionDate(transaction.created))}` : ""}</span>
      <strong>${escapeHtml(names || "League move")}</strong>
      <span class="muted" data-transaction-detail="${index}">${detail}</span>
    </div>
  `;
}

async function hydrateTransactionDetails(transactions, data) {
  if (!transactions.length) return;
  try {
    const players = await loadPlayers();
    transactions.forEach((transaction, index) => {
      const target = document.querySelector(`[data-transaction-detail="${index}"]`);
      if (target) target.textContent = transactionDetail(transaction, data.rosters, data.users, players);
    });
  } catch (error) {
    console.warn("Player names unavailable for transaction details.", error);
  }
}

function transactionDetail(transaction, rosters, users, players) {
  if (!transaction) return "";
  const bid = transaction.settings?.waiver_bid ? ` · FAAB $${transaction.settings.waiver_bid}` : "";
  if (transaction.type === "trade") {
    return (transaction.roster_ids || [])
      .map((rosterId) => {
        const acquired = playerNamesForRoster(transaction.adds, rosterId, players);
        const moved = playerNamesForRoster(transaction.drops, rosterId, players);
        const pieces = [];
        if (acquired.length) pieces.push(`got ${acquired.join(", ")}`);
        if (moved.length) pieces.push(`sent ${moved.join(", ")}`);
        return `${rosterName(rosterId, rosters, users)} ${pieces.join("; ") || "moved assets"}`;
      })
      .join(" | ");
  }
  const adds = playerNamesForMap(transaction.adds, players);
  const drops = playerNamesForMap(transaction.drops, players);
  const parts = [];
  if (adds.length) parts.push(`Added ${adds.join(", ")}`);
  if (drops.length) parts.push(`Dropped ${drops.join(", ")}`);
  return `${parts.join(" · ") || "Roster move"}${bid}`;
}

function playerNamesForRoster(map, rosterId, players) {
  return Object.entries(map || {})
    .filter(([, destinationRosterId]) => Number(destinationRosterId) === Number(rosterId))
    .map(([playerId]) => playerName(playerId, players))
    .filter(Boolean);
}

function playerNamesForMap(map, players) {
  return Object.keys(map || {}).map((playerId) => playerName(playerId, players)).filter(Boolean);
}

function playerName(playerId, players) {
  const player = players[playerId];
  if (!player) return playerId;
  return player.full_name || `${player.first_name || ""} ${player.last_name || ""}`.trim() || playerId;
}

function movementStats(transactions, rosters, users) {
  const byRoster = new Map();
  let tradeCount = 0;
  let addDropCount = 0;
  for (const transaction of transactions) {
    if (transaction.type === "trade") tradeCount += 1;
    else addDropCount += 1;
    for (const rosterId of transaction.roster_ids || []) {
      byRoster.set(rosterId, (byRoster.get(rosterId) || 0) + 1);
    }
  }
  const top = [...byRoster.entries()].sort((a, b) => b[1] - a[1])[0];
  const roster = rosters.find((item) => item.roster_id === top?.[0]);
  return { tradeCount, addDropCount, waiverHawk: roster ? { name: teamName(roster, users), count: top[1] } : null };
}

function sortRosters(rosters, users = currentData?.users || []) {
  if (shouldSortLeagueTableByFirstName(rosters)) {
    return [...rosters].sort((a, b) => {
      const draftDiff = draftOrderRank(a, users) - draftOrderRank(b, users);
      if (draftDiff) return draftDiff;
      const aName = ownerIdentityName(a, users);
      const bName = ownerIdentityName(b, users);
      const firstDiff = trueFirstName(aName).localeCompare(trueFirstName(bName), undefined, { sensitivity: "base" });
      if (firstDiff) return firstDiff;
      return aName.localeCompare(bName, undefined, { sensitivity: "base" });
    });
  }
  return [...rosters].sort((a, b) => {
    const winDiff = stat(b, "wins") - stat(a, "wins");
    if (winDiff) return winDiff;
    const lossDiff = stat(a, "losses") - stat(b, "losses");
    if (lossDiff) return lossDiff;
    return totalPoints(b, "fpts") - totalPoints(a, "fpts");
  });
}

function draftOrderRank(roster, users) {
  const name = ownerIdentityName(roster, users).toLowerCase();
  const index = DRAFT_ORDER_2026.findIndex((manager) => manager.toLowerCase() === name);
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
}

function shouldSortLeagueTableByFirstName(rosters) {
  return shouldShowDraftOrderMock(rosters);
}

function shouldShowDraftOrderMock(rosters) {
  return PAGE === "current"
    && currentData?.league?.status === "pre_draft"
    && rosters.every((roster) => !stat(roster, "wins") && !stat(roster, "losses") && !totalPoints(roster, "fpts"));
}

function trueFirstName(name) {
  return String(name || "").trim().split(/\s+/)[0] || "";
}

function teamCell(roster, users, options = {}) {
  const badge = standingsClinchBadges[options.clinch];
  const tag = PAGE === "current" ? "button" : "div";
  const attrs = PAGE === "current"
    ? `type="button" data-roster-link="${escapeHtml(roster.roster_id)}" aria-label="Open ${escapeHtml(teamName(roster, users))} team page${badge ? `. ${badge[1]}` : ""}"`
    : "";
  return `
    <${tag} class="team-cell" ${attrs}>
      ${badge
        ? `<span class="standings-avatar">${avatar(roster, users)}<span class="standings-clinch is-${options.clinch}" title="${badge[1]}" aria-hidden="true">${badge[0]}</span></span>`
        : avatar(roster, users)}
      <div class="team-copy">
        <strong><span class="team-name-text">${escapeHtml(teamName(roster, users))}</span>${projectedResultBadge(options.projectedResult)}</strong>
        <span class="username">${escapeHtml(ownerIdentityName(roster, users))}</span>
      </div>
    </${tag}>
  `;
}

function projectedResultBadge(result) {
  if (!result) return "";
  const className = result === "W" ? "win" : result === "L" ? "loss" : "tie";
  return `<b class="projected-result ${className}" aria-label="Projected ${result === "W" ? "win" : result === "L" ? "loss" : "tie"}">${result}</b>`;
}

function managerCell(roster, users, options = {}) {
  const isInteractive = options.interactive !== false && PAGE === "current";
  const tag = isInteractive ? "button" : "div";
  const attrs = isInteractive
    ? `type="button" data-roster-link="${escapeHtml(roster.roster_id)}" aria-label="Open ${escapeHtml(ownerIdentityName(roster, users))} team page"`
    : "";
  const subline = options.subline
    ? `<span class="username">${escapeHtml(options.subline)}</span>`
    : "";
  return `
    <${tag} class="team-cell" ${attrs}>
      ${avatar(roster, users)}
      <div class="team-copy">
        <strong>${escapeHtml(ownerIdentityName(roster, users))}</strong>
        ${subline}
      </div>
    </${tag}>
  `;
}

function avatar(roster, users, options = {}) {
  if (!roster) return `<span class="avatar">--</span>`;
  const user = userForRoster(roster, users);
  const avatarUrl = highResolutionAvatarUrl(user?.metadata?.avatar);
  const avatarId = user?.avatar;
  const initials = initialsFor(options.initialsSource || teamName(roster, users));
  if (avatarUrl) return `<span class="avatar"><img alt="" src="${escapeHtml(avatarUrl)}" loading="lazy" decoding="async" /></span>`;
  if (!avatarId) return `<span class="avatar">${escapeHtml(initials)}</span>`;
  return `<span class="avatar"><img alt="" src="https://sleepercdn.com/avatars/${escapeHtml(avatarId)}" loading="lazy" decoding="async" /></span>`;
}

function highResolutionAvatarUrl(url) {
  return String(url || "").replace("sleepercdn.com/avatars/thumbs/", "sleepercdn.com/avatars/");
}

function displayWeek(league, state = {}) {
  if (!league) return 1;
  if (league.status === "complete") return clampWeek(league.settings?.last_scored_leg || league.settings?.leg || 17);
  return clampWeek(state.display_week || state.week || league.settings?.leg || 1);
}

function completedThroughWeek(league, state = {}) {
  if (league?.status === "complete") return clampWeek(league.settings?.last_scored_leg || league.settings?.leg || 18);
  const lastScoredWeek = Number(league?.settings?.last_scored_leg || 0);
  const previousWeek = Number(state?.previous_week || 0);
  const stateWeek = Number(state?.display_week || state?.week || 1);
  const leagueWeek = Number(league?.settings?.leg || stateWeek || 1);
  return Math.max(0, Math.min(18, Math.max(lastScoredWeek, previousWeek, Math.min(stateWeek, leagueWeek) - 1)));
}

function finalGame(bracket) {
  return [...bracket].sort((a, b) => (b.r || 0) - (a.r || 0)).find((game) => game.p === 1 || game.w);
}

function historyFinish(roster, index, championRosterId, runnerUpRosterId, toiletWinnerRosterId, biggestLoserRosterId) {
  if (roster.roster_id === championRosterId) return "Champion";
  if (roster.roster_id === runnerUpRosterId) return "Runner-up";
  if (roster.roster_id === toiletWinnerRosterId) return "Toilet Bowl survivor";
  if (roster.roster_id === biggestLoserRosterId) return "💩 King";
  return `Seed #${index + 1}`;
}

function historyForRoster(roster, history) {
  return history?.rows.find((row) => row.ownerId === roster.owner_id) || history?.rows.find((row) => row.rosterId === roster.roster_id);
}

function shortFinish(finish) {
  return finish.replace("Toilet Bowl survivor", "Survivor").replace("Runner-up", "2nd").replace("Champion", "Champ");
}

function teamName(roster, users) {
  const user = userForRoster(roster, users);
  const override = archive2025TeamNameOverride(user);
  if (override) return override;
  return user?.metadata?.team_name?.trim() || user?.display_name || user?.username || `Roster ${roster.roster_id}`;
}

function archive2025TeamNameOverride(user) {
  if (!user || (PAGE !== "archive" && !isHistoricalCurrentPreview())) return "";
  const username = user.username?.toLowerCase();
  const displayName = user.display_name?.toLowerCase();
  return ARCHIVE_2025_TEAM_NAME_OVERRIDES[username] || ARCHIVE_2025_TEAM_NAME_OVERRIDES[displayName] || "";
}

function ownerName(roster, users) {
  const user = userForRoster(roster, users);
  return user?.display_name || user?.username || "Sleeper owner";
}

function ownerIdentityName(roster, users) {
  const user = userForRoster(roster, users);
  const username = user?.username?.toLowerCase();
  if (username && OWNER_REAL_NAMES[username]) return OWNER_REAL_NAMES[username];
  const displayName = user?.display_name?.toLowerCase();
  if (displayName && OWNER_REAL_NAMES[displayName]) return OWNER_REAL_NAMES[displayName];
  return user?.display_name || user?.username || "Sleeper owner";
}

function userForRoster(roster, users) {
  return users.find((user) => user.user_id === roster.owner_id);
}

function rosterName(rosterId, rosters, users) {
  const roster = rosters.find((item) => item.roster_id === rosterId);
  return roster ? teamName(roster, users) : "TBD";
}

function rosterManagerName(rosterId, rosters, users) {
  const roster = rosters.find((item) => item.roster_id === rosterId);
  return roster ? ownerIdentityName(roster, users) : "TBD";
}

function stat(roster, key) {
  return Number(roster.settings?.[key] || 0);
}

function totalPoints(roster, key) {
  return stat(roster, key) + stat(roster, `${key}_decimal`) / 100;
}

function points(roster, key) {
  return totalPoints(roster, key).toFixed(2);
}

function shortPoints(roster, key) {
  return Math.round(totalPoints(roster, key));
}

function scoreFor(matchup) {
  return Number(matchup?.custom_points ?? matchup?.points ?? 0);
}

function statusLabel(status) {
  return String(status || "").replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

function visibleMatchupWeekLimit(leagueWeek) {
  const week = clampWeek(leagueWeek || 1);
  return week < 15 ? 14 : week;
}

function availableMatchupWeeks(leagueWeek) {
  const limit = visibleMatchupWeekLimit(leagueWeek);
  return WEEKS.filter((week) => week <= limit);
}

function buildWeekOptions(maxWeek = 14) {
  els.weekSelect.innerHTML = WEEKS
    .filter((week) => week <= maxWeek)
    .map((week) => `<option value="${week}">Week ${week}</option>`)
    .join("");
}

function selectedMatchupWeek(fallbackWeek) {
  return clampWeek(previewWeek() || previewedWeek || fallbackWeek);
}

function groupBy(items, callback) {
  const grouped = new Map();
  for (const item of items) {
    const key = callback(item);
    const group = grouped.get(key) || [];
    group.push(item);
    grouped.set(key, group);
  }
  return grouped;
}

function setStatus(message, state) {
  if (!els.status || !els.statusDot) return;
  els.status.textContent = message;
  els.statusDot.classList.toggle("ready", state === "ready");
  els.statusDot.classList.toggle("error", state === "error");
}

function clampWeek(week) {
  return Math.min(Math.max(Number(week) || 1, 1), 18);
}

function formatTime() {
  return `${new Intl.DateTimeFormat(undefined, { timeZone: displayTimeZone(), hour: "numeric", minute: "2-digit" }).format(currentDate())} ${localTimezoneLabel()}`;
}

function formatRefreshStamp() {
  return `${new Intl.DateTimeFormat(undefined, { timeZone: displayTimeZone(), month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(currentDate())} ${localTimezoneLabel()}`;
}

function formatKickoff(value) {
  if (!value) return "TBD";
  return `${new Intl.DateTimeFormat(undefined, { timeZone: displayTimeZone(), weekday: "short", hour: "numeric", minute: "2-digit" }).format(new Date(value))} ${localTimezoneLabel()}`;
}

function formatCountdownTarget(value) {
  return `${new Intl.DateTimeFormat(undefined, { timeZone: displayTimeZone(), weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(value))} ${localTimezoneLabel()}`;
}

function localTimezoneLabel() {
  return TIME_ZONE_LABELS[displayTimeZone()] || "ET";
}

function displayTimeZone() {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  return TIME_ZONE_LABELS[zone] ? zone : EASTERN_TIME_ZONE;
}

function transactionDate(ms) {
  return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", timeZone: EASTERN_TIME_ZONE }).format(new Date(ms));
}

function relativeDate(ms) {
  const diff = Date.now() - ms;
  const minutes = Math.max(Math.round(diff / 60000), 0);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.round(hours / 24)}d ago`;
}

function isToday(value) {
  return easternDateKey(value) === easternDateKey();
}

function currentDate() {
  if (PRESENTATION_PREVIEW === "wednesday") return new Date("2026-09-09T12:00:00-04:00");
  if (PRESENTATION_PREVIEW === "tnf") return new Date("2025-10-23T12:00:00-04:00");
  if (PRESENTATION_PREVIEW === "friday") return new Date("2025-10-24T12:00:00-04:00");
  if (PRESENTATION_PREVIEW === "saturday") return new Date("2025-10-25T12:00:00-04:00");
  if (PRESENTATION_PREVIEW === "snf") return new Date("2025-10-26T12:00:00-04:00");
  if (!DATE_PREVIEW || !/^\d{4}-\d{2}-\d{2}$/.test(DATE_PREVIEW)) return new Date();
  return new Date(`${DATE_PREVIEW}T12:00:00-04:00`);
}

function easternParts(value = currentDate()) {
  return datePartsForZone(value, EASTERN_TIME_ZONE);
}

function modeRolloverDate(value = currentDate()) {
  return new Date(new Date(value).getTime() - 3 * 60 * 60 * 1000);
}

function modeRolloverParts(value = currentDate()) {
  return datePartsForZone(modeRolloverDate(value), displayTimeZone());
}

function displayDateKey(value = currentDate()) {
  const parts = datePartsForZone(value, displayTimeZone());
  return `${parts.year}-${String(parts.month).padStart(2, "0")}-${String(parts.day).padStart(2, "0")}`;
}

function modeDateKey(value = currentDate()) {
  return displayDateKey(modeRolloverDate(value));
}

function datePartsForZone(value = currentDate(), timeZone = EASTERN_TIME_ZONE) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
  }).formatToParts(new Date(value));
  const get = (type) => parts.find((part) => part.type === type)?.value || "";
  const weekdays = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
    weekday: weekdays[get("weekday")] ?? 0,
  };
}

function easternDateKey(value = currentDate()) {
  const parts = easternParts(value);
  return `${parts.year}-${String(parts.month).padStart(2, "0")}-${String(parts.day).padStart(2, "0")}`;
}

function initialsFor(name) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
}

function normalizePlayerName(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}
