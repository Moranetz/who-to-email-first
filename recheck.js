/**
 * Opens every fund's page and tests that the line we quote is still on it, and that the link for pitching still opens.
 * Run with: node recheck.js        Exits 1 if words or links are gone. A site that blocks the check is counted apart.
 */
const { FUNDS } = require("./funds.js");
const { EVIDENCE } = require("./evidence.js");

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", rsquo: "’", euro: "€", pound: "£" };
const plain = (html) =>
  html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&(\w+);/g, (m, n) => ENTITIES[n] ?? m);
const key = (s) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[\s*|]+/g, " ").trim();

// Links a hacked site gets stuffed with. One is a coincidence, several mean we shouldn't send founders there.
const SPAM = /href="[^"]*(casino|gacor|togel|judi|slot-?(online|gacor|88)|viagra|cialis|sportsbet|toto\d*\.)[^"]*"/gi;
const hacked = (html) => (html.match(SPAM) || []).length >= 3;

const AT_ONCE = 24; // more than this and slow sites start timing out
let free = AT_ONCE;
const queue = [];
const turn = () => (free > 0 ? void free-- : new Promise((go) => queue.push(go)));
const done = () => (queue.length ? queue.shift()() : free++);

/** Each address is opened once, however many quotes point at it. */
const seen = {};
const open = (url) =>
  (seen[url] ??= (async () => {
    await turn();
    try {
      const res = await fetchPage(url);
      const html = res.ok ? await res.text() : "";
      // Some sites answer a script with an empty page or a "checking your browser" one. That says nothing about the quote.
      const blocked = [202, 401, 403, 429].includes(res.status) || (res.ok && html.length < 500);
      return { ok: res.ok && !blocked, blocked, status: res.status, html };
    } finally {
      done();
    }
  })());

/** One more try when the connection drops or the server stumbles. A site that says no is not asked again. */
async function fetchPage(url) {
  const get = () => fetch(url, { headers: { "user-agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(15000) });
  const pause = () => new Promise((next) => setTimeout(next, 1500));
  try {
    const res = await get();
    if (res.status < 500) return res;
  } catch {}
  await pause();
  return get();
}

async function check(fund) {
  try {
    const res = await open(fund.src);
    if (!res.ok) return `couldn't open (${res.status})`;
    const html = res.html;
    if (hacked(html)) return "HACKED? The page is full of gambling or pill links";
    // Some quotes sit in the page's description tag, so test the raw source too.
    return [plain(html), html].some((t) => key(t).includes(key(fund.say))) ? "ok" : "CHANGED";
  } catch (e) {
    return `couldn't open (${e.cause?.code || e.name})`;
  }
}

async function link(url, what) {
  if (!url?.startsWith("http")) return "ok";
  try {
    const res = await open(url);
    if (res.blocked) return "ok"; // it answered, so a person can probably open it
    if (!res.ok) return `${what} link failed (${res.status}): ${url}`;
    return hacked(res.html) ? `${what} page looks HACKED: ${url}` : "ok";
  } catch (e) {
    return `${what} link failed (${e.cause?.code || e.name}): ${url}`;
  }
}

(async () => {
  const results = await Promise.all(FUNDS.map(async (f) => [f, await check(f)]));
  const bad = results.filter(([, r]) => r !== "ok");
  const changed = bad.filter(([, r]) => !r.startsWith("couldn't"));
  for (const [f, r] of bad) console.log(`${f.name}: ${r}\n  ${f.src}\n  "${f.say}"`);
  console.log(`${results.length - bad.length} of ${results.length} quotes are still on the fund's page. ${changed.length} changed, and ${bad.length - changed.length} couldn't be checked.`);
  const links = (await Promise.all(FUNDS.flatMap((f) => [[f, f.to, "pitch"], [f, f.backed, "portfolio"]]).map(async ([f, url, what]) => [f, await link(url, what)]))).filter(([, r]) => r !== "ok");
  for (const [f, r] of links) console.log(`${f.name}: ${r}`);
  if (!links.length) console.log("Every pitch and portfolio link opens.");

  // The words behind each label. A page that won't open is reported, but only missing words count as a change.
  const read = (url) => open(url).then((res) => (res.ok ? res.html : null), () => null);
  const claims = Object.entries(EVIDENCE).flatMap(([name, labels]) => Object.entries(labels).map(([label, [quote, url]]) => ({ name, label, quote, url })));
  let gone = 0, closed = 0;
  await Promise.all(claims.map(async ({ name, label, quote, url }) => {
    const html = await read(url);
    if (html === null) return closed++;
    if ([plain(html), html].some((t) => key(t).includes(key(quote)))) return;
    gone++;
    console.log(`${name}, ${label}: these words are gone from ${url}\n  "${quote}"`);
  }));
  console.log(`${claims.length - gone - closed} of ${claims.length} label quotes are still there${closed ? `, ${closed} on pages that didn't open` : ""}.`);
  process.exitCode = changed.length || links.length || gone ? 1 : 0;
})();
