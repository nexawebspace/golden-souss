const nights = () => {
  const n = (new Date(F.d) - new Date(F.a)) / 864e5;
  return n > 0 ? Math.round(n) : 0;
};
const gu = () => parseInt(F.g) || 1;
function total() {
  const n = nights() || 1;
  return sel.reduce((s, id) => {
    const i = IT[id];
    return s + i.p * (i.t === "n" ? n : i.t === "p" ? gu() : 1);
  }, 0);
}
const page = () => {
  const p = (location.hash || "#home").slice(1);
  return ["home", "stay", "eat", "menu", "exp", "map", "reserve"].includes(p) ? p : "home";
};
function dates() {
  return `<div><label for="a">${g(U.arr)}</label><input id="a" type="date" value="${F.a}"></div><div><label for="d">${g(U.dep)}</label><input id="d" type="date" value="${F.d}"></div><div><label for="g">${g(U.gu)}</label><select id="g">${[1, 2, 3, 4, 5, 6].map((i) => `<option ${F.g == i ? "selected" : ""}>${i}</option>`).join("")}</select></div>`;
}
function card(id) {
  const i = IT[id],
    on = sel.includes(id);
  return `<div class="card">${XP[id] ? `<img class='cpic' src='${XP[id]}' alt='${g(N[id][0])}' loading='lazy'>` : PIC[id] !== undefined ? `<img class='cpic' src='${G[PIC[id]].s}' alt='${g(G[PIC[id]].a)}' loading='lazy'>` : ART[id] || '<div class="pic"></div>'}<div class="in"><h3>${g(N[id][0])}</h3><p>${g(N[id][1])}</p><div class="price">${i.p} ${g(U.cur)} <span class="note">${g(i.t === "n" ? U.night : i.t === "p" ? U.pp : U.fl)}</span></div><button class="btn ${on ? "on" : ""}" data-i="${id}">${on ? g(U.del) : g(U.add)}</button></div></div>`;
}
function view() {
  const p = page();
  if (p === "home")
    return `<section class="hero"><h1>${g(U.h1)}</h1><p>${g(U.sub)}</p><a class="btn cta" href="#reserve">${g(U.cta1)}</a> <a class="btn cta3" href="${C.map}" target="_blank" rel="noopener">${g(U.mapB)}</a>
 <svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="320" cy="44" r="18" fill="#f3ead3"/><path d="M0 150V112q60-26 130-4t140-6q70 10 130 4v44z" fill="#24384f"/><path d="M20 128a46 46 0 0 1 92 0z" fill="#cdbf9a"/><path d="M135 128a34 34 0 0 1 68 0z" fill="#b9ab88"/><path d="M225 128a42 42 0 0 1 84 0z" fill="#cdbf9a"/><path class="lit" d="M52 128v-14a8 8 0 0 1 16 0v14zM258 128v-12a8 8 0 0 1 16 0v12z" fill="#ffd37a"/><path d="M0 150v-16q100-14 200-4t200-2v22z" style="fill:var(--bg)"/></svg></section>
 <div class="bar">${dates()}<div style="align-self:end"><a class="btn" style="display:block" href="#stay">${g(U.see)}</a></div></div>
 <figure class="shot"><img src="${IMG}" alt="${g(U.imgAlt)}" width="1200" height="674"></figure><div class="stats">${ST.map((x) => `<div><b>${x[0]}</b>${g(x[1])}</div>`).join("")}</div><h2>${g(U.why)}</h2><ul class="list">${H.map((x) => `<li><b>${g(x[0])}</b>${g(x[1])}</li>`).join("")}</ul><h2>${g(U.galT)}</h2><div class="gal">${G.map((x, i) => `<figure data-lb="${i}" role="button" tabindex="0"><img src="${x.s}" alt="${g(x.a)}" loading="lazy"><figcaption>${g(x.a)}</figcaption></figure>`).join("")}</div><h2>${g(U.dayT)}</h2><ul class="list">${DAY.map((x) => `<li><b>${g(x[0])}</b>${g(x[1])}</li>`).join("")}</ul><h2>${g(U.locT)}</h2><p>${g(U.loc)}</p><p class="note">${g(U.shop)}</p><a class="btn cta2 on" href="${C.map}" target="_blank" rel="noopener">${g(U.mapB)}</a> <a class="btn cta2" href="#reserve">${g(U.cta1)}</a>`;
  if (p === "stay")
    return `<h2>${g(U.stayT)}</h2>${fig(1)}<div class="grid">${card("dome")}</div><p class="note">${g(U.sevenD)}</p>`;
  if (p === "eat")
    return `<h2>${g(U.eatT)}</h2>${fig(3)}<ul class="list">${E.map((x) => `<li><div class="row"><b>${g(x[0])}</b><span class="price">${x[2]} ${g(U.cur)}</span></div>${g(x[1])}</li>`).join("")}</ul>
 <h2>${g(U.sigT)}</h2><ul class="list">${D.map((x) => `<li class="row"><span>${g(x[0])}</span><b>${x[1]} ${g(U.cur)}</b></li>`).join("")}</ul>`;
  if (p === "exp")
    return `<h2>${g(U.dpT)}</h2>${fig(2)}<div class="grid">${["dp1", "dp2", "dp3"].map(card).join("")}</div><h2>${g(U.jT)}</h2><div class="grid">${["j1", "j2", "j3", "j4"].map(card).join("")}</div><p class="note">${g(U.shop)}</p>`;
  if (p === "map") return mapView();
  if (p === "menu") return menuView();
  return `<h2>${g(U.rst)}</h2><div class="form">${dates()}<div class="full"><label for="n">${g(U.nm)}</label><input id="n" value="${F.n.replace(/"/g, "&quot;")}"></div></div><div class="sum" id="sum"></div><a class="btn" id="wa" href="#reserve" style="display:block">${g(U.send)}</a><p class="note">${g(U.wn)}</p>`;
}
function upd() {
  const s = document.getElementById("sum");
  if (!s) return;
  const names = sel.map((id) => g(N[id][0])),
    n = nights();
  s.innerHTML = sel.length
    ? `${names.map((x) => `<div>${x}</div>`).join("")}<div class="note">${n} ${g(U.nights)} · ${F.g} ${g(U.pers)}</div><div class="tot">${g(U.tot)}: ${total()} ${g(U.cur)}</div>`
    : `<div>${g(U.none)}</div>`;
  const m =
    g(U.msg) +
    (names.join(", ") || "-") +
    (F.a && F.d ? ` (${g(U.ci)} ${F.a} ${g(U.co)} ${F.d})` : "") +
    ` · ${F.g} ${g(U.pers)}` +
    (F.n ? ` · ${F.n}` : "");
  document.getElementById("wa").href =
    "mailto:" + C.email + "?subject=" + encodeURIComponent(g(U.subj)) + "&body=" + encodeURIComponent(m);
}
function render() {
  const p = page(),
    L = document.documentElement;
  L.lang = lang;
  L.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = C.name;
  document.getElementById("root").innerHTML = `<header><a class="logo" href="#home">${C.name}</a>
 <div class="lang">${["fr", "en", "ar"].map((l) => `<button data-lang="${l}" class="${l === lang ? "on" : ""}">${l === "ar" ? "ع" : l.toUpperCase()}</button>`).join("")}</div>
 <nav>${["stay", "eat", "menu", "exp", "map", "reserve"].map((k) => `<a href="#${k}" class="${p === k ? "on" : ""}">${g(U[k === "reserve" ? "res" : k])}${k === "reserve" ? `<span class="badge">${sel.length}</span>` : ""}</a>`).join("")}</nav></header>
 <main>${view()}</main>
 <footer><div>${C.name} · ${C.place} · <a href="${C.map}" target="_blank" rel="noopener">${g(U.mapB)}</a></div><div><a href="tel:${C.phone.replace(/\s/g, "")}">${C.phone}</a> · <a href="mailto:${C.email}">${C.email}</a> · <a href="https://www.instagram.com/${C.insta}/">@${C.insta}</a></div></footer>${lb >= 0 ? `<div class="lb" data-lbx><img src="${G[lb].s}" alt="${g(G[lb].a)}"><p>${g(G[lb].a)}</p></div>` : ""}`;
  if (p === "reserve") upd();
}
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-lbx]")) {
    lb = -1;
    render();
    return;
  }
  const f = e.target.closest("[data-lb]");
  if (f) {
    lb = +f.dataset.lb;
    render();
    return;
  }
  const l = e.target.closest("[data-lang]");
  if (l) {
    lang = l.dataset.lang;
    try {
      localStorage.setItem("lang", lang);
    } catch (x) {}
    render();
    return;
  }
  const t = e.target.closest("[data-mt]");
  if (t) {
    mt = t.dataset.mt;
    render();
    return;
  }
  const r = e.target.closest("[data-i]");
  if (r) {
    const id = r.dataset.i;
    sel = sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id];
    render();
  }
});
document.addEventListener("input", (e) => {
  if (["a", "d", "g", "n"].includes(e.target.id)) {
    F[e.target.id] = e.target.value;
    upd();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lb >= 0) {
    lb = -1;
    render();
    return;
  }
  const f = e.target.closest && e.target.closest("[data-lb]");
  if (f && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    lb = +f.dataset.lb;
    render();
  }
});
window.addEventListener("hashchange", () => {
  lb = -1;
  render();
  scrollTo(0, 0);
});
render();
