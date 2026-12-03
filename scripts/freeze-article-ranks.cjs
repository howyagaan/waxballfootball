const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const dataDir = path.join(root, "assets/data");
const snapshotPath = path.join(dataDir, "article-rank-snapshots-2026.js");
const rankPath = path.join(root, "article-ranks.js");
global.window = {};
require(path.join(dataDir, "h2h-data.js"));
require(path.join(dataDir, "articles-2026.js"));
if (fs.existsSync(snapshotPath)) require(snapshotPath);

const snapshots = window.WAXBALL_ARTICLE_RANK_SNAPSHOTS || {};
for (const article of window.WAXBALL_ARTICLES_2026.filter(({ published }) => published)) {
  const { week, url } = article;
  if (snapshots[week]) continue;
  const html = fs.readFileSync(path.join(root, url), "utf8");
  const keys = [...new Set([...html.matchAll(/data-article-rank-key="([^"]+)"/g)].map((match) => match[1]))];
  if (!keys.length) continue;
  window.location = { pathname: url };
  delete require.cache[rankPath];
  const boards = require(rankPath)();
  snapshots[week] = Object.fromEntries(keys.map((key) => {
    if (!boards[key]) throw new Error(`Week ${week}: missing leaderboard ${key}`);
    return [key, boards[key]];
  }));
}
const entries = Object.entries(snapshots).map(([week, boards]) => `  "${week}": ${JSON.stringify(boards)}`);
fs.writeFileSync(snapshotPath, `window.WAXBALL_ARTICLE_RANK_SNAPSHOTS = {\n${entries.join(",\n")}\n};\n`);
