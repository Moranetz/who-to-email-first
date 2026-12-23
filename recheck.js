/**
 * Opens every fund's page and tests that the line we quote is still on it.
 * Run with: node recheck.js        Exits 1 if anything changed.
 */
const { FUNDS } = require("./funds.js");

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", rsquo: "’" };
const plain = (html) =>
  html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&(\w+);/g, (m, n) => ENTITIES[n] ?? m);
const key = (s) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[\s*|]+/g, " ").trim();

async function check(fund) {
  try {
    const res = await fetch(fund.src, { headers: { "user-agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(20000) });
    if (!res.ok) return `couldn't open (${res.status})`;
    const html = await res.text();
    // Some quotes sit in the page's description tag, so test the raw source too.
    return [plain(html), html].some((t) => key(t).includes(key(fund.say))) ? "ok" : "CHANGED";
  } catch (e) {
    return `couldn't open (${e.cause?.code || e.name})`;
  }
}

(async () => {
  const results = await Promise.all(FUNDS.map(async (f) => [f, await check(f)]));
  const bad = results.filter(([, r]) => r !== "ok");
  for (const [f, r] of bad) console.log(`${f.name}: ${r}\n  ${f.src}\n  "${f.say}"`);
  console.log(`${results.length - bad.length} of ${results.length} quotes are still on the fund's page.`);
  process.exitCode = bad.length ? 1 : 0;
})();
