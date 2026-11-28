// Page HTML, built from the deal data. Every value is escaped before it
// reaches the page, and every deal card shows the same facts: product,
// store, sale price, usual price, discount, the agent's verdict, the store
// link and the time the price was checked.

import { CHECKED_LABEL, categories, percentOff, signalOf, stores } from "./data.js";

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) =>
  `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const day = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

export function card(d) {
  const p = percentOff(d);
  const s = signalOf(d);
  return `<article class="card signal-${s.key}">
  <div class="card-top"><span class="pct">-${p}%</span><span class="signal ${s.key}">${s.label}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="meta">${escape(d.store)} · ${escape(d.category)}</p>
  <p class="price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="save">save ${usd(d.was - d.price)}</span></p>
  <p class="checked">Checked ${day(d.checked)}</p>
  <p class="cta"><a href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a></p>
</article>`;
}

export function listPage(deals, state) {
  const cats = ["All categories", ...categories];
  const sts = ["All stores", ...stores];
  const chips = cats
    .map((c) => `<button type="button" class="chip${state.category === c ? " on" : ""}" data-cat="${escape(c)}">${escape(c)}</button>`)
    .join("");
  const storeOpts = sts
    .map((s) => `<option${state.store === s ? " selected" : ""}>${escape(s)}</option>`)
    .join("");
  const discOpts = ["Any discount", "25% off or more", "40% off or more", "50% off or more"]
    .map((o) => `<option${state.minOff === o ? " selected" : ""}>${escape(o)}</option>`)
    .join("");
  const sortOpts = ["Biggest discount", "Lowest price", "Biggest saving ($)", "A–Z"]
    .map((o) => `<option${state.sort === o ? " selected" : ""}>${escape(o)}</option>`)
    .join("");
  const top = [...deals].sort((a, b) => percentOff(b) - percentOff(a))[0];
  const totalSave = deals.reduce((sum, d) => sum + (d.was - d.price), 0);
  return `<section class="hero">
  <p class="kicker">Black Friday · 27 Nov 2026 — Cyber Monday 30 Nov</p>
  <h1>Black Friday Deal Finder</h1>
  <p class="lede">Real Black Friday and Cyber Monday deals, found and checked by an agent
  on Black Friday itself. Every price below was verified against the store's
  own sale price today — and every deal carries an honest verdict on whether
  it is really a deal.</p>
  <div class="tiles">
    <div class="tile"><b>${deals.length}</b><span>deals on the board</span></div>
    <div class="tile"><b>${realCount(deals)}</b><span>REAL DEALs (40%+ off)</span></div>
    <div class="tile"><b>${Math.max(...deals.map(percentOff))}%</b><span>biggest discount</span></div>
    <div class="tile"><b>${usd(totalSave)}</b><span>total savings vs usual prices</span></div>
  </div>
  <p class="checked" style="margin-top:12px">All prices checked ${escape(CHECKED_LABEL)}</p>
</section>
<section class="spotlight">
  <p class="flag">★ Deal of the day — biggest discount on the board</p>
  <h2><a href="#/deal/${encodeURIComponent(top.id)}">${escape(top.title)}</a></h2>
  <div class="prices"><span class="now">${usd(top.price)}</span><s class="was">${usd(top.was)}</s><span class="off">-${percentOff(top)}%</span></div>
  <p class="go">${escape(top.store)} · checked ${day(top.checked)} · <a href="#/deal/${encodeURIComponent(top.id)}">See why it earns ${signalOf(top).label} →</a></p>
</section>
<section class="controls">
  <label class="search">Search <input type="search" id="q" placeholder="Try “AirPods”, “TV”, “LEGO”…" value="${escape(state.q)}"></label>
  <label>Store <select id="store">${storeOpts}</select></label>
  <label>Discount <select id="minoff">${discOpts}</select></label>
  <label>Sort <select id="sort">${sortOpts}</select></label>
  <div class="chips" role="group" aria-label="Category">${chips}</div>
</section>
<p class="count" id="count"></p>
<div class="grid" id="grid"></div>
<section class="method">
  <h2>How a deal earns its verdict</h2>
  <ul>
    <li><span class="signal real">REAL DEAL</span> — 40% or more off, at or near the lowest price reported this season.</li>
    <li><span class="signal solid">SOLID</span> — 25–39% off a genuine usual price.</li>
    <li><span class="signal modest">MODEST</span> — under 25% off. A real saving, but not a deep cut — we say so instead of dressing it up.</li>
  </ul>
  <p>Sources for each price are named on the deal's own page. Where a store shows a
  “comparable value” instead of a past selling price (Best Buy does this), the deal
  note says so. Prices change fast on Black Friday — always confirm the live listing
  before you pay. Sale windows: Amazon 19–30 Nov, Best Buy 19 Nov–6 Dec, Target
  22–29 Nov, Walmart 23–29 Nov, Cyber Monday 30 Nov.</p>
</section>`;
}

function realCount(deals) {
  return deals.filter((d) => signalOf(d).key === "real").length;
}

export function detailPage(d) {
  const p = percentOff(d);
  const s = signalOf(d);
  return `<p class="back"><a href="#/">← All deals</a></p>
<article class="detail signal-${s.key}">
  <div class="card-top"><span class="pct">-${p}%</span><span class="signal ${s.key}">${s.label}</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="meta">${escape(d.store)} · ${escape(d.category)}</p>
  <p class="bigprice">${usd(d.price)} <s>${usd(d.was)}</s></p>
  <p class="save-line">You save ${usd(d.was - d.price)} (${p}% off the usual price).</p>
  <h2>Is it really a deal?</h2>
  <p>${escape(s.blurb)}</p>
  <p>${escape(d.note)}</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Price checked</dt><dd>${day(d.checked)}</dd>
    <dt>Source</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p class="cta big"><a href="${escape(d.url)}" target="_blank" rel="noopener">View it at ${escape(d.store)} ↗</a></p>
  <p class="warn">Prices can change or sell out during Black Friday week. This page shows the price as checked above — confirm the live listing before paying.</p>
</article>`;
}

export function missingPage() {
  return `<h1>Deal not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}

export { escape, usd, day };
