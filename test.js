/** Run with: node test.js */
const assert = require("assert");
const { FUNDS } = require("./funds.js");
const { EVIDENCE } = require("./evidence.js");
const { SEEN, SEEN_ON, notSeen } = require("./seen.js");
const { STAGES, FIELDS, OFFERED, PLACES, match, verdict, canLead, alsoBacks, newestFund, rank, isLocal, range, shortlist, replyRange, settled, readReplies, readDates } = require("./match.js");

const base = { stage: "seed", round: 3, place: "us", field: "aiinfra", ai: true };
const fund = (name) => FUNDS.find((f) => f.name === name) || assert.fail(`no fund called ${name}`);
const check = (change, name, expected) =>
  assert.equal(verdict(match({ ...base, ...change }, fund(name))), expected, `${name} ${JSON.stringify(change)}`);

// Rules
check({}, "Mango Capital", "fit");
check({ field: "consumer" }, "Mango Capital", "no");
check({}, "Baukunst", "no");
check({ stage: "pre", round: 2 }, "Baukunst", "fit");
check({}, "Root Ventures", "ask");
check({ round: 5 }, "Root Ventures", "fit");
check({ round: 2 }, "Root Ventures", "no");
check({ round: 8 }, "Precursor Ventures", "no");
check({ ai: false }, "Vela Partners", "no");
check({ field: "commerce" }, "Sugar Capital", "fit");
check({}, "Sugar Capital", "no");
check({ place: "other" }, "NextGen Venture Partners", "no");
check({ place: "other" }, "Weekend Fund", "fit");
check({ place: "eu" }, "MMC", "fit");
check({ place: "us" }, "MMC", "no");
check({ place: "ca" }, "Two Small Fish", "fit");
check({ place: "us" }, "Two Small Fish", "fit");
check({ place: "eu" }, "Golden Ventures", "no");
check({ place: "eu", field: "hardware", ai: false }, "IQ Capital", "fit");
// Labels corrected on 2026-12-28, each from the fund's own page
check({ field: "fintech", ai: false }, "Better Tomorrow Ventures", "fit");
assert.equal(rank({ ...base, field: "fintech", ai: false }, FUNDS)[0].verdict, "fit");
check({ field: "robotics", round: 5 }, "Dynamo Ventures", "fit");
for (const field of ["aiinfra", "devtools"]) check({ field }, "Vertex Ventures US", "fit");
check({}, "Javelin Venture Partners", "fit");
check({ field: "enterprise" }, "Alumni Ventures", "ask"); // no lead yet
check({ field: "enterprise", led: true }, "Alumni Ventures", "fit");
check({ field: "enterprise", place: "ca", ai: false }, "Mistral Venture Partners", "no");
check({ field: "enterprise", ai: false }, "Jump Capital", "ask");
check({ field: "enterprise", ai: false }, "InvestInData", "ask");
check({ field: "fintech", place: "ca", ai: false }, "Manresa Ventures", "ask");
check({ field: "enterprise", place: "ca", ai: false }, "Rhino", "fit");
check({ place: "us" }, "IQ Capital", "fit");
check({ place: "us" }, "SMOK Ventures", "ask"); // founders from there can live anywhere
check({ field: "fintech", ai: false }, "Hi Ventures", "ask");
for (const name of ["Valley Capital Partners", "Heavybit"]) assert(!canLead({ ...base, stage: "a", round: 10 }, fund(name)), name);
assert.equal(range({ ...fund("Swisscom Ventures"), min: 1, max: 2 }), "$1M to $2M");
assert.deepEqual(fund("Swisscom Ventures").checks.seed, [1, 2]);
check({ place: "us" }, "Serena", "fit");
check({ place: "ca" }, "Serena", "ask");
check({ place: "ca" }, "Golden Ventures", "fit");
check({ place: "eu", stage: "pre" }, "Credo Ventures", "ask"); // only part of Europe
check({ round: 0 }, "Mango Capital", "ask");
check({ field: "robotics" }, "Autotech Ventures", "ask");
check({ field: "health" }, "Foreground Capital", "ask");
assert(canLead(base, fund("Schematic Ventures")));
assert(!canLead(base, fund("Mango Capital")));
assert(canLead({ ...base, round: 1 }, fund("Precursor Ventures")));
// A fund known for something else says it also backs the founder's field, and ranks below one known for it
const health = { ...base, stage: "seed", field: "health", round: 4 };
assert.equal(alsoBacks(health, fund("Core Innovation Capital")), "Also backs health software");
assert.equal(alsoBacks(health, fund("Oak HC/FT")), "");
const healthOrder = rank(health, FUNDS).map((x) => x.fund.name);
assert(healthOrder.indexOf("Oak HC/FT") < healthOrder.indexOf("Core Innovation Capital"));
assert(!canLead({ ...base, round: 1.2 }, fund("Precursor Ventures")));
assert.equal(range(fund("Precursor Ventures")), "up to $500K");

// Data
assert.equal(new Set(FUNDS.map((f) => f.name)).size, FUNDS.length, "duplicate fund");
for (const f of FUNDS) {
  assert(!/no deck|don’t need a deck|before (you have|there’s) a deck/i.test(f.how) || f.deck === "skip", `${f.name} says no deck`);
  assert(!f.deck || ["send", "skip"].includes(f.deck), `${f.name}: deck`);
  assert.equal(Boolean(f.intro), /no pitch address\. Ask/.test(f.how), `${f.name}: intro`);
  for (const key of ["name", "does", "say", "src", "how", "to"]) assert(f[key], `${f.name} is missing ${key}`);
  assert(f.min <= f.max, f.name);
  if (f.backed) assert(f.backed.startsWith("https:") && !f.fits && !f.any, `${f.name}: backed is for funds that name no fields`);
  assert(/^(https:|mailto:)/.test(f.to) && f.src.startsWith("https:"), `${f.name} has a bad link`);
  for (const x of [...(f.fits || []), ...(f.wont || [])]) assert(FIELDS[x], `${f.name}: ${x}`);
  for (const x of f.fits || []) assert(!f.wont?.includes(x), `${f.name} both backs and rules out ${x}`);
}

// When each fund was last seen investing, and its newest fund
const today = new Date().toISOString().slice(0, 10);
assert.deepEqual(Object.keys(SEEN).sort(), FUNDS.map((f) => f.name).sort());
assert(Object.keys(EVIDENCE).every((name) => FUNDS.some((f) => f.name === name)), "evidence for a fund that isn't listed");
assert(Date.parse(SEEN_ON));
for (const [name, { kind, what, date, src }] of Object.entries(SEEN)) {
  assert(["deal", "sign", "open", "none"].includes(kind) && src.startsWith("https:"), name);
  assert(["open", "none"].includes(kind) ? !date : /^\d{4}(-\d\d){0,2}$/.test(date) && date <= today, `${name}: ${date}`);
  assert(kind === "open" || what.length > 5 && what.length < 90, `${name}: ${what}`);
  assert(kind === "none" ? what.endsWith(".") : !/[.;]$/.test(what), `${name}: ${what}`);
}
for (const f of FUNDS) {
  assert.equal(Boolean(f.filed), Boolean(f.newest), f.name);
  if (f.raised) assert(f.raised.name && f.raised.date <= today && f.raised.src.startsWith("https:"), f.name);
  if (f.was) assert(!FUNDS.some((g) => g.name === f.was), `${f.was} is listed twice`);
}
assert.equal(newestFund({ filed: "2022-01-07", newest: "IV", raised: { name: "V", date: "2025-02-04" } }).name, "V");
assert.equal(newestFund({ filed: "2026-08-01", newest: "VI", raised: { name: "V", date: "2025-02-04" } }).name, "VI");
assert.equal(newestFund({}), null);

// Every founder gets a sorted list, and never a "no" above a "yes"
const rounds = { pre: [0.5, 1, 2], seed: [2, 3, 5], a: [10, 15] };
const order = { fit: 0, ask: 1, far: 2, no: 3 };
let thinnest = { count: Infinity };
for (const stage in STAGES)
  for (const field in FIELDS)
    for (const place in PLACES)
      for (const round of rounds[stage]) {
        const list = rank({ stage, field, round, place, ai: false }, FUNDS);
        list.forEach((x, i) => i && assert(order[x.verdict] >= order[list[i - 1].verdict]));
        const count = list.filter((x) => x.verdict !== "no").length;
        if (place === "us" && count < thinnest.count) thinnest = { count, stage, field, round };
      }
// The short list never hides a fund that could lead
for (const field of OFFERED)
  for (const stage in STAGES)
    for (const round of rounds[stage]) {
      const fits = rank({ stage, field, round, place: "us", ai: true }, FUNDS).filter((x) => x.verdict === "fit");
      const top = shortlist(fits);
      const leads = (list) => list.filter((x) => x.lead).length;
      assert.equal(new Set(top).size, Math.min(5, fits.length));
      assert(leads(top) >= Math.min(2, leads(fits)), `${field} ${stage} ${round}`);
    }

// A fund with no recent new investment is never one of the first five when five others fit
for (const field of OFFERED)
  for (const stage in STAGES)
    for (const place in PLACES)
      for (const round of rounds[stage]) {
        const fits = rank({ stage, field, round, place, ai: true }, FUNDS, notSeen).filter((x) => x.verdict === "fit");
        const busy = fits.filter((x) => !notSeen(x.fund)).length;
        assert.equal(shortlist(fits).filter((x) => notSeen(x.fund)).length, Math.max(0, Math.min(5, fits.length) - busy), `${field} ${stage} ${place} ${round}`);
      }

// Between two funds that match equally, the one focused on the founder's region comes first
for (const place of ["ca", "eu", "latam"]) {
  const one = { ...fund("Mango Capital"), mainly: undefined };
  const pair = [{ ...one, name: "A", geo: "world" }, { ...one, name: "B", geo: place }];
  assert.equal(rank({ ...base, stage: "seed", place }, pair)[0].fund.name, "B", place);
  assert(!isLocal({ place: "us" }, pair[1]) && !isLocal({ place }, pair[0]));
}

// With a lead in place, nobody is pitched as one, and a check too big for what's left becomes a question
for (const field of OFFERED) {
  const c = { stage: "seed", field, round: 3, place: "us", ai: true, led: true };
  const list = rank(c, FUNDS);
  assert(list.every((x) => !x.lead));
  assert(list.filter((x) => x.verdict === "fit").every((x) => x.fund.min <= 1.5), field);
  assert(list.filter((x) => x.verdict === "fit").length >= 5, field);
}

// A "maybe" always reads as a sentence with nothing missing
for (const place in PLACES)
  for (const stage in STAGES)
    for (const x of rank({ stage, field: "consumer", round: 3, place, ai: true }, FUNDS))
      for (const rule of x.rules) assert(rule.why && !/undefined|null|\.$/.test(rule.why), `${x.fund.name}: ${rule.why}`);

// A fund for founders from one region sits below the other maybes for someone living elsewhere
for (const f of FUNDS.filter((f) => f.home)) assert(f.from && PLACES[f.home], `${f.name}: home needs from`);
{
  const asks = rank({ stage: "seed", field: "enterprise", round: 2, place: "us", ai: true }, FUNDS).filter((x) => x.verdict === "ask");
  const first = asks.findIndex((x) => x.fund.home);
  assert(first > 0 && asks.slice(first).every((x) => x.fund.home));
}

// A fund that mostly invests elsewhere says so, and never outranks itself at home
for (const f of FUNDS.filter((f) => f.mainly)) {
  assert(PLACES[f.mainly] && f.geo, `${f.name}: mainly needs geo`);
  const away = f.mainly === "us" ? "eu" : "us";
  const [, , , place] = match({ stage: "seed", field: f.fits[0], round: 3, place: away, ai: true }, f);
  if (place.result === "fit") assert(Object.values(place).some((v) => /^Most of their investing/.test(v)), f.name);
}

// A list of labels needs its breaks marked with " | ", or the page shows one long run of words
for (const [name, said] of Object.entries(require("./evidence.js").EVIDENCE))
  for (const [label, [quote]] of Object.entries(said)) if (/^(fits|for_)/.test(label))
    assert(!/([A-Z][\w/-]*[a-z][\w/-]* (& )?){5}[A-Z]/.test(quote), `${name}, ${label}: labels run together: ${quote}`);

// Funds whose terms change with the stage, or that name one country outside their area
check({ field: "fintech", round: 1.5 }, "Infinity Ventures", "no");
check({ field: "fintech", round: 4 }, "Infinity Ventures", "fit");
for (const [name, round] of [["Champion Hill Ventures", 1], ["Necessary Ventures", 2]]) {
  assert(canLead({ ...base, stage: "pre", round }, fund(name)), `${name} leads pre-seed`);
  assert(!canLead({ ...base, stage: "seed", round }, fund(name)), `${name} only joins at seed`);
}
assert.equal(rank({ ...base, stage: "a", round: 10, field: "enterprise" }, [fund("Vertical Venture Partners")])[0].fund.min, 3);
for (const name of ["Valley Capital Partners", "R-Squared Ventures"]) check({ place: "other", round: name[0] === "V" ? 6 : 3 }, name, "ask");
check({ place: "eu" }, "R-Squared Ventures", "no");
check({ stage: "pre", round: 2, place: "eu", field: "hardware", ai: false }, "Baukunst", "fit");

// Dates in a list a spreadsheet saved again
const days = (texts) => readDates(texts, Date.parse("2026-12-28T12:00")).map((d) => d.slice(0, 10));
assert.deepEqual(days(["2026-03-04", "", undefined]), ["2026-03-04", "", ""]);
assert.deepEqual(days(["03/04/2026", "25/04/2026"]), ["2026-04-03", "2026-04-25"]); // day first
assert.deepEqual(days(["03/04/2026", "4/25/26"]), ["2026-03-04", "2026-04-25"]); // month first
assert.deepEqual(days(["12/01/2027", "03/04/2026"]), ["", ""]); // neither order has happened yet
assert.deepEqual(days(["01/12/2026", "03/04/2026"]), ["", ""]); // could be either, so it doesn't guess
assert.deepEqual(days(["25/04/2026", "4/25/2026"]), ["", ""]); // the list disagrees with itself
assert.deepEqual(days(["04.03.2026"]), ["2026-03-04"]);

// Replies: checked against published exact intervals (3 of 10, 0 of 10) and plain arithmetic
const near = (got, want) => got.forEach((x, i) => assert(Math.abs(x - want[i]) < 0.0005, `${got} is not ${want}`));
near(replyRange(3, 10), [0.0667, 0.6525]);
near(replyRange(0, 10), [0, 0.3085]);
near(replyRange(10, 10), [0.6915, 1]);
assert.equal(readReplies(0, 4), "");
assert.match(readReplies(0, 10), /35% of the time.*too early/);
assert.match(readReplies(0, 28), /too early/);
assert.match(readReplies(0, 29), /probably under 12%.*can’t tell you which/);
assert.match(readReplies(12, 12, 12), /every answer was a no.*silence isn’t the problem/);
assert.match(readReplies(5, 12, 3), /5 of 12 answered, and 3 said no\./);
assert.match(readReplies(1, 40), /under 1% to 13%/);
near(replyRange(145, 146), [0.9624, 0.9998]);
// Quick replies wait their week like the silent emails do
const sent = (daysAgo, status, more) => ({ on: new Date(Date.now() - daysAgo * 864e5).toISOString(), status, ...more });
assert.equal(settled([...Array(6).fill(sent(0, "replied")), ...Array(14).fill(sent(0, "sent"))]).length, 0);
assert.equal(settled([sent(8, "sent"), sent(8, "passed"), sent(8, "replied", { intro: true }), sent(3, "replied")]).length, 2);
assert.match(readReplies(10, 100), /probably 5% to 18%/);
assert.match(readReplies(2, 12), /2 of 12 answered.*2% to 48%/);
for (let n = 5; n <= 146; n++) for (let k = 0; k <= n; k++) {
  const [low, high] = replyRange(k, n);
  assert(low <= k / n && k / n <= high && !/NaN/.test(readReplies(k, n)), `${k} of ${n}`);
}

console.log("\nCoverage for a $3M US seed round. * = offered on the page");
for (const field in FIELDS) {
  const fits = rank({ stage: "seed", field, round: 3, place: "us", ai: field === "aiinfra" }, FUNDS).filter((x) => x.verdict === "fit");
  const named = fits.filter((x) => x.fund.fits?.includes(field)).length;
  console.log(`${OFFERED.includes(field) ? "*" : " "} ${FIELDS[field].padEnd(28)} ${String(fits.length).padStart(2)} fit, ${named} name it, ${fits.filter((x) => x.lead).length} could lead`);
}
console.log(`\nAll tests pass. ${FUNDS.length} funds. Fewest options for a US founder: ${thinnest.count} (${thinnest.stage}, ${thinnest.field}, $${thinnest.round}M).`);
