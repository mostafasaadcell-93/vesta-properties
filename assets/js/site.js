/* Vesta Properties: the same engine as the Concept Properties site (tab routing, intro, media registry
   with blur-up, shortlist, WhatsApp forms, lightbox, Arabic ↔ English, schematic map), restyled in navy and
   gold and tuned for a land consultancy: every card carries Size | Price per sqm | Total, the way their
   posts do, land pages get a zoning diagram, and the map follows the coast from Jbeil to Batroun.
   Everything that shows text is drawn by a render function so a language switch can redraw it. */
{
  const MEDIA = window.VP_MEDIA || {};
  const LISTINGS = window.VP_LISTINGS || [];
  const C = window.VP_CONTACT || {};
  const I18N = window.VP_I18N;
  const tr = (s) => I18N.tr(s);
  const ar = () => I18N.lang === "ar";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduced = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wa = (text) => "https://wa.me/" + C.phone.wa + "?text=" + encodeURIComponent(text);
  const bySlug = (s) => LISTINGS.find((l) => l.slug === s) || null;
  const img = (id) => (id && MEDIA[id]) || null;
  const num = (n) => n.toLocaleString("en-US");
  const REGIONS = [...new Set(LISTINGS.map((l) => l.region))];
  const TYPES = [...new Set(LISTINGS.map((l) => l.type))];
  const HELLO = "Hello, I'd like to know more about your properties.";

  /* ---------- Formatting (their posts write $522,160 and 6,527 SQM) ---------- */
  const money = (n) => "$" + num(n);
  const unit = () => (ar() ? "م²" : "sqm");
  const sqm = (n) => num(n) + " " + unit();
  const price = (l) => money(l.price) + (l.deal === "rent" ? " / " + tr("month") : "");
  const perSqm = (l) => l.ppsqm || Math.round(l.price / l.area);
  const dealLabel = (l) => tr(l.deal === "rent" ? "For rent" : "For sale");
  const area = (l) => sqm(l.area);
  const isLand = (l) => l.type === "Land";
  const zone = (l) => (l.zoning ? l.zoning.join("/") : "");

  /* ---------- Saved shortlist (this browser only) ---------- */
  let saved = new Set();
  try { saved = new Set(JSON.parse(localStorage.getItem("vp-saved") || "[]")); } catch (e) {}
  const persist = () => { try { localStorage.setItem("vp-saved", JSON.stringify([...saved])); } catch (e) {} };
  function syncSaved() {
    $$("[data-saved-count]").forEach((n) => (n.textContent = String(saved.size)));
    $$(".saved-link").forEach((a) => a.classList.toggle("has", saved.size > 0));
    $$("[data-heart]").forEach((b) => {
      const on = saved.has(b.dataset.heart);
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.setAttribute("aria-label", tr(on ? "Remove from saved" : "Save") + ": " + tr((bySlug(b.dataset.heart) || {}).title || ""));
    });
    const chip = $(".chip-saved"); if (chip) chip.textContent = tr("Saved") + " (" + saved.size + ")";
  }
  function heart(slug) {
    const b = el("button", "heart"); b.type = "button"; b.dataset.heart = slug;
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.1A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.8c0 5.5-7.5 10.1-7.5 10.1Z"/></svg>';
    return b;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-heart]"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const s = b.dataset.heart;
    saved.has(s) ? saved.delete(s) : saved.add(s);
    persist(); syncSaved();
    b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
    if (!$("#view-properties").hidden && filter.saved) renderResults();
  });

  /* ---------- Images: tiny blurred preview first, sharp WebP fades in ---------- */
  const warmed = new Set();
  function warm(src) { if (!src || warmed.has(src)) return; warmed.add(src); const i = new Image(); i.decoding = "async"; i.src = src; }
  function blurUp(host, im, m) {
    if (m.lqip) host.style.backgroundImage = 'url("' + m.lqip + '")';
    host.classList.add("blur-up");
    const done = () => host.classList.add("is-loaded");
    if (im.complete && im.naturalWidth) done(); else { im.addEventListener("load", done); im.addEventListener("error", done); }
  }
  function fill(host, id, opts) {
    opts = opts || {};
    const m = img(id); if (!m) return host;
    const im = document.createElement("img");
    im.src = opts.full ? m.src : m.thumb; im.alt = opts.decorative ? "" : tr(m.alt);
    im.width = m.width; im.height = m.height; im.decoding = "async";
    im.loading = opts.eager ? "eager" : "lazy";
    if (opts.eager) im.setAttribute("fetchpriority", "high");
    if (!opts.full && m.thumb) im.srcset = m.thumb + " 900w, " + m.src + " " + m.width + "w";
    if (!opts.full) im.sizes = opts.sizes || "(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 420px";
    blurUp(host, im, m);
    host.prepend(im);
    return host;
  }
  const frame = (id, opts) => fill(el("div", "frame"), id, opts);
  $$("[data-img]").forEach((f) => fill(f, f.dataset.img, { eager: f.hasAttribute("data-eager"), full: true, decorative: true }));

  /* ---------- The navy info bar: Size | Price per sqm | Total, as on their posts ---------- */
  function infobar(l) {
    const cells = isLand(l)
      ? [["Size", area(l)], ["Price / sqm", money(perSqm(l))], ["Total price", price(l)]]
      : [["Built area", area(l)], ["Details", tr(l.facility)], ["Price", price(l)]];
    const bar = el("div", "infobar");
    bar.innerHTML = cells.map(([k, v], i) =>
      "<div" + (i === 2 ? ' class="price-cell"' : "") + "><b>" + esc(tr(k)) + "</b><span" + (v.charAt(0) === "$" ? ' dir="ltr"' : "") + ">" + esc(v) + "</span></div>").join("");
    return bar;
  }

  /* ---------- Cards ---------- */
  function card(l) {
    const c = el("article", "card");
    const a = el("a", "card-link"); a.href = "#" + l.slug; a.dataset.go = l.slug;
    const f = frame(l.coverId);
    f.appendChild(infobar(l));
    a.appendChild(f);
    const body = el("div", "card-body");
    body.appendChild(el("h3", "card-title", tr(l.title)));
    const meta = [tr(l.type)];
    if (l.zoning) meta.push(tr("Zoning") + " " + zone(l));
    if (isLand(l)) meta.push(tr(l.facility)); else if (l.land) meta.push(tr("Land") + " " + sqm(l.land));
    body.appendChild(el("p", "card-meta", meta.join(" · ")));
    a.appendChild(body);
    c.appendChild(a);
    c.appendChild(el("span", "deal-tag " + l.deal, dealLabel(l)));
    if (l.sample) c.appendChild(el("span", "sample-tag", tr("Sample")));
    c.appendChild(heart(l.slug));
    return c;
  }

  /* ---------- Home: latest + spotlight ---------- */
  function renderHome() {
    $("[data-latest]").replaceChildren(...LISTINGS.slice(0, 6).map(card));
    const l = bySlug("barbara-beach-land") || LISTINGS[0];
    const s = $("[data-spotlight]");
    s.innerHTML = "";
    const wrap = el("div", "shell band spot-grid");
    const media = el("div", "spot-media");
    const link = el("a"); link.href = "#" + l.slug; link.dataset.go = l.slug; link.setAttribute("aria-label", tr(l.title));
    const f = frame(l.coverId, { sizes: "(max-width: 900px) 100vw, 640px" }); link.appendChild(f); media.appendChild(link); media.appendChild(infobar(l));
    const copy = el("div", "spot-copy");
    copy.appendChild(el("span", "label", tr("Listing of the week")));
    const h = el("h2", "title"); h.id = "spot-title"; h.textContent = tr(l.title); copy.appendChild(h);
    copy.appendChild(el("p", "lead", tr(l.summary)));
    const ul = el("ul", "ticks"); l.features.slice(0, 8).forEach((t) => ul.appendChild(el("li", "", tr(t)))); copy.appendChild(ul);
    const act = el("div", "mini");
    const v = el("a", "btn white", tr("View the listing")); v.href = "#" + l.slug; v.dataset.go = l.slug;
    const b = el("button", "btn gold", tr("Book a viewing")); b.type = "button"; b.dataset.viewing = l.slug;
    act.append(v, b); copy.appendChild(act);
    wrap.append(media, copy); s.appendChild(wrap);
  }

  /* ---------- Filters (shared by the hero search and the Properties page) ---------- */
  const filter = { deal: "all", type: "all", region: "all", budget: "any", sort: "new", saved: false };
  const BUDGETS = {
    sale: [["any", "Any budget"], ["300000", "Up to $300,000"], ["500000", "Up to $500,000"], ["1000000", "Up to $1,000,000"]],
    rent: [["any", "Any budget"], ["1000", "Up to $1,000 / month"], ["2000", "Up to $2,000 / month"], ["5000", "Up to $5,000 / month"]],
    all: [["any", "Any budget"], ["300000", "Up to $300,000"], ["500000", "Up to $500,000"], ["1000000", "Up to $1,000,000"]]
  };
  const options = (pairs, keep) => pairs.map(([v, t]) => '<option value="' + v + '"' + (v === keep ? " selected" : "") + ">" + esc(tr(t)) + "</option>").join("");
  const typePairs = () => [["all", "All types"]].concat(TYPES.map((t) => [t, t]));
  const regionPairs = () => [["all", "All locations"]].concat(REGIONS.map((r) => [r, r]));

  function matches(l) {
    if (filter.saved) return saved.has(l.slug);
    if (filter.deal !== "all" && l.deal !== filter.deal) return false;
    if (filter.type !== "all" && l.type !== filter.type) return false;
    if (filter.region !== "all" && l.region !== filter.region) return false;
    if (filter.budget !== "any" && l.price > +filter.budget) return false;
    return true;
  }
  function renderFilters() {
    const f = $("[data-filters]");
    f.innerHTML =
      '<div class="seg" role="group" aria-label="' + esc(tr("Deal")) + '">' +
        [["all", "All"], ["sale", "Buy"], ["rent", "Rent"]].map(([v, t]) => '<button type="button" data-fdeal="' + v + '" aria-pressed="' + (filter.deal === v && !filter.saved) + '">' + esc(tr(t)) + "</button>").join("") +
      "</div>" +
      '<select class="fsel" id="f-type" aria-label="' + esc(tr("Property type")) + '">' + options(typePairs(), filter.type) + "</select>" +
      '<select class="fsel" id="f-region" aria-label="' + esc(tr("Location")) + '">' + options(regionPairs(), filter.region) + "</select>" +
      '<select class="fsel" id="f-budget" aria-label="' + esc(tr("Max budget")) + '">' + options(BUDGETS[filter.deal], filter.budget) + "</select>" +
      '<span class="spacer"></span>' +
      '<select class="fsel" id="f-sort" aria-label="' + esc(tr("Sort")) + '">' + options([["new", "Newest first"], ["low", "Price: low to high"], ["high", "Price: high to low"], ["sqm", "Price per sqm: low to high"], ["big", "Largest first"]], filter.sort) + "</select>" +
      '<button type="button" class="chip-saved" aria-pressed="' + filter.saved + '"></button>';
    $$("[data-fdeal]", f).forEach((b) => b.addEventListener("click", () => { filter.deal = b.dataset.fdeal; filter.budget = "any"; filter.saved = false; renderResults(); }));
    $("#f-type").addEventListener("change", (e) => { filter.type = e.target.value; filter.saved = false; renderResults(); });
    $("#f-region").addEventListener("change", (e) => { filter.region = e.target.value; filter.saved = false; renderResults(); });
    $("#f-budget").addEventListener("change", (e) => { filter.budget = e.target.value; renderResults(); });
    $("#f-sort").addEventListener("change", (e) => { filter.sort = e.target.value; renderResults(); });
    $(".chip-saved", f).addEventListener("click", () => { filter.saved = !filter.saved; renderResults(); });
  }
  function renderResults() {
    renderFilters();
    let list = LISTINGS.filter(matches);
    if (filter.sort === "low") list = list.slice().sort((a, b) => a.price - b.price);
    if (filter.sort === "high") list = list.slice().sort((a, b) => b.price - a.price);
    if (filter.sort === "sqm") list = list.slice().sort((a, b) => perSqm(a) - perSqm(b));
    if (filter.sort === "big") list = list.slice().sort((a, b) => b.area - a.area);
    const n = list.length;
    $("[data-count]").textContent = ar() ? (n + " " + (n === 1 ? "عقار" : "عقارات")) : (n + " " + (n === 1 ? "property" : "properties"));
    const box = $("[data-results]");
    box.replaceChildren(...list.map(card));
    if (!n) {
      const e = el("div", "empty");
      const rentOnly = !filter.saved && filter.deal === "rent";
      e.appendChild(el("h2", "title m", tr(filter.saved ? "No saved properties yet" : rentOnly ? "Rentals are shared on request" : "No matches right now")));
      e.appendChild(el("p", "muted", tr(filter.saved ? "Tap the heart on any listing to keep it here." : rentOnly ? "Tell us the area and your budget and we'll send you what is available." : "New listings come in every week. Tell us what you're after and we'll call you first.")));
      const b = el("button", "btn gold", tr(filter.saved ? "Browse properties" : "Ask us on WhatsApp")); b.type = "button";
      b.addEventListener("click", () => { if (filter.saved) { filter.saved = false; renderResults(); } else window.open(wa(tr(HELLO)), "_blank", "noopener"); });
      e.appendChild(b); box.appendChild(e);
    }
    syncSaved();
  }

  /* ---------- Hero search ---------- */
  const search = $("[data-search]");
  let sDeal = "sale";
  function renderSearch() {
    $$("[data-deal]", search).forEach((b) => b.setAttribute("aria-selected", b.dataset.deal === sDeal ? "true" : "false"));
    $("[data-type-options]").innerHTML = options(typePairs(), $("[data-type-options]").value || "all");
    $("[data-region-options]").innerHTML = options(regionPairs(), $("[data-region-options]").value || "all");
    $("[data-budget-options]").innerHTML = options(BUDGETS[sDeal === "list" ? "sale" : sDeal], "any");
    const label = $(".search .btn span"); label.textContent = tr(sDeal === "list" ? "Get started" : "Search");
  }
  $$("[data-deal]", search).forEach((b) => b.addEventListener("click", () => { sDeal = b.dataset.deal; renderSearch(); }));
  search.addEventListener("submit", (e) => {
    e.preventDefault();
    if (sDeal === "list") { go("list"); return; }
    Object.assign(filter, { deal: sDeal, type: search.elements.type.value, region: search.elements.region.value, budget: search.elements.budget.value, saved: false });
    go("properties");
  });

  /* ---------- Forms ---------- */
  const line = (k, v) => tr(k) + ": " + v;
  function pills(name, list, key, checked) {
    return '<div class="pills">' + list.map((t, i) => '<label><input type="radio" name="' + name + '" id="' + key + "-" + name + "-" + i + '" value="' + t + '"' + (i === (checked || 0) ? " checked" : "") + "><span>" + esc(tr(t)) + "</span></label>").join("") + "</div>";
  }
  function guard(f, send, msg, extra, okText) {
    send.addEventListener("click", (e) => {
      const F = f.elements, miss = [];
      if (!F.fullname.value.trim()) miss.push("your name");
      if (F.phone.value.replace(/\D/g, "").length < 7) miss.push("a phone number we can reach");
      (extra || []).forEach(([n, label]) => { if (!F[n].value.trim()) miss.push(label); });
      if (miss.length) {
        e.preventDefault();
        msg.textContent = ar() ? "أضف " + miss.map(tr).join(" و") + " لإرسال الطلب." : "Add " + miss.join(" and ") + " to send the request.";
        return;
      }
      msg.textContent = tr(okText);
    });
    f.addEventListener("submit", (e) => { e.preventDefault(); send.click(); });
  }
  function viewingForm(key) {
    const f = el("form", "form"); f.noValidate = true;
    f.innerHTML =
      '<div class="two">' +
        '<div class="field"><label for="' + key + '-name">' + esc(tr("Full name")) + '</label><input id="' + key + '-name" name="fullname" autocomplete="name"></div>' +
        '<div class="field"><label for="' + key + '-phone">' + esc(tr("Phone number")) + '</label><input id="' + key + '-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+961" dir="ltr"></div>' +
      "</div>" +
      '<div class="field"><label for="' + key + '-listing">' + esc(tr("Property")) + '</label><select id="' + key + '-listing" name="listing"><option value="">' + esc(tr("Not sure yet, call me with options")) + "</option>" +
        LISTINGS.map((l) => '<option value="' + l.slug + '">' + esc(tr(l.title)) + " · " + esc(price(l)) + "</option>").join("") + "</select></div>" +
      '<fieldset class="field"><legend>' + esc(tr("Preferred day")) + "</legend>" + pills("day", ["Weekday", "Saturday", "Sunday"], key) + "</fieldset>" +
      '<fieldset class="field"><legend>' + esc(tr("Preferred time")) + "</legend>" + pills("time", ["Morning", "Afternoon", "Evening"], key) + "</fieldset>" +
      '<p class="form-msg" role="status"></p>' +
      '<a class="btn gold" target="_blank" rel="noopener">' + esc(tr("Send on WhatsApp")) + "</a>";
    const F = f.elements, send = $("a.btn", f), msg = $(".form-msg", f);
    const text = () => {
      const l = bySlug(F.listing.value);
      return [tr("Hello, I'd like to book a viewing."), "",
        line("Name", F.fullname.value.trim()), line("Phone", F.phone.value.trim()),
        line("Property", l ? tr(l.title) + " (" + price(l) + ")" : tr("Not sure yet")),
        line("Preferred day", tr(f.querySelector("input[name=day]:checked").value)),
        line("Preferred time", tr(f.querySelector("input[name=time]:checked").value))].join("\n");
    };
    const sync = () => (send.href = wa(text()));
    f.addEventListener("input", sync); f.addEventListener("change", sync); sync();
    guard(f, send, msg, [], "WhatsApp opens with your request filled in. Press send there to confirm.");
    f.preselect = (slug) => { F.listing.value = slug || ""; msg.textContent = ""; sync(); };
    return f;
  }
  function listForm() {
    const f = el("form", "form"); f.noValidate = true;
    f.innerHTML =
      '<fieldset class="field"><legend>' + esc(tr("I want to")) + "</legend>" + pills("aim", ["Sell", "Rent it out"], "list") + "</fieldset>" +
      '<div class="two">' +
        '<div class="field"><label for="list-type">' + esc(tr("Property type")) + '</label><select id="list-type" name="ptype">' + options(["Land", "Villa", "Apartment", "Building", "Shop", "Other"].map((t) => [t, t]), "Land") + "</select></div>" +
        '<div class="field"><label for="list-where">' + esc(tr("Location")) + '</label><input id="list-where" name="where" placeholder="' + esc(tr("Town or area")) + '"></div>' +
      "</div>" +
      '<div class="two">' +
        '<div class="field"><label for="list-size">' + esc(tr("Size")) + '</label><input id="list-size" name="size" inputmode="numeric" placeholder="sqm" dir="ltr"></div>' +
        '<div class="field"><label for="list-price">' + esc(tr("Expected price")) + '</label><input id="list-price" name="expected" inputmode="numeric" placeholder="$" dir="ltr"></div>' +
      "</div>" +
      '<div class="two">' +
        '<div class="field"><label for="list-name">' + esc(tr("Full name")) + '</label><input id="list-name" name="fullname" autocomplete="name"></div>' +
        '<div class="field"><label for="list-phone">' + esc(tr("Phone number")) + '</label><input id="list-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+961" dir="ltr"></div>' +
      "</div>" +
      '<p class="form-msg" role="status"></p>' +
      '<a class="btn gold" target="_blank" rel="noopener">' + esc(tr("Send details on WhatsApp")) + "</a>";
    const F = f.elements, send = $("a.btn", f), msg = $(".form-msg", f);
    const text = () => {
      const aim = f.querySelector("input[name=aim]:checked").value;
      const size = F.size.value.trim().replace(/\s*(m²?|sqm)\s*$/i, "");
      return [tr(aim === "Sell" ? "Hello, I'd like to sell my property with you." : "Hello, I'd like to rent out my property with you."), "",
        line("Name", F.fullname.value.trim()), line("Phone", F.phone.value.trim()),
        line("Property type", tr(F.ptype.value)), line("Location", F.where.value.trim()),
        line("Size", size ? size + " " + unit() : tr("Not given")),
        line("Expected price", F.expected.value.trim() ? "$" + F.expected.value.trim().replace(/\$/g, "") : tr("Not given"))].join("\n");
    };
    const sync = () => (send.href = wa(text()));
    f.addEventListener("input", sync); f.addEventListener("change", sync); sync();
    guard(f, send, msg, [["where", "the location"]], "WhatsApp opens with your property details filled in. Press send there and we'll call you.");
    return f;
  }
  const sheet = $("#viewingSheet");
  let sheetForm = null;
  function renderForms() {
    $('[data-form-slot="contact"]').replaceChildren(viewingForm("contact"));
    sheetForm = viewingForm("sheet");
    $('[data-form-slot="sheet"]').replaceChildren(sheetForm);
    $("[data-list-slot]").replaceChildren(listForm());
  }
  function openViewing(slug) {
    sheetForm.preselect(slug);
    if (sheet.showModal) sheet.showModal(); else sheet.setAttribute("open", "");
    setTimeout(() => sheetForm.elements.fullname.focus(), 30);
  }
  const closeViewing = () => (sheet.close ? sheet.close() : sheet.removeAttribute("open"));
  $("[data-close]", sheet).addEventListener("click", closeViewing);
  sheet.addEventListener("click", (e) => { if (e.target === sheet) closeViewing(); });
  document.addEventListener("click", (e) => { const t = e.target.closest("[data-viewing]"); if (t) openViewing(t.dataset.viewing); });

  /* ---------- Contact + footer ---------- */
  async function copy(text, btn) {
    try { await navigator.clipboard.writeText(text); btn.textContent = tr("Copied"); }
    catch (e) { const t = $("[data-phone]"); const r = document.createRange(); r.selectNodeContents(t); const s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = tr("Selected"); }
    setTimeout(() => (btn.textContent = tr("Copy number")), 1600);
  }
  function renderContact() {
    $$("[data-year]").forEach((n) => (n.textContent = new Date().getFullYear()));
    $$("[data-wa-general]").forEach((a) => (a.href = wa(tr(HELLO))));
    const p = $("[data-phone]"); p.textContent = C.phone.display; p.dir = "ltr";
    const acts = $("[data-phone-actions]"); acts.replaceChildren();
    const w = el("a", "btn gold small", tr("WhatsApp")); w.href = wa(tr(HELLO)); w.target = "_blank"; w.rel = "noopener";
    const c = el("button", "btn line small", tr("Copy number")); c.type = "button"; c.addEventListener("click", () => copy(C.phone.display, c));
    acts.append(w, c);
    const so = $("[data-socials]"); so.replaceChildren();
    C.instagram.forEach((i) => { const li = el("li"); const a = el("a", "", "@" + i.handle); a.href = i.url; a.target = "_blank"; a.rel = "noopener"; li.append(a, el("span", "", "Instagram")); so.appendChild(li); });
    if (C.facebook) { const li = el("li"); const fb = el("a", "", "Vesta Properties"); fb.href = C.facebook; fb.target = "_blank"; fb.rel = "noopener"; li.append(fb, el("span", "", "Facebook")); so.appendChild(li); }
    const foot = $("[data-foot-contact]"); foot.replaceChildren();
    const fp = el("a", "", C.phone.display); fp.dir = "ltr"; fp.href = wa(tr(HELLO)); fp.target = "_blank"; fp.rel = "noopener"; foot.appendChild(fp);
    C.instagram.forEach((i) => { const a = el("a", "", "@" + i.handle); a.href = i.url; a.target = "_blank"; a.rel = "noopener"; foot.appendChild(a); });
  }

  /* ---------- Listing page ---------- */
  let shots = [], lbTitle = "";
  const PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></svg>';
  function plotSVG(l) {
    const [cov, tot] = l.zoning, foot = Math.round(l.area * cov / 100), built = Math.round(l.area * tot / 100);
    const s = Math.sqrt(cov / 100);
    const W = 260, inner = Math.round(W * s);
    return '<svg viewBox="0 0 300 300" role="img" aria-label="' + esc(tr("Plot at a glance")) + '">' +
      '<rect x="20" y="20" width="' + W + '" height="' + W + '" rx="6" fill="#e9eedf" stroke="#8aa07a" stroke-width="2" stroke-dasharray="7 5"/>' +
      '<rect x="' + (150 - inner / 2) + '" y="' + (150 - inner / 2) + '" width="' + inner + '" height="' + inner + '" rx="4" fill="#0e2243" stroke="#c9a24b" stroke-width="3"/>' +
      '<text x="150" y="155" text-anchor="middle" fill="#e9d59a" style="font:600 15px var(--body)">' + cov + "%</text>" +
      '<text x="150" y="292" text-anchor="middle" fill="#55704b" style="font:500 13px var(--body)">' + esc(sqm(l.area)) + "</text>" +
      "</svg>" +
      "<dl>" +
        "<div><dt>" + esc(tr("Plot size")) + "</dt><dd>" + esc(sqm(l.area)) + "</dd></div>" +
        '<div><dt><i class="key" style="background:#0e2243"></i>' + esc(tr("Ground footprint")) + " (" + cov + "%)</dt><dd>" + esc(tr("up to")) + " " + esc(sqm(foot)) + "</dd></div>" +
        "<div><dt>" + esc(tr("Total built area")) + " (" + tot + "%)</dt><dd>" + esc(tr("up to")) + " " + esc(sqm(built)) + "</dd></div>" +
        "<div><dt>" + esc(tr("Price per sqm")) + '</dt><dd dir="ltr">' + esc(money(perSqm(l))) + "</dd></div>" +
      "</dl>";
  }
  function renderListing(l) {
    shots = (l.galleryIds || []).map(img).filter(Boolean);
    lbTitle = tr(l.title);
    const mo = el("div", "mosaic" + (shots.length === 1 ? " one" : shots.length === 2 ? " two" : ""));
    shots.slice(0, 3).forEach((m, i) => {
      const b = el("button"); b.type = "button"; b.setAttribute("aria-label", tr("Open photo") + " " + (i + 1));
      fill(b, l.galleryIds[i], { eager: i === 0, full: i === 0, sizes: "(max-width: 700px) 100vw, 420px" });
      b.addEventListener("click", () => openLb(i));
      if (i === 0 && shots.length > 1) b.appendChild(el("span", "mosaic-count", ar() ? shots.length + " صور" : shots.length + " photos"));
      mo.appendChild(b);
    });
    if (isLand(l)) {
      // Land: the plot map beside a navy stats panel, as on their posts
      mo.className = "mosaic land";
      const panel = el("div", "land-panel");
      panel.innerHTML = '<svg class="land-mark" aria-hidden="true"><use href="#mark"/></svg>' +
        "<b>" + esc(area(l)) + "</b><span>" + esc(tr("Plot size")) + "</span>" +
        '<b dir="ltr">' + esc(money(perSqm(l))) + "</b><span>" + esc(tr("Price per sqm")) + "</span>" +
        (l.zoning ? '<b dir="ltr">' + zone(l) + "</b><span>" + esc(tr("Zoning")) + "</span>" : "<b>" + l.buildRatio + "%</b><span>" + esc(tr("Building ratio")) + "</span>");
      mo.appendChild(panel);
    }
    $("[data-mosaic]").replaceChildren(mo);

    const box = $("[data-listing]"); box.replaceChildren();
    const main = el("div", "listing-main");
    const head = el("div", "listing-head");
    const where = el("p", "where"); where.innerHTML = PIN + "<span>" + esc(tr(l.location)) + ", " + esc(tr(l.region)) + "</span>";
    head.appendChild(where);
    head.appendChild(el("h1", "title xl", tr(l.title)));
    main.appendChild(head);
    main.appendChild(infobar(l));
    const facts = el("div", "facts");
    const F = [[area(l), isLand(l) ? "Plot size" : "Built area"]];
    if (l.land) F.push([sqm(l.land), "Land"]);
    if (l.beds) F.push([String(l.beds), "Bedrooms"]);
    if (l.zoning) F.push([zone(l), "Zoning"]);
    if (l.deal === "sale") F.push([money(perSqm(l)), "Per sqm"]);
    else F.push([tr("Monthly"), "Payment"]);
    if (F.length < 4) F.push([tr(l.type), "Type"]);
    F.forEach(([v, k]) => { const d = el("div"); d.append(el("b", "", v), el("span", "", tr(k))); facts.appendChild(d); });
    main.appendChild(facts);
    main.appendChild(el("p", "desc", tr(l.description)));
    if (l.zoning) {
      main.appendChild(el("h2", "feat-title", tr("Plot at a glance")));
      const p = el("div", "plot"); p.innerHTML = plotSVG(l); main.appendChild(p);
    }
    main.appendChild(el("h2", "feat-title", tr("What it offers")));
    const ul = el("ul", "ticks"); l.features.forEach((t) => ul.appendChild(el("li", "", tr(t)))); main.appendChild(ul);
    main.appendChild(el("p", "note", tr(isLand(l) ? "Figures are from Vesta's post. The map is an illustration for this demo: the plot's own photos and drone footage replace it."
      : l.stock ? "Figures are from Vesta's post. The photos are placeholders for this demo: the property's own photos replace them." : "Figures are from Vesta's post.")));
    box.appendChild(main);

    const side = el("aside", "side");
    const pr = el("p", "side-price"); pr.dir = "ltr";
    pr.innerHTML = esc(money(l.price)) + (l.deal === "rent" ? " <small>/ " + esc(tr("month")) + "</small>" : "");
    side.appendChild(pr);
    if (isLand(l)) side.appendChild(el("p", "side-per", money(perSqm(l)) + " / " + unit()));
    side.appendChild(el("p", "side-sub", dealLabel(l) + (l.negotiable ? " · " + tr("Price negotiable") : "") + " · " + tr(l.location) + (ar() ? "، " : ", ") + tr(l.region)));
    const b = el("button", "btn gold", tr("Book a viewing")); b.type = "button"; b.dataset.viewing = l.slug;
    const w = el("a", "btn line", tr("Ask on WhatsApp")); w.target = "_blank"; w.rel = "noopener";
    w.href = wa((ar() ? "مرحبًا، أود الاستفسار عن: " : "Hello, I'm interested in: ") + tr(l.title) + " (" + price(l) + ")");
    side.append(b, w, el("div", "rule"));
    const ag = el("div", "agent");
    ag.innerHTML = '<span class="agent-mark"><svg aria-hidden="true"><use href="#mark"/></svg></span><div><b>Vesta Properties</b><span>' + esc(tr("Real estate consultancy")) + ' · <span dir="ltr">' + esc(C.phone.display) + "</span></span></div>";
    side.appendChild(ag);
    box.appendChild(side);

    const near = (o) => (o.region === l.region ? 2 : 0) + (o.type === l.type ? 1 : 0);
    const others = LISTINGS.filter((o) => o.slug !== l.slug).sort((a, b2) => near(b2) - near(a)).slice(0, 3);
    $("[data-similar]").replaceChildren(...others.map(card));
    shots.forEach((m) => warm(m.src));
    syncSaved();
  }

  /* ---------- Lightbox ---------- */
  const lb = $(".lightbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb);
  let lbI = 0, lastFocus = null;
  function show() {
    const m = shots[lbI];
    lbImg.src = m.thumb; lbImg.alt = tr(m.alt);
    const full = new Image(); full.onload = () => { if (shots[lbI] === m) lbImg.src = m.src; }; full.src = m.src;
    lbCap.textContent = lbTitle + "   " + (lbI + 1) + " / " + shots.length;
    [1, -1].forEach((d) => warm(shots[(lbI + d + shots.length) % shots.length].src));
  }
  function openLb(i) { if (!shots.length) return; lastFocus = document.activeElement; lbI = i; show(); lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false"); document.body.classList.add("lock"); $("[data-lb-close]", lb).focus(); }
  function closeLb() { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); document.body.classList.remove("lock"); if (lastFocus) lastFocus.focus(); }
  const step = (d) => { lbI = (lbI + d + shots.length) % shots.length; show(); };
  $("[data-lb-close]", lb).addEventListener("click", closeLb);
  $("[data-lb-prev]", lb).addEventListener("click", () => step(-1));
  $("[data-lb-next]", lb).addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowRight") step(ar() ? -1 : 1);
    if (e.key === "ArrowLeft") step(ar() ? 1 : -1);
  });
  let tx = null;
  lb.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); tx = null; });

  /* ---------- Map: the coast from Jbeil to Batroun (schematic). Bsharri listings sit off the map to the east. ---------- */
  const MAP = { w: 600, h: 530, lon0: 35.585, lon1: 35.775, lat0: 34.150, lat1: 34.290 };
  const px = ([lat, lon]) => [((lon - MAP.lon0) / (MAP.lon1 - MAP.lon0)) * MAP.w, ((MAP.lat1 - lat) / (MAP.lat1 - MAP.lat0)) * MAP.h];
  const onMap = (l) => l.pin && l.pin[1] < MAP.lon1 && l.pin[1] > MAP.lon0 && l.pin[0] < MAP.lat1 && l.pin[0] > MAP.lat0;
  const COAST = [[34.150, 35.637], [34.165, 35.636], [34.180, 35.633], [34.192, 35.635], [34.205, 35.641], [34.217, 35.647], [34.228, 35.651], [34.240, 35.654], [34.250, 35.653], [34.257, 35.649], [34.264, 35.656], [34.275, 35.663], [34.290, 35.672]];
  function renderMap() {
    const pts = COAST.map(px);
    const coast = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
    const sea = coast + " L0 0 L0 " + MAP.h + " Z";
    const hills = [70, 150, 240, 330].map((d, k) => '<path d="' + pts.map((p, i) => (i ? "L" : "M") + (p[0] + d + (i % 3) * 10).toFixed(1) + " " + (p[1] + d * 0.1).toFixed(1)).join(" ") + '" fill="none" stroke="#0e2243" stroke-opacity="' + (0.09 - k * 0.015) + '" stroke-width="1.3"/>').join("");
    const zoneName = (name, lat, lon) => { const [x, y] = px([lat, lon]); return '<text x="' + x + '" y="' + y + '" class="area-label">' + esc(tr(name)) + "</text>"; };
    const pins = LISTINGS.filter(onMap).map((l) => {
      const [x, y] = px(l.pin);
      const fillc = isLand(l) ? "#c9a24b" : "#0e2243";
      return '<a href="#' + l.slug + '" data-go="' + l.slug + '" class="pin" aria-label="' + esc(tr(l.title)) + '">' +
        '<g class="dot"><circle cx="' + x + '" cy="' + y + '" r="10" fill="' + fillc + '" stroke="#fff" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="3" fill="#fff"/></g>' +
        (l.mapLabel === false ? "" : '<text x="' + (x + 15) + '" y="' + (y + 5) + '" class="pin-label">' + esc(tr(l.location)) + "</text>") + "</a>";
    }).join("");
    const far = [...new Set(LISTINGS.filter((l) => l.pin && !onMap(l)).map((l) => tr(l.location)))];
    $("[data-map]").innerHTML =
      '<svg viewBox="0 0 ' + MAP.w + " " + MAP.h + '" direction="ltr" role="img" aria-label="' + esc(tr("Where we work")) + '">' +
      '<rect width="' + MAP.w + '" height="' + MAP.h + '" fill="#f6f3ea"/>' + hills +
      zoneName("Batroun", 34.2835, 35.724) + zoneName("Jbeil", 34.158, 35.712) +
      '<path d="' + sea + '" fill="#123a6b"/><path d="' + coast + '" fill="none" stroke="#e9d59a" stroke-opacity=".9" stroke-width="2"/>' +
      '<text x="24" y="60" class="sea-name">' + esc(tr("Mediterranean")) + "</text>" + pins +
      (far.length ? '<text x="' + (MAP.w - 14) + '" y="' + 392 + '" text-anchor="end" class="edge-note">' + esc(far.join(" · ")) + " →</text>" : "") + "</svg>";
    const lg = $("[data-map-legend]"); lg.replaceChildren();
    LISTINGS.forEach((l) => {
      const li = el("li"); li.appendChild(el("i", "key " + (isLand(l) ? "land" : "")));
      const a = el("a", "", tr(l.title)); a.href = "#" + l.slug; a.dataset.go = l.slug; li.appendChild(a);
      const sm = el("small", "", price(l)); sm.dir = "ltr"; li.appendChild(sm);
      lg.appendChild(li);
    });
  }

  /* ---------- Routing: bare #tokens ---------- */
  const VIEWS = { home: "Home", properties: "Properties", about: "About us", contact: "Contact us" };
  let current = "home";
  function go(t) { if (location.hash.replace("#", "") === t) route(t); else location.hash = t; }
  function route(token, keepScroll) {
    token = (token || "").replace(/^#/, "") || "home";
    current = token;
    const l = bySlug(token);
    if (token === "saved") filter.saved = true;
    if (token === "buy" || token === "rent") Object.assign(filter, { deal: token === "buy" ? "sale" : "rent", type: "all", region: "all", budget: "any", saved: false });
    const view = l ? "listing" : ["saved", "buy", "rent"].includes(token) ? "properties" : token === "list" ? "home" : (VIEWS[token] ? token : "home");
    $$(".view").forEach((v) => (v.hidden = v.id !== "view-" + view));
    const tab = l ? "properties" : view;
    $$("[data-tab]").forEach((a) => (a.dataset.tab === tab ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    document.body.classList.toggle("on-home", view === "home");
    if (l) renderListing(l);
    if (view === "properties") renderResults();
    const name = "Vesta Properties";
    document.title = l ? tr(l.title) + " | " + name : view === "home" ? name : tr(VIEWS[view]) + " | " + name;
    if (!keepScroll) {
      if (token === "list") requestAnimationFrame(() => $("#list").scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }));
      else window.scrollTo(0, 0);
    }
    syncHeader(); syncFab();
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-go]"); if (!a) return;
    e.preventDefault();
    const t = a.dataset.go;
    if (t === "properties") { filter.saved = false; }
    go(t);
  });
  window.addEventListener("hashchange", () => route(location.hash));

  /* ---------- Language ---------- */
  const toggle = $("[data-lang-toggle]");
  function renderAll() {
    renderContact(); renderHome(); renderSearch(); renderForms(); renderMap();
    I18N.apply();
    toggle.textContent = ar() ? "English" : "عربي";
    toggle.lang = ar() ? "en" : "ar";
    toggle.setAttribute("aria-label", ar() ? "Switch to English" : "التبديل إلى العربية");
    syncSaved();
  }
  toggle.addEventListener("click", () => { I18N.set(ar() ? "en" : "ar"); renderAll(); route(current, true); });

  /* ---------- Header over the hero, floating WhatsApp ---------- */
  const header = $(".site-header"), hero = $(".hero");
  function syncHeader() {
    const onHome = !$("#view-home").hidden;
    const atHero = onHome && window.scrollY < hero.offsetHeight - 90;
    document.body.classList.toggle("at-hero", atHero);
    header.classList.toggle("is-scrolled", window.scrollY > 8 && !atHero);
  }
  window.addEventListener("scroll", syncHeader, { passive: true });
  window.addEventListener("resize", syncHeader);
  const fab = $(".fab"), blocking = new Set();
  function syncFab() { fab.classList.toggle("is-hidden", [...blocking].some((n) => n.offsetParent !== null)); }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? blocking.add(en.target) : blocking.delete(en.target)));
      syncFab();
    }, { threshold: 0.08 });
    $$(".hero, .list-band, .form-card, .side, .site-footer").forEach((n) => io.observe(n));
  }

  renderAll();
  route(location.hash);

  /* ---------- Opening intro: once per visit, tap to skip ---------- */
  (function intro() {
    const box = $("#intro"), root = document.documentElement;
    if (!root.classList.contains("show-intro")) { box.remove(); return; }
    try { sessionStorage.setItem("vp-intro", "1"); } catch (e) {}
    let gone = false;
    const end = () => { if (gone) return; gone = true; box.remove(); root.classList.remove("show-intro"); };
    box.addEventListener("animationend", (e) => { if (e.animationName === "introLift") end(); });
    box.addEventListener("click", () => {
      box.classList.add("is-leaving");
      $$(".hero-inner > *").forEach((n) => (n.style.animationDelay = "0.35s"));
    });
    setTimeout(end, 4500);
  })();

  window.addEventListener("load", () => {
    const run = () => Object.values(MEDIA).forEach((m) => warm(m.thumb));
    "requestIdleCallback" in window ? requestIdleCallback(run, { timeout: 2500 }) : setTimeout(run, 1200);
  });
}
