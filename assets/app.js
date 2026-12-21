const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const D = window.INHALTE;
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const person = (nr) => D.team[nr - 1];

// Foto oder Initialen, z. B. "Dr. Pablo Berger" → "PB"
const initialen = (name) => name.split(/\s+/).filter((w) => !w.endsWith(".")).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
const foto = (src, name) => src
  ? `<img src="${esc(src)}" alt="${esc(name)}">`
  : `<span class="initialen" aria-hidden="true">${esc(initialen(name))}</span>`;

const tel = (nr) => nr && "tel:" + nr.replace("(0)", "").replace(/[^\d+]/g, "");
const ico = (id) => `<svg class="ico" aria-hidden="true"><use href="#${id}"/></svg>`;

// ---------- Team ----------
$("#teamliste").insertAdjacentHTML("afterbegin", D.team.map((p) => `
  <article class="person">
    <div class="bild">${foto(p.foto, p.name)}</div>
    <div class="name"><h3>${esc(p.name)}</h3><p>${esc(p.rolle)}</p></div>
    <dl>
      <dt>Bringt mit</dt><dd>${esc(p.mit)}</dd>
      <dt>Ansprechperson für</dt><dd>${esc(p.fuer)}</dd>
    </dl>
    <div class="direkt">
      ${p.phone ? `<a href="${tel(p.phone)}">${ico("i-tel")}<span>${esc(p.phone)}</span></a>` : ""}
      ${p.email ? `<a href="mailto:${esc(p.email)}">${ico("i-mail")}<span>${esc(p.email)}</span></a>` : ""}
      ${p.linkedin ? `<a href="${esc(p.linkedin)}" target="_blank" rel="noopener">${ico("i-in")}<span>LinkedIn<span class="sr">-Profil von ${esc(p.name)}</span></span></a>` : ""}
    </div>
  </article>`).join(""));

// ---------- Referenzen: sechs zufällige, per Knopf weitere ----------
const mische = (liste) => liste.map((r) => [Math.random(), r]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
let gezeigt = [];
function zeigeReferenzen() {
  // Erst die noch nicht gezeigten, dann der Rest
  const reihe = [...mische(D.referenzen.filter((r) => !gezeigt.includes(r))), ...mische(gezeigt)];
  const mitBetrag = reihe.filter((r) => r.wert), ohne = reihe.filter((r) => !r.wert);
  const wahl = mische(Math.random() < 0.5 ? [...mitBetrag.slice(0, 5), ohne[0]] : mitBetrag.slice(0, 6));
  gezeigt = wahl;
  const top = wahl.reduce((a, r) => (r.wert > a.wert ? r : a));
  const kreis = `<svg viewBox="0 0 120 50" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M88 5C52-2 6 6 4 26c-2 17 32 21 60 20 30-1 54-9 52-24C114 8 78 3 44 7"/></svg>`;
  $("#referenzliste").innerHTML = wahl.map((r) => `
    <article class="referenz">
      <div class="logo-feld"><img src="${esc(r.logo)}" alt="Logo ${esc(r.firma)}" width="${r.breite}"></div>
      <p class="summe"><span${r === top ? ' class="top"' : ""}>${esc(r.summe)}${r === top ? kreis : ""}</span></p>
      <h3>${esc(r.projekt)}</h3>
      <p class="programm">${esc(r.programm)}</p>
      <p class="firma"><b>${esc(r.firma)}</b>${esc(r.satz)}</p>
    </article>`).join("");
}
zeigeReferenzen();
$("#mehr").addEventListener("click", zeigeReferenzen);

// ---------- Leitsätze ----------
$("#leitsaetze").innerHTML = D.leitsaetze.map((l) => `<li><h3>${esc(l.satz)}</h3><p>${esc(l.text)}</p></li>`).join("");

// ---------- Namen und Fotos an festen Stellen ----------
for (const el of $$("[data-person]")) {
  const p = person(D[el.dataset.person].person);
  el.textContent = p[el.dataset.feld];
}
$("#heroFoto").insertAdjacentHTML("afterbegin", foto(D.hero.foto || person(D.hero.person).foto, person(D.hero.person).name));
$("#kontaktFoto").innerHTML = foto(person(D.kontakt.person).foto, person(D.kontakt.person).name);

// ---------- Menü (Handy) ----------
const nav = $("#nav"), knopf = $("#menue");
const menue = (auf) => { nav.classList.toggle("auf", auf); knopf.setAttribute("aria-expanded", auf); };
knopf.addEventListener("click", () => menue(!nav.classList.contains("auf")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) menue(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("auf")) { menue(false); knopf.focus(); } });

$("#jahr").textContent = new Date().getFullYear();
