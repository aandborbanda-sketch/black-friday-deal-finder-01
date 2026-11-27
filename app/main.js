// The deal finder: hash routes, live search and filters, sorting.
//   #/            the board, with search, store / discount / category filters and sorting
//   #/deal/<id>   one deal, with its verdict, source and check time
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, percentOff } from "./data.js";
import { card, detailPage, listPage, missingPage } from "./views.js";

const app = document.getElementById("app");

const state = { q: "", category: "All categories", store: "All stores", minOff: "Any discount", sort: "Biggest discount" };

function minOffValue(label) {
  if (label === "25% off or more") return 25;
  if (label === "40% off or more") return 40;
  if (label === "50% off or more") return 50;
  return 0;
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  const min = minOffValue(state.minOff);
  let out = deals.filter((d) => {
    if (state.category !== "All categories" && d.category !== state.category) return false;
    if (state.store !== "All stores" && d.store !== state.store) return false;
    if (percentOff(d) < min) return false;
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  if (state.sort === "Lowest price") out = [...out].sort((a, b) => a.price - b.price);
  else if (state.sort === "Biggest saving ($)") out = [...out].sort((a, b) => b.was - b.price - (a.was - a.price));
  else if (state.sort === "A–Z") out = [...out].sort((a, b) => a.title.localeCompare(b.title));
  else out = [...out].sort((a, b) => percentOff(b) - percentOff(a));
  return out;
}

function paintGrid() {
  const grid = document.getElementById("grid");
  const count = document.getElementById("count");
  if (!grid) return;
  const shown = filtered();
  grid.innerHTML = shown.length ? shown.map(card).join("") : "<p>No deal matches. Try clearing a filter.</p>";
  count.textContent = `Showing ${shown.length} of ${deals.length} deals`;
}

function wireList() {
  const q = document.getElementById("q");
  const store = document.getElementById("store");
  const minoff = document.getElementById("minoff");
  const sort = document.getElementById("sort");
  q.addEventListener("input", () => { state.q = q.value; paintGrid(); });
  store.addEventListener("change", () => { state.store = store.value; paintGrid(); });
  minoff.addEventListener("change", () => { state.minOff = minoff.value; paintGrid(); });
  sort.addEventListener("change", () => { state.sort = sort.value; paintGrid(); });
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.cat;
      document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", c === chip));
      paintGrid();
    });
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Black Friday Deal Finder`;
    app.innerHTML = found ? detailPage(found) : missingPage();
  } else {
    document.title = "Black Friday Deal Finder — real deals, checked 27 Nov 2026";
    app.innerHTML = listPage(deals, state);
    wireList();
    paintGrid();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
