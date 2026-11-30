// Dataset library: every dataset, what it covers, years, licence, release, and downloads.
import { initPage } from "./layout.js";
import { getJSON, measures as loadMeasures } from "./data.js";
import { esc, numHTML, applyNumbers } from "./format.js";
import { cite } from "./cite.js";
import { icon } from "./icons.js";
import { unverifiedTag } from "./review.js";
import { MAP_SOURCE } from "./config.js";

initPage({ page: "datasets" });
document.body.classList.add("page-datasets");
const [all, measures] = await Promise.all([getJSON("data/web/datasets.json"), loadMeasures()]);
// the map borders go last, after the datasets behind the figures
const ds = [...all.filter((d) => d.id !== "natural-earth"), ...all.filter((d) => d.id === "natural-earth")];
const M = Object.fromEntries(measures.map((m) => [m.id, m]));
const size = (b) => (b == null ? "" : b > 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`);

// The map borders: drawn from the natural-earth entry, with the map files and the borders note. Anchor #maps (linked
// from every map's source line).
const mapsCard = (d) => `<article class="card dset" id="maps">
    <div class="dset__head"><div><p class="eyebrow">${esc(d.short)}</p><h2>Country borders for the maps</h2><p class="muted small">${esc(d.label || d.organisation)}</p></div></div>
    <dl class="dset__dl">
      <dt>Covers</dt><dd>Admin 0 countries, India point of view (<code>ne_10m_admin_0_countries_ind</code>): borders as on India's official maps</dd>
      <dt>Release</dt><dd>${esc(d.release)} · <a href="https://github.com/nvkelso/natural-earth-vector/tree/${esc(MAP_SOURCE.release)}">natural-earth-vector</a></dd>
      <dt>Format</dt><dd>TopoJSON made by this site's pipeline: simplified on the shared borders (neighbours keep one common line), to about the detail of a 1:110m map for the home globe and a 1:50m map for the smaller maps and the big map. <a href="${esc(MAP_SOURCE.files[50])}" download>50m file</a> · <a href="${esc(MAP_SOURCE.files[110])}" download>110m file</a></dd>
      <dt>Licence</dt><dd>${d.licence_url ? `<a href="${esc(d.licence_url)}" rel="noopener">${esc(d.licence)}</a>` : esc(d.licence || "")}</dd>
      <dt>Borders</dt><dd>${esc(MAP_SOURCE.bordersNote)}</dd>
    </dl>
    ${d.csl ? `<p class="small dset__cite" data-cite-for="${esc(d.id)}"><span class="muted">Preparing the citation…</span></p>` : ""}
    <div class="dset__actions">${d.url ? `<a class="btn btn--sm btn--ghost" href="${esc(d.url)}" rel="noopener">${icon("external", { size: 14 })} Original source</a>` : ""}</div>
  </article>`;

const licenceRow = (d) => {
  const base = d.licence_url ? `<a href="${esc(d.licence_url)}" rel="noopener">${esc(d.licence)}</a>` : esc(d.licence || "");
  if (!d.credit) return `<dt>Licence</dt><dd>${base}</dd>`;
  // IDMC-derived data: the stricter terms, with credit, changes and the share-alike note
  return `<dt>Licence</dt><dd>${base}${d.terms_url ? ` · <a href="${esc(d.terms_url)}" rel="noopener">IDMC terms</a>` : ""}</dd>
        <dt>Credit</dt><dd>${esc(d.credit)}</dd>
        <dt>Changes</dt><dd>${esc(d.changes)}</dd>
        <dt>Sharing</dt><dd>${esc(d.share_note)}</dd>`;
};

const main = document.getElementById("main");
main.innerHTML = `<div class="page page--narrow">
  <h1>Datasets</h1>
  <p class="muted" style="max-width:68ch">Every dataset used on this site. Download the cleaned file (one long format: source, measure, origin, host, year, value, footnote and a pointer to the original row) or go to the original source. Big files are gzipped (.csv.gz).</p>
  <div class="dsets">${ds.map((d) => {
    if (d.id === "natural-earth") return mapsCard(d);
    const c = d.csl ? { html: '<span class="muted">Preparing the citation…</span>' } : null;
    const ms = (d.measures || []).map((m) => M[m]?.label).filter(Boolean);
    return `<article class="card dset" id="${esc(d.id)}">
      <div class="dset__head"><div><p class="eyebrow">${esc(d.short || "")}</p><h2>${esc(d.dataset)}</h2><p class="muted small">${esc(d.organisation || "")}</p></div>
        ${d.status === "to_confirm" ? unverifiedTag(d.to_check) : ""}</div>
      <dl class="dset__dl">
        ${ms.length ? `<dt>Covers</dt><dd>${ms.map(esc).join(" · ")}</dd>` : ""}
        ${d.years ? `<dt>Years</dt><dd class="tabular">${d.years[0]} to ${d.years[1]}</dd>` : ""}
        ${d.rows ? `<dt>Rows</dt><dd>${numHTML(d.rows)}</dd>` : ""}
        ${d.release ? `<dt>Release</dt><dd>${esc(d.release)}</dd>` : ""}
        ${d.accessed ? `<dt>Accessed</dt><dd>${esc(d.accessed)}</dd>` : ""}
        ${(d.notes || []).length ? `<dt>Notes</dt><dd>${d.notes.map(esc).join("<br>")}</dd>` : ""}
        ${licenceRow(d)}
      </dl>
      ${c ? `<p class="small dset__cite" data-cite-for="${esc(d.id)}">${c.html}</p>` : ""}
      <div class="dset__actions">
        ${d.clean_file ? `<a class="btn btn--sm" href="${esc(d.clean_file)}" download>${icon("download", { size: 14 })} Clean file ${size(d.clean_file_bytes)}</a>` : ""}
        ${d.url ? `<a class="btn btn--sm btn--ghost" href="${esc(d.url)}" rel="noopener">${icon("external", { size: 14 })} Original source</a>` : ""}
      </div>
      ${d.credit ? `<p class="small muted dset__terms">Credit: ${esc(d.credit)} · Licence: ${esc(d.licence)} · Changes: ${esc(d.changes)}. Shared on the same terms (non-commercial, share-alike). <a href="data/clean/IDMC_README.txt" download>Read me</a></p>` : ""}
    </article>`;
  }).join("")}
  </div>
  <p class="small muted" style="margin-top:24px">Original downloads are kept out of this site. EM-DAT disaster data is not included because its terms do not allow redistribution; disaster displacement comes from IDMC.</p>
  <p class="small muted">IDMC data is used for non-commercial research under IDMC's terms.</p>
</div>`;
applyNumbers(main);
for (const d of ds) {
  if (!d.csl) continue;
  cite(d.csl, "apa").then((c) => { const el = main.querySelector(`[data-cite-for="${d.id}"]`); if (el) el.innerHTML = c.html; });
}
// ids such as ucdp-acd-26.1 are not valid CSS selectors, so look the id up directly
if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
