/** The matching rules. Plain code, so a founder or a fund can see why a name is on the list. */
const STAGES = { pre: "Pre-seed", seed: "Seed", a: "Series A" };
const FIELDS = {
  aiinfra: "AI infrastructure", enterprise: "Enterprise software", smb: "Small-business software",
  devtools: "Developer tools", consumer: "Consumer apps", commerce: "Consumer brand or commerce",
  hardware: "Hardware", robotics: "Robotics or manufacturing", fintech: "Fintech",
  health: "Health software", bio: "Biotech", market: "Marketplace", crypto: "Crypto",
};
/** The fields the page offers. Add one when enough funds name it: `node test.js` prints the coverage. */
const OFFERED = ["aiinfra", "devtools", "enterprise", "fintech", "health", "consumer", "hardware", "robotics"];
const PLACES = { us: "United States", ca: "Canada", eu: "Europe", latam: "Latin America", other: "Another region" };
const AREA = {
  us: ["us"], na: ["us", "ca"], americas: ["us", "ca", "latam"], world: Object.keys(PLACES),
  ca: ["ca"], eu: ["eu"], latam: ["latam"],
};

const TOO_SMALL = 0.05; // a check under 5% of the round isn't worth the founder's time
const MOST_OF_ROUND = 0.7; // a smallest check above this would crowd everyone else out
const LEAD_SHARE = 0.4; // a lead usually takes at least this much

const money = (m) => (m >= 1 ? `$${+m.toFixed(2)}M` : `$${Math.round(m * 1000)}K`);
const range = (f) =>
  f.native ? f.native : f.min === f.max ? money(f.min) : f.min ? `${money(f.min)} to ${money(f.max)}` : `up to ${money(f.max)}`;
const lower = (s) => (/^(AI|Series|United|Canada|Europe|Latin)/.test(s) ? s : s[0].toLowerCase() + s.slice(1));

const fit = (why) => ({ result: "fit", why });
const ask = (why) => ({ result: "ask", why });
const far = (why) => ({ result: "far", why }); // they name fields, and this isn't one
const no = (why) => ({ result: "no", why });

function stageRule(c, f) {
  if (!f.stages) return c.stage === "a" ? ask("They only say “early stage”, so ask if that covers Series A") : fit("They invest early");
  if (f.stages.includes(c.stage)) return fit(`They invest at ${lower(STAGES[c.stage])}`);
  return no(`They only list ${f.stages.map((s) => lower(STAGES[s])).join(" and ")}`);
}
/** The fund with its check for this founder's stage, when its site gives one per stage. */
const atStage = (c, f) => {
  const check = f.checks?.[c.stage];
  return check ? { ...f, min: check[0], max: check[1] } : f;
};
function roundRule(c, fund) {
  const f = atStage(c, fund);
  if (!(c.round > 0)) return ask("Add your round size");
  if (f.min > c.round) return no(`Their smallest check${f.native ? "" : `, ${money(f.min)},`} is more than your round`);
  if (f.cap && c.round > f.cap) return no(`They join rounds of ${money(f.cap)} or less`);
  if (f.needsLead && !c.led) return ask("They only join once you have a lead");
  if (f.max < c.round * TOO_SMALL) return no(`Their biggest check${f.native ? "" : `, ${money(f.max)},`} is tiny next to your round`);
  if (c.led && f.min > c.round / 2) return ask("Your lead may not leave room for their smallest check");
  if (f.min > c.round * MOST_OF_ROUND) return ask("Even their smallest check is most of your round");
  return fit(`They write ${range(f)}`);
}
function fieldRule(c, f) {
  const field = lower(FIELDS[c.field]);
  if (f.wont?.includes(c.field)) return no(`They don’t back ${field}`);
  if (f.ai && !c.ai) return no("They only back AI products");
  if (f.aiOr && !c.ai && f.fits?.includes(c.field)) return ask(`Without AI at the core, they only back ${f.aiOr}`);
  if (f.niche && f.fits?.includes(c.field)) return ask(`Only if it’s for ${f.niche}`);
  if (f.fits?.includes(c.field)) return fit(`They back ${field}`);
  if (f.any) return fit("They’re open to most fields");
  if (f.only) return no(`Their focus isn’t ${field}`);
  return f.fits ? far(`They name other fields, not ${field}`) : ask("Look at their portfolio, because their site names no fields");
}
/** Words that show a fund's one-line summary already covers the founder's field. */
const MENTIONS = {
  aiinfra: /\bAI\b|infrastructure|deep tech/i, devtools: /developer|infrastructure|software|deep tech/i, enterprise: /enterprise|software|business|B2B|SaaS/i,
  fintech: /fintech|financ|wealth|payments/i, health: /health|care|medic|bio|life science/i, consumer: /consumer/i,
  hardware: /hardware|deep tech|physical|chips|frontier/i, robotics: /robot|industr|manufactur|physical|hardware|deep tech|frontier/i,
};
/** They back the founder's field, but their summary is about something else, so the page says so. */
const alsoBacks = (c, f) =>
  f.fits?.includes(c.field) && !f.any && MENTIONS[c.field] && !MENTIONS[c.field].test(f.does) ? `Also backs ${lower(FIELDS[c.field])}` : "";
const AREA_NAME = { us: "the US", ca: "Canada", eu: "Europe", latam: "Latin America", other: "a few other countries" };
const listed = (names) => (names.length < 2 ? names.join() : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`);
function placeRule(c, f) {
  const areas = Array.isArray(f.geo) ? f.geo : AREA[f.geo];
  if (f.asks?.[c.place]) return ask(f.asks[c.place]);
  if (f.abroad && c.place !== "us") return ask(f.abroad); // their own condition for founders outside the US
  if (!f.geo) return c.place === "us" ? fit("You’re both in the US") : { ...ask("They don’t say if they invest outside the US"), unsaid: true };
  if (areas.includes(c.place)) {
    if (f.from) return ask(`Only if you’re from ${f.from}`);
    if (f.mainly && f.mainly !== c.place) return fit(`Most of their investing is in ${AREA_NAME[f.mainly]}, with some where you are`);
    return fit("Your location works for them");
  }
  if (f.strict) return no("They can’t invest where you are");
  return areas.length === 1 ? no(`They focus on ${AREA_NAME[areas[0]]}`) : ask(`They mostly invest in ${listed(areas.map((a) => AREA_NAME[a]))}`);
}

const match = (c, f) => [stageRule(c, f), roundRule(c, f), fieldRule(c, f), placeRule(c, f)];
const verdict = (rules) => ["no", "far", "ask"].find((v) => rules.some((r) => r.result === v)) || "fit";
const canLead = (c, f) =>
  !c.led && Boolean(f.lead) && (!f.leads || f.leads.includes(c.stage)) && !(c.round > f.leadCap) && atStage(c, f).max >= c.round * LEAD_SHARE;

/**
 * The short list. A round needs a lead, so if funds that could lead fit but rank lower,
 * the best two take the last places.
 */
function shortlist(fits, size = 5, leads = 2) {
  const top = fits.slice(0, size);
  const extra = fits.slice(size).filter((x) => x.lead && !x.quiet);
  while (extra.length && top.filter((x) => x.lead).length < leads) {
    const last = top.findLastIndex((x) => !x.lead);
    top.splice(last, 1);
    top.push(extra.shift());
  }
  return top;
}

/** The later of the newest fund they filed with the SEC and the newest they announced. Funds outside the US often never file. */
const newestFund = (f) =>
  f.raised && !(f.filed > f.raised.date) ? { ...f.raised, told: "announced" } : f.filed ? { name: f.newest, date: f.filed, told: "filed" } : null;
/** That fund is under two years old. */
const isFresh = (f) => Boolean(newestFund(f)) && Date.now() - Date.parse(newestFund(f).date) < 2 * 365 * 864e5;

/** The fund focuses on the founder's part of the world, outside the US. Saying "we invest anywhere" doesn't count. */
const isLocal = (c, f) => {
  if (c.place === "us" || !f.geo) return false;
  if (f.mainly) return f.mainly === c.place;
  const areas = Array.isArray(f.geo) ? f.geo : AREA[f.geo];
  return areas.includes(c.place) && !areas.includes("us");
};

/** Best first: fewest open questions, then named field, focus on the founder's region, able to lead, a check that fills more of the round, focus on the field, a fund raised lately, quick to answer. */
/** `quiet` says which funds have no recent new investment. They go after the others that fit, because a founder's first emails are the ones that cost most. */
function rank(c, funds, quiet = () => false) {
  const score = ({ fund, rules, verdict: v }) =>
    ({ fit: 0, ask: 100, far: 200, no: 1000 })[v] +
    rules.filter((r) => r.result === "ask").length * 10 +
    (fund.mainly && fund.mainly !== c.place ? 5 : 0) + // they do invest here, less often
    (quiet(fund) ? 30 : 0) +
    (alsoBacks(c, fund) ? 2 : 0) + // it's one of their fields, but not what they lead with
    (fund.home && fund.home !== c.place ? 30 : 0) - // few founders elsewhere are from there, so it goes to the end of its group
    (fund.fits?.includes(c.field) ? 6 + 4 / fund.fits.length : 0) - // a fund that names two fields means it more than one that names eight
    (isLocal(c, fund) ? 6 : 0) - // about as much as naming the field
    (isFresh(fund) ? 2 : 0) -
    (canLead(c, fund) ? 4 : 0) -
    (c.round > 0 && !c.led ? 6 * Math.min(1, fund.max / c.round) : 0) -
    (fund.fast ? 2 : 0);
  const share = (x) => (c.led ? 0 : Math.min(x.fund.max, c.round || 0)); // with a lead in place, filling the round matters less
  return funds
    .map((one) => {
      const fund = atStage(c, one);
      const rules = match(c, fund);
      return { fund, rules, verdict: verdict(rules), lead: canLead(c, fund), quiet: quiet(fund) };
    })
    .sort((a, b) => score(a) - score(b) || share(b) - share(a) || a.fund.name.localeCompare(b.fund.name));
}

/** The lowest and highest true reply rate that could easily give this many answers (exact 95% interval). */
function replyRange(answered, emails) {
  if (answered * 2 > emails) return replyRange(emails - answered, emails).map((p) => 1 - p).reverse(); // the same sum from the other end, where it rounds less
  const atMost = (k, p) => { // chance of k answers or fewer
    let term = (1 - p) ** emails, sum = term;
    for (let i = 1; i <= k; i++) sum += term *= ((emails - i + 1) / i) * (p / (1 - p));
    return sum;
  };
  const solve = (tooLow) => {
    let low = 0, high = 1;
    for (let i = 0; i < 50; i++) { const mid = (low + high) / 2; if (tooLow(mid)) low = mid; else high = mid; }
    return low;
  };
  return [
    answered === 0 ? 0 : solve((p) => 1 - atMost(answered - 1, p) < 0.025),
    answered === emails ? 1 : solve((p) => atMost(answered, p) > 0.025),
  ];
}

/**
 * The emails old enough to count. Every one waits the same week, answered or not: quick replies would
 * otherwise count at once and silence only later, which makes the rate look too high. An introduction isn't a cold email.
 */
const settled = (mails, days = 7, now = Date.now()) => mails.filter((m) => !m.intro && now - Date.parse(m.on) >= days * 864e5);

/** What the answers so far can tell a founder about the email itself. Says nothing before five. */
function readReplies(answered, emails, passed = 0) {
  if (emails < 5) return "";
  const percent = (p) => (p > 0 && p < 0.005 ? "under 1%" : `${Math.round(p * 100)}%`);
  if (answered === 0) {
    const luck = 0.9 ** emails; // silence from everyone, if one in ten would normally answer
    return luck >= 0.05
      ? `No answers from ${emails} emails yet. Even if one in ten funds would answer you, that happens ${percent(luck)} of the time, so it’s too early to blame the email.`
      : `No answers from ${emails} emails, so the real rate is probably under ${Math.ceil(replyRange(0, emails)[1] * 100)}%. That can be the email, the funds you picked or how rarely cold email works, and a count can’t tell you which. Ask for introductions next.`;
  }
  if (answered >= 3 && passed === answered && answered / emails >= 0.3)
    return `${answered} of ${emails} answered, and every answer was a no. So silence isn’t the problem. Before you rewrite the email, look at the round, the proof and which funds you pick.`;
  const count = `${answered} of ${emails} answered${passed ? `, and ${passed === answered ? (passed === 1 ? "it was a no" : "every answer was a no") : `${passed} said no`}` : ""}`;
  const [low, high] = replyRange(answered, emails);
  const between = `${percent(low)} to ${percent(high)}`;
  return high - low > 0.2
    ? `${count}. With this few, the real rate could be anywhere from ${between}, so don’t judge a new version of the email on a handful of sends.`
    : `${count}. The real rate is probably ${between}.`;
}

/**
 * Reads the dates in a list a spreadsheet may have rewritten, as ISO days. 03/04/2026 can mean two days,
 * so the order comes from the rest of the list: a number over 12, or a day that hasn't happened yet.
 * A date it can't settle comes back empty.
 */
function readDates(texts, now = Date.now()) {
  const short = /^(\d{1,2})([./-])(\d{1,2})\2(\d{4}|\d\d)$/;
  const iso = (y, m, d) => {
    const at = new Date(+y < 100 ? 2000 + +y : +y, m - 1, d, 12);
    return at.getMonth() === m - 1 && at.getDate() === +d ? at.toISOString() : "";
  };
  const read = (text, order) => {
    const whole = text.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
    if (whole) return iso(whole[1], whole[2], whole[3]);
    const part = text.match(short);
    if (!part) { const time = Date.parse(text); return time ? new Date(time).toISOString() : ""; }
    const [, a, mark, b, y] = part;
    if (mark === "." || order === "day") return iso(y, b, a);
    return order === "month" ? iso(y, a, b) : "";
  };
  const clean = texts.map((t) => (t ?? "").trim());
  const open = clean.filter((t) => short.test(t) && !t.includes("."));
  const works = (order) => open.every((t) => { const day = read(t, order); return day && Date.parse(day) < now + 864e5; });
  const orders = ["day", "month"].filter(works);
  return clean.map((t) => (t ? read(t, orders.length === 1 ? orders[0] : "") : ""));
}

if (typeof module !== "undefined")
  module.exports = { STAGES, FIELDS, OFFERED, shortlist, PLACES, money, range, lower, match, verdict, canLead, alsoBacks, newestFund, rank, isLocal, replyRange, settled, readReplies, readDates };
