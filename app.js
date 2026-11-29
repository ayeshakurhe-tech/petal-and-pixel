(() => {
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const D = document.body.dataset, Q = new URLSearchParams(location.search);
const tone = s => 1 + [...s].reduce((a, c) => a + c.charCodeAt(0), 0) % 4;
const catName = k => (CATS[k] || {}).title || "";
const fmt = d => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const NAV = [["Beauty", "beauty.html"], ["Fashion", "fashion.html"], ["Home & Decor", "home-decor.html"], ["Lifestyle", "lifestyle.html"], ["The Edit", "the-edit.html"], ["Digital Shop", "digital-shop.html"], ["About", "about.html"]];

const media = (o, cls = "") => {
  const label = o.alt || o.title || o.name;
  return o.image ? `<img class="media ${cls}" src="${esc(o.image)}" alt="${esc(label)}" loading="lazy">`
    : `<div class="media ph ${cls}" data-tone="${tone(label)}" role="img" aria-label="${esc(label)}">${esc(catName(o.cat))}</div>`;
};
const articleCard = a => `<article class="card">${a.sample ? '<span class="badge">Sample</span>' : ""}<a href="article.html?slug=${a.slug}">${media(a)}<p class="eyebrow">${esc(catName(a.cat))}</p><h3>${esc(a.title)}</h3><p>${esc(a.excerpt)}</p></a></article>`;
const productCard = p => {
  const dig = p.id.startsWith("d");
  const hasUrl = Boolean(p.url && p.url !== "#");
  const action = hasUrl
    ? `<a class="btn" href="${esc(p.url)}" target="_blank" rel="${dig ? "noopener noreferrer" : "sponsored nofollow noopener noreferrer"}">${dig ? "Browse on Gumroad" : "Discover product"}</a>`
    : `<button class="btn" type="button" disabled>Coming soon</button>`;
  return `<article class="prod">${p.preview ? '<span class="badge">Preview</span>' : ""}${media(p)}<h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>${p.price ? `<div class="price">${esc(p.price)}</div>` : ""}${action}${dig ? "" : (hasUrl ? '<p class="aff">Affiliate link · We may earn a commission.</p>' : '<p class="aff">Preview listing · No active affiliate link.</p>')}</article>`;
};
const head = (t, extra = "") => `<div class="sec-head"><h2>${t}</h2>${extra}</div>`;
const chipsHtml = (opts, cur) => Object.entries({ all: "All", ...opts }).map(([k, v]) => `<button class="chip" data-k="${esc(k)}" aria-pressed="${k === cur}">${esc(v)}</button>`).join("");
const none = '<p class="empty">Nothing here yet. Add items in js/data.js.</p>';

function header() {
  const here = location.pathname.split("/").pop() || "index.html";
  return `<a class="skip" href="#main">Skip to content</a><header class="hdr"><div class="wrap">
  <a class="logo" href="index.html" aria-label="${SITE.name} home"><b>PETAL &amp; PIXEL</b><small>${SITE.tagline}</small></a>
  <nav class="nav" id="nav" aria-label="Main">${NAV.map(([n, h]) => `<a href="${h}"${h === here ? " aria-current=page" : ""}>${n}</a>`).join("")}</nav>
  <div class="icons"><a class="ibtn" href="search.html" aria-label="Search"><svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="9" cy="9" r="6.5"/><path d="M14 14l5 5"/></svg></a>
  <button class="ibtn burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav"><svg width="22" height="16" stroke="currentColor" stroke-width="1.4"><path d="M0 2h22M0 8h22M0 14h22"/></svg></button></div></div></header>`;
}
function footer() {
  const soc = Object.entries(SITE.social).map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${n}</a></li>`).join("");
  return `<footer><div class="wrap"><div class="fgrid"><div><b style="font:500 1.4rem var(--serif);letter-spacing:.22em">PETAL &amp; PIXEL</b><p style="margin-top:12px;font-size:.9rem">${SITE.tagline}</p></div>
  <div><h4>Explore</h4><ul>${NAV.slice(0, 6).map(([n, h]) => `<li><a href="${h}">${n}</a></li>`).join("")}</ul></div>
  <div><h4>Follow</h4><ul>${soc}</ul></div>
  <div><h4>Info</h4><ul><li><a href="contact.html">Contact</a></li><li><a href="about.html">About</a></li><li><a href="privacy-policy.html">Privacy policy</a></li><li><a href="affiliate-disclosure.html">Affiliate disclosure</a></li></ul></div></div>
  <p class="copy">&copy; ${new Date().getFullYear()} ${SITE.name}. Some selected links may be affiliate links. We may earn a commission at no extra cost to you.</p></div></footer>`;
}
const newsletter = () => `<div class="news"><h2>Join the list</h2><p style="margin-top:10px">A short, occasional note with new finds and journal entries.</p>
  <form ${SITE.newsletterAction ? `action="${esc(SITE.newsletterAction)}" method="post"` : 'onsubmit="return false"'}><label class="skip" for="em">Email</label><input id="em" type="email" name="email" placeholder="Your email address" required ${SITE.newsletterAction ? "" : "disabled"}><button class="btn" ${SITE.newsletterAction ? "" : "disabled"}>Subscribe</button></form>
  ${SITE.newsletterAction ? "" : '<p class="note">Sign-up is not connected yet. See the README to connect a free form service.</p>'}</div>`;

const pages = {
  home() {
    return `<div class="wrap"><section class="hero"><div><h1>THE ART OF EVERYDAY LIVING</h1><p class="lead">Thoughtful finds, timeless inspiration and little luxuries for a beautifully curated life.</p><a class="btn" href="the-edit.html">Explore the Edit</a></div>${media({ title: "Neutral interior with flowers and beauty products", cat: "" }, "")}</section></div>
    <section class="sec alt"><div class="wrap">${head("Explore the World")}<div class="g4">${Object.values(CATS).map(c => `<a class="cat" href="${c.file}">${media({ title: c.title, cat: "" })}<span>${c.title}</span></a>`).join("")}</div></div></section>
    <section class="sec"><div class="wrap">${head("The Latest Edit")}<div class="g3">${ARTICLES.map(articleCard).join("")}</div></div></section>
    <section class="sec alt"><div class="wrap">${head("The Curated Finds", '<a href="the-edit.html" class="eyebrow">View all</a>')}<div class="g4">${PRODUCTS.map(productCard).join("")}</div></div></section>
    <section class="sec"><div class="wrap digital"><div><h2>The Digital Collection</h2><ul>${DIGITAL.map(d => `<li>${d.name}</li>`).join("")}</ul><a class="btn" href="${esc(SITE.gumroad)}" target="_blank" rel="noopener noreferrer">Shop digital</a></div>${media({ title: "Digital planner preview", cat: "" })}</div></section>
    <section class="sec alt"><div class="wrap">${head("The Journal", '<a href="search.html" class="eyebrow">Search</a>')}<div class="g3">${ARTICLES.slice(0, 3).map(articleCard).join("")}</div></div></section>
    <section class="sec"><div class="wrap">${newsletter()}</div></section>`;
  },
  category() {
    const c = D.cat, C = CATS[c];
    return `<div class="banner">${media({ title: C.title + " banner", cat: "" }, "")}<h1>${C.title}</h1></div><div class="wrap"><p class="intro">${C.intro}</p>
    <div class="chips" id="chips" role="group" aria-label="Filter"></div>${head("Featured Articles")}<div class="g3" id="arts"></div><div style="height:64px"></div>${head("Product Recommendations")}<div class="g4" id="prods"></div></div><div style="height:96px"></div>`;
  },
  edit() {
    return `<div class="wrap sec">${head("The Edit")}<p style="margin-bottom:30px">Curated recommendations, gift guides and seasonal finds. Filter by category.</p><div class="chips" id="chips" role="group" aria-label="Filter"></div><div class="g4" id="prods"></div></div>`;
  },
  digital() {
    return `<div class="wrap sec">${head("Digital Shop", `<a class="btn" href="${esc(SITE.gumroad)}" target="_blank" rel="noopener noreferrer">Visit Gumroad store</a>`)}<p style="margin-bottom:40px">Downloadable planners, journals and templates. Each item opens on Gumroad.</p><div class="g3">${DIGITAL.map(productCard).join("")}</div></div>`;
  },
  about() {
    return `<div class="wrap sec"><div class="prose"><h1 style="font-size:clamp(2.4rem,6vw,4rem)">About</h1><p style="margin-top:20px">Petal &amp; Pixel is an independent lifestyle journal for thoughtful discoveries across beauty, fashion, home and everyday living. We bring together practical ideas, considered product inspiration and digital resources to help make ordinary routines feel a little more intentional.</p><h2>What we believe</h2><p>Good taste is about editing. We share a few things we love rather than everything available.</p></div></div>`;
  },
  contact() {
    return `<div class="wrap sec"><div class="prose"><h1 style="font-size:clamp(2.4rem,6vw,4rem)">Contact</h1><p style="margin:20px 0 28px">For collaborations or questions, send an email.</p><a class="btn" href="mailto:${esc(SITE.email)}">Email ${esc(SITE.email)}</a></div></div>`;
  },
  affiliate() {
    return `<div class="wrap sec"><div class="prose"><h1 style="font-size:clamp(2.4rem,6vw,4rem)">Affiliate Disclosure</h1><p style="margin-top:20px">Petal &amp; Pixel may use affiliate links in selected articles and product guides. If you make a purchase through an eligible affiliate link, we may receive a commission at no additional cost to you. Any affiliate links will be identified near the relevant recommendation. We aim to provide useful, honest information and do not accept payment in exchange for a positive opinion.</p><p>Links to our own digital products lead to the Petal &amp; Pixel Gumroad store. Product cards marked "Preview" are illustrative examples and are not active product or affiliate offers.</p><p class="note">Template text, not legal advice. Check the rules of each affiliate programme and your local requirements.</p></div></div>`;
  },
  privacy() {
    return `<div class="wrap sec"><div class="prose"><h1 style="font-size:clamp(2.4rem,6vw,4rem)">Privacy Policy</h1><p style="margin-top:20px">Petal &amp; Pixel is a static website. Its on-page search runs in your browser, and this version does not include an account system, checkout, newsletter subscription or site analytics. If you contact us by email, we will use the information you provide to respond. Links to third-party services, including Gumroad, Pinterest and retailers, are governed by those services’ own privacy policies.</p><p>If you add analytics or a newsletter service, update this page to describe them.</p><p class="note">Template text, not legal advice. Review it before publishing.</p></div></div>`;
  },
  article() {
    const a = ARTICLES.find(x => x.slug === Q.get("slug"));
    if (!a) return `<div class="wrap sec"><p class="empty">Article not found. <a href="index.html" style="text-decoration:underline">Back home</a></p></div>`;
    document.title = a.title + " | " + SITE.name;
    const u = encodeURIComponent(location.href), t = encodeURIComponent(a.title);
    const rel = ARTICLES.filter(x => x.slug !== a.slug).sort((x, y) => (y.cat === a.cat) - (x.cat === a.cat)).slice(0, 3);
    return `<div class="wrap sec"><div class="art"><p class="eyebrow">${esc(catName(a.cat))}${a.sample ? " (sample article)" : ""}</p><h1>${esc(a.title)}</h1><p class="meta">${fmt(a.date)}</p>${media(a, "")}<div class="body" style="margin-top:34px">${a.body.map(p => `<p>${esc(p)}</p>`).join("")}</div>
    <div class="share"><span>Share</span><a href="https://pinterest.com/pin/create/button/?url=${u}&description=${t}" target="_blank" rel="noopener noreferrer">Pinterest</a><a href="https://www.facebook.com/sharer/sharer.php?u=${u}" target="_blank" rel="noopener noreferrer">Facebook</a><a href="mailto:?subject=${t}&body=${u}">Email</a><button id="copy">Copy link</button></div></div>
    <div style="margin-top:40px">${head("Shop this article")}<div class="g4">${a.products.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean).map(productCard).join("")}</div></div>
    <div style="margin-top:80px">${head("Related Articles")}<div class="g3">${rel.map(articleCard).join("")}</div></div></div>`;
  },
  search() {
    return `<div class="wrap sec">${head("Search")}<label class="skip" for="q">Search</label><input class="search-box" id="q" type="search" placeholder="Search articles and products" autofocus><div id="res"></div></div>`;
  }
};

function init() {
  if (D.page === "category" || D.page === "edit") {
    const isCat = D.page === "category", opts = isCat ? CATS[D.cat].subs : Object.fromEntries(Object.entries(CATS).map(([k, v]) => [k, v.title]));
    let cur = "all";
    const draw = () => {
      const ok = o => cur === "all" || (isCat ? (o.cat === D.cat && o.sub === cur) : o.cat === cur);
      const base = o => isCat ? o.cat === D.cat : true;
      $("#chips").innerHTML = chipsHtml(opts, cur);
      $("#prods").innerHTML = PRODUCTS.filter(o => base(o) && ok(o)).map(productCard).join("") || none;
      if (isCat) $("#arts").innerHTML = ARTICLES.filter(o => base(o) && ok(o)).map(articleCard).join("") || none;
    };
    $("#chips").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { cur = b.dataset.k; draw(); } });
    draw();
  }
  if (D.page === "search") {
    const q = $("#q"), res = $("#res");
    const run = () => {
      const t = q.value.trim().toLowerCase();
      if (!t) { res.innerHTML = '<p class="empty">Type to search sample articles and products.</p>'; return; }
      const hit = (...f) => f.join(" ").toLowerCase().includes(t);
      const A = ARTICLES.filter(a => hit(a.title, a.excerpt, a.body.join(" "), catName(a.cat))), P = PRODUCTS.filter(p => hit(p.name, p.desc, catName(p.cat)));
      res.innerHTML = (A.length ? `<div class="g3">${A.map(articleCard).join("")}</div><div style="height:48px"></div>` : "") + (P.length ? `<div class="g4">${P.map(productCard).join("")}</div>` : "") || '<p class="empty">No results. Try a different word.</p>';
    };
    q.value = Q.get("q") || ""; q.addEventListener("input", run); run();
  }
  const c = $("#copy"); if (c) c.onclick = () => { navigator.clipboard?.writeText(location.href); c.textContent = "Copied"; };
}

const key = D.page;
$("#app").innerHTML = header() + `<main id="main">${(pages[key] || pages.home)()}</main>` + footer();
const bg = $("#burger"), nav = $("#nav");
bg.onclick = () => { const o = nav.classList.toggle("open"); bg.setAttribute("aria-expanded", o); };
init();
})();
