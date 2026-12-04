// About: what the site is, who made it, where the data comes from, and where to report a mistake.
import { initPage } from "./layout.js";

initPage({ page: "about" });
document.body.classList.add("page-about");

const PEOPLE = [
  { name: "Vishwa Sahay", site: { href: "https://vishwasahay.com", text: "vishwasahay.com" }, line: "Third-year student, BSc Computer Science and Design (Hons), FLAME University, Pune" },
  { name: "Vivek Ray", site: { href: "https://www.linkedin.com/in/vivekray2006/", text: "LinkedIn" }, line: "Third-year student, BSc Computer Science and Design (Hons), FLAME University, Pune" },
];

// each name links to its entry on the datasets page (the anchors are the dataset ids; the borders card is #maps)
const DATA = [
  { name: "UNHCR", id: "unhcr-pop-2026", what: "refugees, asylum seekers and other people the UN Refugee Agency counts" },
  { name: "IDMC", id: "idmc-conflict-2026", what: "people displaced inside their own country, by conflict, violence and disasters" },
  { name: "UCDP", id: "ucdp-acd-26.1", what: "armed conflicts and deaths in organized violence" },
  { name: "The World Bank", id: "wb-pop-2026", what: "population, used for figures per 1,000 people" },
  { name: "The Government of India (Ministry of Home Affairs)", id: "mea-2016", what: "a 2016 parliamentary answer on Sri Lankan refugees in India" },
  { name: "Natural Earth (India point of view)", id: "maps", what: "country borders for the maps" },
];

document.getElementById("main").innerHTML = `<div class="page page--narrow about">
  <h1>About</h1>
  <p class="about__lead">Refugee Finder is a research companion on forced displacement. It explains each situation first, shows a few key numbers, traces every number to its source row, compares sources honestly and says what the data can't tell you.</p>

  <section class="about__section" aria-labelledby="h-made">
    <h2 id="h-made">Made by</h2>
    <ul class="about__people">${PEOPLE.map((p) => `<li class="card about__person"><h3>${p.name}</h3>${p.site ? `<p class="about__byline"><a href="${p.site.href}">${p.site.text}</a></p>` : ""}<p class="muted">${p.line}</p></li>`).join("")}</ul>
  </section>

  <section class="about__section" aria-labelledby="h-data">
    <h2 id="h-data">Where the data comes from</h2>
    <ul class="about__data">${DATA.map((d) => `<li><a href="datasets.html#${d.id}">${d.name}</a>: ${d.what}</li>`).join("")}</ul>
    <p>Every number comes from these datasets. Nothing is estimated or changed. Missing values show as no data.</p>
    <p>Short briefs are written with AI from the data and its sources.</p>
    <p><a href="datasets.html">See all datasets and licences</a></p>
  </section>

  <section class="about__section" aria-labelledby="h-contact">
    <h2 id="h-contact">Contact</h2>
    <p>Questions, doubts, missing data or a problem with a number? Write to us at
      <a class="about__mail" href="mailto:vishwasahay19@gmail.com?subject=Refugee%20Finder" aria-label="Email vishwasahay19@gmail.com">vishwasahay19@gmail.com</a>
      or
      <a class="about__mail" href="mailto:vivekray2519@gmail.com?subject=Refugee%20Finder" aria-label="Email vivekray2519@gmail.com">vivekray2519@gmail.com</a>.
    </p>
  </section>
</div>`;
