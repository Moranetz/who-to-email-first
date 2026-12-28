/** The page. Rules live in match.js and funds in funds.js. Nothing here leaves the browser. */
(() => {
  "use strict";

  const STORE = "founder-list-v3";
  const TOP = 5;
  const $ = (selector) => document.querySelector(selector);
  const escape = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const longDate = new Date(`${CHECKED}T12:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

  // ---------- State: saved in this browser, and the round itself in the link ----------

  const DEFAULTS = { stage: "seed", field: "aiinfra", round: 3, place: "us", ai: true, led: false, name: "", building: "", who: "", proof: "", why: "", news: "", committed: "" };
  const STATUS = { sent: "Sent", replied: "Replied", passed: "Passed" };
  const PATIENCE = 7; // days to wait before suggesting a follow-up
  const state = { round: { ...DEFAULTS }, sent: {}, reason: {}, open: null, groups: {} }; // reason: why this fund, in the founder's words

  function accept(input) {
    const r = state.round;
    if (Object.hasOwn(STAGES, input.stage)) r.stage = input.stage;
    if (OFFERED.includes(input.field)) r.field = input.field;
    if (Object.hasOwn(PLACES, input.place)) r.place = input.place;
    if (input.round != null && +input.round > 0 && +input.round < 1000) r.round = +input.round;
    if (input.ai != null) r.ai = input.ai === true || input.ai === "1";
    if (input.led != null) r.led = input.led === true;
    for (const key of ["name", "building", "who", "proof", "why", "news", "committed"]) if (typeof input[key] === "string") r[key] = input[key];
  }
  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE)) || {};
      $("#hint").hidden = Boolean(saved.round); // it stays for the whole first visit, so nothing jumps
      accept(saved.round || {});
      for (const f of FUNDS) {
        const mail = saved.sent?.[f.name];
        if (Object.hasOwn(STATUS, mail?.status) && Date.parse(mail.on)) {
          state.sent[f.name] = { status: mail.status, on: mail.on };
          if (Date.parse(mail.again)) state.sent[f.name].again = mail.again;
          if (+mail.round > 0 && Object.hasOwn(STAGES, mail.stage)) Object.assign(state.sent[f.name], { round: +mail.round, stage: mail.stage });
        }
        if (typeof saved.reason?.[f.name] === "string") state.reason[f.name] = saved.reason[f.name];
      }
    } catch { $("#hint").hidden = false; /* storage is blocked, so every visit is a first visit */ }
    const link = Object.fromEntries(new URLSearchParams(location.hash.slice(1)));
    accept({ stage: link.stage, field: link.field, place: link.place, round: link.round, ai: link.ai });
  }
  function shareHash() {
    const { stage, field, round, place, ai } = state.round;
    return `#${new URLSearchParams({ round, stage, field, ai: ai ? 1 : 0, place })}`;
  }
  /** False when the browser won't store anything, as in some private windows. */
  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify({ round: state.round, sent: state.sent, reason: state.reason }));
      return true;
    } catch {
      return false;
    }
  }

  // ---------- One logarithmic dollar scale for the axis, every bar and the round line ----------

  const LOW = 0.05, HIGH = 25;
  const TICKS = [0.1, 0.25, 0.5, 1, 2, 5, 10, 20];
  const MINOR = new Set([0.25, 0.5, 2, 10]);
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const place = (m) => clamp((Math.log(m / LOW) / Math.log(HIGH / LOW)) * 100, 0, 100);
  const amount = (percent) => {
    const m = LOW * (HIGH / LOW) ** (percent / 100);
    const step = m < 1 ? 0.05 : m < 5 ? 0.25 : m < 10 ? 0.5 : 1;
    return +(Math.round(m / step) * step).toFixed(2);
  };

  // ---------- The email ----------

  // What to show for yourself depends on how far along you are.
  const PROOF = { pre: "why you’re the one to build it", seed: "your best proof so far", a: "your revenue and how fast it’s growing" };

  /** What was typed, ready for the middle of a sentence: no full stop, and no capital on a word that never needs one. Names keep theirs. */
  const inside = (text) => text.trim().replace(/\.+$/, "").replace(/^(You|Your|We|Our|They|Their|It|Its|The|This|That|These|There|A|An|New|Most|Many|More)\b(?! [A-Z])/, (word) => word.toLowerCase());

  /** "A tool for shops" already says who it's for, so the next blank can stay empty. */
  const saysWho = (text) => / for \S/i.test(text);

  // Funds that say what they want in a first email ask for these: what it is, who it's for, why now.
  function email(fund) {
    const r = state.round;
    const or = (value, blank) => inside(value) || `[${blank}]`;
    const building = or(r.building, "your product");
    const lead = r.led ? " and have a lead" : canLead(answers(), fund) ? " and looking for a lead" : "";
    return {
      subject: saysWho(building) ? capital(building) : `${capital(building)} for ${or(r.who, "who it's for")}`, // never "a tool for X for Y"
      body: [
        `Hi ${fund.name.replace(/^The /, "the ")} team,`,
        `We're building ${building}${saysWho(building) && !r.who.trim() ? "" : ` for ${or(r.who, "who it's for")}`}. ${capital(r.proof.trim().replace(/\.+$/, "") || `[${PROOF[r.stage]}]`)}.`,
        `It can work now because ${or(r.why, "what changed")}.`,
        `We're writing to you because ${or(state.reason[fund.name] || "", "why this fund")}.`,
        `We're raising ${r.round > 0 ? money(r.round) : "[your round]"} at ${lower(STAGES[r.stage])}${lead}${r.committed.trim() ? `, with ${r.committed.trim().replace(/\.+$/, "")} committed` : ""}. Can I send you the deck?`,
        r.name.trim() || "[your name]",
      ].join("\n\n"),
    };
  }
  const isMail = (fund) => fund.to.startsWith("mailto:");
  function target(fund) {
    if (!isMail(fund)) return fund.to;
    const first = email(fund);
    const { subject, body } = isQuiet(state.sent[fund.name]) ? { subject: `Re: ${first.subject}`, body: followUp(fund) } : first;
    return `${fund.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  /** A gap in a letter that the founder types straight into. */
  const blank = (key, hint, value = state.round[key]) =>
    `<span class="blank" contenteditable="true" role="textbox" spellcheck="true" autocapitalize="${{ name: "words", proof: "sentences" }[key] ?? "none"}" data-text="${key}" data-hint="${hint}" aria-label="${hint}">${escape(value)}</span>`;

  function letter(fund) {
    const [hello, , , , ask] = email(fund).body.split("\n\n");
    const raising = ask.split(/, with .* committed\. Can|\. Can/)[0];
    return `<p class="subject">Subject: <span id="subject">${escape(subjectLine(fund))}</span></p>
      <p>${escape(hello)}</p>
      <p>We're building ${blank("building", "your product")}<span id="who"${saysWho(state.round.building) ? ' class="optional"' : ""}> for ${blank("who", "who it’s for")}</span>. ${blank("proof", capital(PROOF[state.round.stage]))}.</p>
      <p>It can work now because ${blank("why", "what changed")}.</p>
      <p>We're writing to you because ${blank("reason", "why this fund", state.reason[fund.name])}.</p>
      <p>${escape(raising)}<span class="optional">, with ${blank("committed", "any amount")} committed</span>. Can I send you the deck?</p>
      <p>${blank("name", "Your name")}</p>`;
  }
  const shortDate = (iso) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const waited = (mail) => Math.floor((Date.now() - Date.parse(mail.on)) / 864e5);
  const isQuiet = (mail) => mail?.status === "sent" && !mail.again && waited(mail) >= PATIENCE; // one follow-up is enough

  /** "Still" only if the round is the one they were told about. */
  function raisingNow(fund) {
    const { round, stage } = state.round;
    const told = state.sent[fund.name];
    const same = !told.round || (told.round === round && told.stage === stage);
    return `We're ${same ? "still" : "now"} raising${round > 0 ? ` ${money(round)} at ${lower(STAGES[stage])}` : ""}.`;
  }

  function followUp(fund) {
    const r = state.round;
    const or = (value, blank) => inside(value) || `[${blank}]`;
    return `Hi ${fund.name.replace(/^The /, "the ")} team,\n\nI wrote on ${shortDate(state.sent[fund.name].on)} about ${or(r.building, "your product")}. ${raisingNow(fund)} Since then, ${or(r.news, "one thing that has moved")}.\n\nIs this one for you? A no is useful too.\n\n${r.name.trim() || "[your name]"}`;
  }

  function followUpLetter(fund) {
    const [hello, , ask] = followUp(fund).split("\n\n");
    const r = state.round;
    return `<p>${escape(hello)}</p>
      <p>I wrote on ${shortDate(state.sent[fund.name].on)} about ${blank("building", "your product")}. ${raisingNow(fund)} Since then, ${blank("news", "one thing that has moved")}.</p>
      <p>${escape(ask)}</p>
      <p>${blank("name", "Your name")}</p>`;
  }

  const subjectLine = (fund) => capital(email(fund).subject.replace(/[[\]]/g, ""));

  // ---------- Drawing ----------

  /** What they say they back, what they say about leading, and the newest fund they told the SEC they were raising. */
  function more(fund) {
    const words = canLead(answers(), fund) && EVIDENCE[fund.name]?.lead?.[0];
    const said = EVIDENCE[fund.name] ?? {};
    const own = fund.fits?.includes(state.round.field) && said[`for_${state.round.field}`]; // their words on this founder's field, when the main quote is about others
    const backs = (own || said.fits || said.any || said.seek)?.[0];
    const month = fund.filed && new Date(`${fund.filed}T12:00`).toLocaleDateString("en-US", { month: "long", year: "numeric" });
    const search = `https://www.sec.gov/edgar/search/#/q=${encodeURIComponent(`"${fund.newest}"`)}&forms=D`;
    return (
      (backs && !fund.say.includes(backs) ? `<p class="fact">${said.fits || said.any ? "What they back" : "What they look for"}: “${escape(backs.replaceAll(" | ", ", "))}”</p>` : "") +
      (fund.mainly && fund.mainly !== state.round.place && said.geo ? `<p class="fact">Where they invest: “${escape(said.geo[0])}”</p>` : "") +
      (words && !fund.say.includes(words) ? `<p class="fact">On leading: “${escape(words)}”</p>` : "") +
      (month ? `<p class="fact">Newest fund we found: ${escape(fund.newest)}, <a href="${escape(search)}" target="_blank" rel="noopener">filed with the SEC</a> in ${month}.</p>` : "")
    );
  }

  /** What happened after the email went out. */
  function progress(mail) {
    const choice = (status, label) => `<button type="button" data-status="${status}" aria-pressed="${mail.status === status}">${label}</button>`;
    return `<div class="progress">
      <p>You emailed them on ${shortDate(mail.on)}${mail.again ? ` and followed up on ${shortDate(mail.again)}` : ""}.</p>
      <div class="actions">${choice("replied", "They replied")}${choice("passed", "They passed")}<button type="button" data-status="">Not sent</button></div>
    </div>`;
  }

  function panel({ fund }) {
    const mail = state.sent[fund.name];
    const quiet = isQuiet(mail);
    const write = `<a id="target" href="${escape(target(fund))}" target="_blank" rel="noopener">${isMail(fund) ? "Open in email" : "Open their page"}</a>`;
    const copyButton = `<button type="button" data-copy>Copy</button>`;
    return `<div class="panel">
      <div>
        <blockquote>“${escape(fund.say)}”</blockquote>
        <p class="cite"><a href="${escape(fund.src)}" target="_blank" rel="noopener">From their site</a></p>
        <p>${escape(fund.how)}</p>
        ${fund.backed ? `<p class="fact"><a href="${escape(fund.backed)}" target="_blank" rel="noopener">See who they’ve backed</a></p>` : ""}
        ${more(fund)}
      </div>
      <div class="letter">
        ${mail && !quiet ? "" : `${isMail(fund) ? `<p class="to">To: ${escape(fund.to.slice(7))}</p>` : ""}
        ${quiet ? followUpLetter(fund) : letter(fund)}
        <div class="actions">${quiet ? `<button type="button" data-follow>Copy follow-up</button>` + write : isMail(fund) ? write + copyButton : copyButton + write}
          ${mail ? `<button type="button" data-again>Mark as followed up</button>` : `<button type="button" data-status="sent">Mark as sent</button>`}
        </div>`}
        ${mail ? progress(mail) : ""}
      </div>
    </div>`;
  }

  function row(item) {
    const { fund, rules, lead } = item;
    const mail = state.sent[fund.name];
    const open = state.open === fund.name;
    const left = place(fund.min || LOW);
    const width = place(fund.max) - left;
    const role = isQuiet(mail) ? `No reply in ${waited(mail)} days` : mail ? (mail.status !== "sent" ? STATUS[mail.status] : mail.again ? `Followed up ${shortDate(mail.again)}` : `Sent ${shortDate(mail.on)}`) : lead ? "Could lead" : "";
    const questions = rules.filter((x) => (x.result === "ask" || x.result === "far") && !(x.unsaid && item.verdict === "ask")).map((x) => x.why);
    const edge = `${fund.min ? "" : " from-zero"}${fund.max > HIGH ? " beyond" : ""}`;
    return `<div class="fund${lead ? " lead" : ""}${mail ? ` mail ${mail.status}` : ""}">
      <button type="button" class="cols" data-open="${escape(fund.name)}" aria-expanded="${open}">
        <span><span class="name">${escape(fund.name)}</span><span class="does">${escape(fund.does)}${alsoBacks(state.round, fund) ? `. ${alsoBacks(state.round, fund)}` : ""}</span></span>
        <span class="terms">${capital(range(fund))}${role ? `<small>${role}</small>` : ""}</span>
        <span class="lane" aria-hidden="true"><span class="bar${edge}" style="left:${left}%;width:${width}%"></span>${state.round.round > 0 ? `<span class="round" style="left:${place(state.round.round)}%"></span>` : ""}</span>
      </button>
      ${questions.length && !mail ? `<p class="note">${escape(questions.join(". "))}.</p>` : ""}
      ${open ? panel(item) : ""}
    </div>`;
  }

  function group(key, title, items, draw, note = "") {
    if (!items.length) return "";
    const open = (state.groups[key] ?? (key === "mine" || ["maybe", "abroad"].includes(key) && $("#results").dataset.empty === "true")) || (key !== "skip" && items.some((x) => x.fund.name === state.open));
    return `<details data-group="${key}"${open ? " open" : ""}><summary>${title}</summary>${note && `<p class="note">${note}</p>`}${items.map(draw).join("")}</details>`;
  }
  const skipped = ({ fund, rules }) =>
    `<div class="skip"><span class="name">${escape(fund.name)}</span><span>${escape(rules.filter((x) => x.result === "no").map((x) => x.why).join(". "))}.</span></div>`;

  /** Their site is silent on founders outside the US. The group title says so once, for all of them. */
  const unsaid = (x) => x.rules.some((rule) => rule.unsaid);

  function sorted() {
    const list = rank(answers(), FUNDS);
    const by = (v) => list.filter((x) => x.verdict === v && !state.sent[x.fund.name]);
    const order = (x) => (isQuiet(state.sent[x.fund.name]) ? 0 : { replied: 1, sent: 2, passed: 3 }[state.sent[x.fund.name].status]);
    const mine = list.filter((x) => state.sent[x.fund.name])
      .sort((x, y) => order(x) - order(y) || Date.parse(state.sent[x.fund.name].on) - Date.parse(state.sent[y.fund.name].on)); // longest wait first
    return { list, mine, fits: by("fit"), maybe: by("ask").filter((x) => !unsaid(x)), abroad: by("ask").filter(unsaid), far: by("far"), skip: by("no") };
  }

  function nothingFits(emailedAll, others) {
    if (emailedAll) return others ? "You’ve emailed every clear fit. Some others are worth checking." : "You’ve emailed every fund that fits.";
    if (!others) return "None of these funds fit this round. Try dragging the line.";
    const { stage, place } = answers();
    const where = { us: "the United States", other: "your region" }[place] ?? PLACES[place];
    return `This list is thin for ${lower(STAGES[stage])} rounds like yours in ${where}, so look beyond it too.`;
  }

  function drawResults() {
    const { fits, maybe, abroad, far, skip, mine } = sorted();
    const shown = [...mine, ...fits, ...maybe, ...abroad, ...far];
    if (state.open && !shown.some((x) => x.fund.name === state.open)) state.open = null;
    const tally = Object.keys(STATUS).map((s) => [mine.filter((x) => state.sent[x.fund.name].status === s).length, s]);
    const due = mine.filter((x) => isQuiet(state.sent[x.fund.name])).length;
    const summary = [[due, "to follow up"], ...tally.map(([n, s]) => (s === "sent" ? [n - due, "waiting"] : [n, s]))].filter(([n]) => n).map(([n, s]) => `${n} ${s}`).join(", ");
    // An email counts once it's answered or has had a week to be. A pass is an answer too.
    const settled = mine.map((x) => state.sent[x.fund.name]).filter((mail) => mail.status !== "sent" || waited(mail) >= PATIENCE);
    const learned = readReplies(settled.filter((mail) => mail.status !== "sent").length, settled.length);
    const first = shortlist(fits, TOP);
    const rest = fits.filter((x) => !first.includes(x));
    $("#results").dataset.empty = !first.length;
    $("#results").innerHTML =
      (first.length
        ? first.map(row).join("")
        : `<p class="empty">${nothingFits(mine.some((x) => x.verdict === "fit"), maybe.length + abroad.length + far.length > 0)}</p>`) +
      group("mine", `Your emails: ${summary}`, mine, row, learned) +
      group("more", `${rest.length} more that fit${rest.length === 1 ? "s" : ""}`, rest, row) +
      group("maybe", `${maybe.length} maybe${maybe.length === 1 ? "" : "s"}, with something to check`, maybe, row) +
      group("abroad", `${abroad.length} that ${abroad.length === 1 ? "doesn’t" : "don’t"} say if ${abroad.length === 1 ? "it invests" : "they invest"} outside the US`, abroad, row) +
      group("far", `${far.length} long shot${far.length === 1 ? " that names" : "s that name"} other fields`, far, row) +
      group("skip", `${skip.length} to skip, and why`, skip, skipped);
    const leads = first.filter((x) => x.lead).length;
    const asked = mine.filter((x) => x.lead && x.verdict === "fit" && state.sent[x.fund.name].status !== "passed").length;
    const leadNote = !first.length || state.round.led ? "" : leads ? `${leads} could lead your round` : asked ? `${asked} you’ve emailed could lead` : "None of these say they’d lead a round this size";
    $("#next").textContent = !first.length ? "No clear fit here" : mine.length ? "Email these next" : "Start with these";
    $("#lead").textContent = leadNote;
    $("#due").hidden = !due;
    $("#due").textContent = `Follow up with ${due === 1 ? mine[0].fund.name : `${due} funds`} first`; // the overdue ones lead the list
    drawRoundLine();
  }

  /** Keeps the tag inside the scale, and hides any scale label the round line would cross. */
  function keepClear(flag) {
    const lane = $("#lane").getBoundingClientRect();
    const line = lane.left + (parseFloat(flag.style.left) / 100) * lane.width;
    const half = flag.firstChild.offsetWidth / 2;
    const shift = Math.min(0, lane.right - line - half) + Math.max(0, lane.left - line + half);
    flag.firstChild.style.transform = `translateX(${shift}px)`;
    for (const tick of document.querySelectorAll(".tick")) {
      const box = tick.getBoundingClientRect();
      tick.classList.toggle("crossed", !flag.hidden && line > box.left - 4 && line < box.right + 4);
    }
  }

  function drawRoundLine() {
    const { round } = state.round;
    const flag = $("#flag");
    flag.hidden = !(round > 0);
    flag.innerHTML = `<span>${money(round || 0)} round</span>`;
    flag.style.left = `${place(round || LOW)}%`;
    keepClear(flag);
    $("#drag").setAttribute("aria-valuetext", money(round || 0));
  }

  /** Shows each menu's choice in the sentence, and makes the round box as wide as its number. */
  const ruler = document.createElement("canvas").getContext("2d");
  function fitBlanks() {
    for (const el of document.querySelectorAll(".pick select")) el.previousElementSibling.textContent = el.selectedOptions[0].text;
    const el = $("#ask").elements.round;
    const css = getComputedStyle(el);
    ruler.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
    const text = el.value || "0";
    const spacing = (parseFloat(css.letterSpacing) || 0) * text.length;
    el.style.width = `${Math.ceil(ruler.measureText(text).width + spacing) + 2}px`;
  }

  // Choosing AI infrastructure already answers the AI question, so don't ask it twice.
  const isAI = () => state.round.field === "aiinfra" || state.round.ai;
  const answers = () => ({ ...state.round, ai: isAI() });
  const drawAI = () => ($("#ai").hidden = state.round.field === "aiinfra");

  function drawForm() {
    const form = $("#ask").elements;
    const options = (map, label = lower) => Object.entries(map).map(([k, v]) => `<option value="${k}">${escape(label(v))}</option>`).join("");
    form.stage.innerHTML = options(STAGES);
    form.field.innerHTML = options(Object.fromEntries(OFFERED.map((k) => [k, FIELDS[k]])));
    form.place.innerHTML = options(PLACES, (v) => (v === "United States" ? "the United States" : lower(v)));
    for (const key of ["stage", "field", "place", "round"]) form[key].value = state.round[key];
    form.ai.checked = state.round.ai;
    form.led.checked = state.round.led;
    $("#drag").value = place(state.round.round);
    drawAI();
    fitBlanks();
  }

  // ---------- Events ----------

  function changed() {
    save();
    try { history.replaceState(null, "", shareHash()); } catch { /* some browsers block this on local files */ }
    fitBlanks();
    drawResults();
  }
  function setRound(value, from) {
    if (value === state.round.round) return;
    state.round.round = value;
    if (from !== "text") $("#ask").elements.round.value = value;
    if (from !== "drag") $("#drag").value = place(value || LOW);
    changed();
  }

  $("#ask").addEventListener("submit", (e) => e.preventDefault());
  $("#ask").addEventListener("input", ({ target: el }) => {
    if (el.name === "round") {
      const value = parseFloat(el.value.replace(/[^\d.]/g, ""));
      fitBlanks();
      return setRound(value > 0 && value < 1000 ? value : 0, "text");
    }
    state.round[el.name] = el.type === "checkbox" ? el.checked : el.value;
    drawAI();
    changed();
  });

  // Dragging is handled here so the line stays under the pointer. The range input keeps the keyboard working.
  const drag = $("#drag");
  let dragging = false;
  const follow = (e) => {
    const box = drag.getBoundingClientRect();
    const percent = clamp(((e.clientX - box.left) / box.width) * 100, 0, 100);
    drag.value = percent;
    setRound(amount(percent), "drag");
  };
  drag.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    e.preventDefault();
    drag.focus({ preventScroll: true });
    dragging = true;
    follow(e);
  });
  addEventListener("pointermove", (e) => dragging && follow(e));
  for (const type of ["pointerup", "pointercancel"]) addEventListener(type, () => (dragging = false));
  drag.addEventListener("keydown", (e) => {
    const direction = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!direction) return;
    e.preventDefault();
    let percent = place(state.round.round || LOW);
    do percent += direction * 0.25;
    while (amount(percent) === state.round.round && percent > 0 && percent < 100);
    setRound(amount(clamp(percent, 0, 100)), "keys");
  });

  const results = $("#results");
  $("#due").addEventListener("click", () => {
    state.open = sorted().mine[0].fund.name;
    state.groups.mine = true;
    drawResults();
    const first = results.querySelector("[data-group=mine] [data-open]");
    first.scrollIntoView({ block: "start" });
    first.focus({ preventScroll: true });
  });
  results.addEventListener("click", (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    const fund = FUNDS.find((f) => f.name === state.open);
    if (button.dataset.open) {
      const name = button.dataset.open;
      state.open = state.open === name ? null : name;
      const before = button.getBoundingClientRect().top;
      drawResults();
      const now = [...results.querySelectorAll("[data-open]")].find((b) => b.dataset.open === name);
      scrollBy(0, now.getBoundingClientRect().top - before); // keep the row where it was clicked
      now.focus({ preventScroll: true });
    } else if ("copy" in button.dataset) {
      const { subject, body } = email(fund);
      copy(`Subject: ${subject}\n\n${body}`, /\[/.test(subject + body) ? "Copied. Fill in the [brackets] before you send it." : "Email copied");
    } else if ("follow" in button.dataset) {
      copy(followUp(fund), /\[/.test(followUp(fund)) ? "Copied. Fill in the [brackets] before you send it." : "Follow-up copied");
    } else if ("again" in button.dataset) {
      state.sent[fund.name].again = new Date().toISOString();
      state.open = null;
      if (!save()) toast("Your browser won’t save this. Download the list before you close the page.");
      else toast(`Followed up with ${fund.name}`);
      drawResults();
      (results.querySelector("[data-group=mine] [data-open]") || results.querySelector("summary"))?.focus({ preventScroll: true });
    } else if ("status" in button.dataset) {
      const { status } = button.dataset;
      const mail = state.sent[fund.name];
      if (!status) delete state.sent[fund.name];
      else state.sent[fund.name] = { ...(mail || { on: new Date().toISOString(), round: state.round.round, stage: state.round.stage }), status: mail?.status === status ? "sent" : status };
      if (!mail) { state.open = null; state.groups.mine = true; toast(`${fund.name} moved to your emails`); }
      if (!save()) toast("Your browser won’t save this. Download the list before you close the page.");
      drawResults();
      if (mail) {
        (results.querySelector(status ? `[data-status="${status}"]` : `[data-open="${CSS.escape(fund.name)}"]`) || results.querySelector("summary"))?.focus({ preventScroll: true });
      } else {
        // On to the next one: bring the top of the list back into view.
        $("#next").scrollIntoView({ block: "start" });
        results.querySelector("[data-open], summary")?.focus({ preventScroll: true });
      }
    }
  });
  results.addEventListener("input", ({ target: el }) => {
    if (!el.dataset.text) return;
    const text = el.textContent.replace(/\s+/g, " ");
    if (el.dataset.text === "reason") state.reason[state.open] = text;
    else state.round[el.dataset.text] = text;
    if (!el.textContent.trim()) el.textContent = ""; // browsers leave a stray line break behind
    save();
    const fund = FUNDS.find((f) => f.name === state.open);
    $("#who")?.classList.toggle("optional", saysWho(state.round.building));
    if ($("#subject")) $("#subject").textContent = subjectLine(fund); // a follow-up has no subject line
    $("#target").href = target(fund);
  });
  // Safari focuses an empty blank when it's clicked but leaves the cursor outside, so typing does nothing.
  results.addEventListener("click", ({ target: el }) => {
    if (el.classList.contains("blank") && !el.textContent) getSelection().collapse(el, 0);
  });
  // The blanks take one line of plain text: no pasted formatting, and Enter moves on.
  results.addEventListener("paste", (e) => {
    if (!e.target.closest?.(".blank")) return;
    e.preventDefault();
    document.execCommand("insertText", false, e.clipboardData.getData("text/plain").replace(/\s+/g, " "));
  });
  results.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || !e.target.classList.contains("blank")) return;
    e.preventDefault();
    const blanks = [...results.querySelectorAll(".blank")];
    (blanks[blanks.indexOf(e.target) + 1] || results.querySelector(".actions > *")).focus();
  });
  results.addEventListener("toggle", ({ target: el }) => { if (el.dataset?.group) state.groups[el.dataset.group] = el.open; }, true);

  async function copy(text, message) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = Object.assign(document.createElement("textarea"), { value: text });
      document.body.append(area);
      area.select();
      const worked = document.execCommand("copy");
      area.remove();
      if (!worked) message = "Your browser blocked copying. Select the text instead.";
    }
    toast(message);
  }
  let timer;
  function toast(message) {
    $("#toast").textContent = message;
    $("#toast").classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => $("#toast").classList.remove("show"), 2600);
  }

  $("#link").addEventListener("click", () => copy(location.href.split("#")[0] + shareHash(), "Link copied. It holds your round, never your name or company."));
  $("#csv").addEventListener("click", () => {
    const verdicts = { fit: "Fits", ask: "Check first", far: "Long shot", no: "Skip" };
    const cell = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const day = (iso) => (iso ? new Date(iso).toLocaleDateString("en-CA") : ""); // 2026-12-23, which sorts in any spreadsheet
    const rows = sorted().list.map(({ fund, rules, verdict: v, lead }) => [
      fund.name, verdicts[v], v === "no" ? "" : lead ? "Could lead" : "Could join", range(fund), fund.does,
      rules.filter((x) => x.result === v).map((x) => x.why).join(". "), fund.how, fund.to.replace("mailto:", ""), fund.src, fund.filed || "",
      STATUS[state.sent[fund.name]?.status] || "", day(state.sent[fund.name]?.on), day(state.sent[fund.name]?.again), state.reason[fund.name] || "",
    ]);
    const header = ["Fund", "Match", "Role", "First check", "Backs", "Why", "How to reach them", "Contact", "Source", "Newest SEC filing", "Status", "Emailed on", "Followed up on", "Why them"];
    const csv = "\ufeff" + [header, ...rows].map((r) => r.map(cell).join(",")).join("\r\n");
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([csv], { type: "text/csv" })), download: "funds-to-email.csv" });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast("List downloaded");
  });

  /** Reads a CSV, including one a spreadsheet saved again with semicolons or tabs. */
  function table(text) {
    text = text.replace(/^\ufeff/, "");
    const mark = [",", ";", "\t"].find((m) => new RegExp(`^"?Fund"?${m}`).test(text));
    if (!mark) return [];
    const rows = [[""]];
    let quoted = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i], row = rows.at(-1);
      if (quoted && ch === '"' && text[i + 1] === '"') { row[row.length - 1] += '"'; i++; }
      else if (ch === '"') quoted = !quoted;
      else if (!quoted && ch === mark) row.push("");
      else if (!quoted && ch === "\n") rows.push([""]);
      else if (quoted || ch !== "\r") row[row.length - 1] += ch;
    }
    const [header, ...body] = rows;
    return body.map((row) => Object.fromEntries(header.map((name, i) => [name, row[i] ?? ""])));
  }
  /** Adds the emails in a downloaded list to the ones here. It never removes one or takes a reply back. */
  function restore(rows) {
    const dates = readDates(rows.flatMap((row) => [row["Emailed on"], row["Followed up on"]]));
    let changed = 0, unread = 0;
    for (const [i, row] of rows.entries()) {
      const fund = FUNDS.find((f) => f.name === row.Fund);
      const status = Object.keys(STATUS).find((s) => STATUS[s] === row.Status);
      if (!fund) continue;
      if (row["Why them"] && !state.reason[fund.name]) state.reason[fund.name] = row["Why them"];
      const on = dates[2 * i], again = dates[2 * i + 1];
      if (status && !on) unread++;
      if (!status || !on) continue;
      const here = state.sent[fund.name];
      const next = { on, ...here, status: here && here.status !== "sent" ? here.status : status };
      if (again && !next.again) next.again = again;
      if (JSON.stringify(next) !== JSON.stringify(here)) { state.sent[fund.name] = next; changed++; }
    }
    return { changed, unread };
  }
  $("#open").addEventListener("click", () => $("#file").click());
  $("#file").addEventListener("change", async ({ target }) => {
    const [file] = target.files;
    target.value = ""; // so the same file can be opened twice
    if (!file) return;
    const rows = table(await file.text());
    const { changed, unread } = restore(rows);
    const kept = save();
    if (changed) state.groups.mine = true;
    drawResults();
    if (unread) return toast(`${changed ? `${changed} added. ` : ""}${unread} date${unread === 1 ? "" : "s"} could be read two ways, so I left ${unread === 1 ? "it" : "them"} out. Write ${unread === 1 ? "it" : "them"} as ${new Date().getFullYear()}-01-31 and open the list again.`);
    toast(!rows.length ? "That file isn’t a list from this page." : !changed ? "Nothing new in that list." : !kept ? "Added, but your browser won’t save it." : `${changed} email${changed === 1 ? "" : "s"} added from your list`);
  });
  addEventListener("resize", () => { fitBlanks(); drawRoundLine(); });
  addEventListener("hashchange", () => { load(); drawForm(); drawResults(); });

  // ---------- Start ----------

  load();
  const monthsOld = Math.floor((Date.now() - Date.parse(`${CHECKED}T12:00`)) / (30 * 864e5));
  const age = monthsOld < 1 ? "" : `, ${monthsOld}\u00a0month${monthsOld === 1 ? "" : "s"}\u00a0ago. Terms may have changed.`;
  $("#scope").textContent = `${FUNDS.length} early-stage funds, checked ${longDate}${age}`;
  $("#source").textContent = `Each fund’s own website, read on ${longDate}. The quotes are word for word. The one-line summaries and the matching are mine, so check the fund’s site before you write.`;
  $("#ticks").innerHTML = TICKS.map((t) => `<span class="tick${MINOR.has(t) ? " minor" : ""}" style="left:${place(t)}%">${money(t)}</span>`).join("");
  drawForm();
  drawResults();
})();
