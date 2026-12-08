/* Hakaya — renderer */
(function () {
  "use strict";
  var C = window.CONFIG || {};
  var LANG_KEY = C.storageKey || "hakaya-lang";
  var lang = localStorage.getItem(LANG_KEY) || C.defaultLang || "ar";
  var data = null;
  var page = document.body.getAttribute("data-page") || "home";

  /* ---------------- icons ---------------- */
  var I = {
    bowl: '<path d="M3 10h18a9 9 0 0 1-9 9 9 9 0 0 1-9-9Z"/><path d="M10 19h4"/><path d="M9 6c0-1.5 1-2 1-3M14 6c0-1.5 1-2 1-3"/>',
    egg: '<path d="M12 3c3 0 5.5 4 5.5 8a5.5 5.5 0 0 1-11 0C6.5 7 9 3 12 3Z"/><circle cx="12" cy="12" r="2"/>',
    leaf: '<path d="M4 20c0-8 6-13 16-13 0 9-6 13-13 13"/><path d="M8 16c2-3 5-5 8-6"/>',
    flame: '<path d="M12 3c3 4 5 6 5 9a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1 0 1-2 1-8Z"/>',
    cheese: '<path d="M4 13h16v1a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z"/><path d="M6 13c0-3 2.5-5 6-5s6 2 6 5"/>',
    burger: '<path d="M4 10a8 8 0 0 1 16 0Z"/><path d="M4 13h16M4 16h16"/><path d="M4 19h16"/>',
    fish: '<path d="M3 12c4-4 9-4 13 0-4 4-9 4-13 0Z"/><path d="M16 12l5-3v6l-5-3Z"/><circle cx="7" cy="11" r=".8"/>',
    cake: '<path d="M4 20v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6Z"/><path d="M12 12V8M12 5v1"/>',
    cup: '<path d="M4 6h11v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z"/><path d="M15 8h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M3 20h13"/>',
    glass: '<path d="M7 4h10l-1.5 14a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2Z"/><path d="M7.5 9h9"/>',
    table: '<path d="M3 10h18"/><path d="M6 10v9M18 10v9"/><path d="M4 19h16"/><path d="M8 7h8"/>',
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
    phone: '<path d="M5 4h3l2 5-2.5 1.5a12 12 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    wa: '<path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z"/><path d="M9 8.5c0 3 2.5 5.5 5.5 5.5.8 0 1.2-.7 1.2-1.2l-1.8-.9-.9.9c-1.2-.4-2.3-1.5-2.7-2.7l.9-.9-.9-1.8c-.5 0-1.3.4-1.3 1.1Z"/>',
    ig: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.5"/><circle cx="16.7" cy="7.3" r=".9"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M5 13l4 4L19 7"/>'
  };
  function ic(name, cls) {
    return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[name] || I.bowl) + "</svg>";
  }

  /* ---------------- helpers ---------------- */
  function t(path) {
    var parts = path.split("."), v = data;
    for (var i = 0; i < parts.length; i++) { if (v == null) return ""; v = v[parts[i]]; }
    return v == null ? "" : v;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function waLink(text) { return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text); }
  var PAGES = ["index", "menu", "about", "reserve", "gallery", "contact"];
  var NAVKEY = { index: "home", menu: "menu", about: "about", reserve: "reserve", gallery: "gallery", contact: "contact" };
  function pageHref(p) { return p === "index" ? "index.html" : p + ".html"; }

  /* ---------------- chrome ---------------- */
  function renderChrome() {
    var navKeys = ["home", "menu", "about", "reserve", "gallery", "contact"];
    var navHtml = navKeys.map(function (k) {
      var p = k === "home" ? "index" : k;
      var cur = NAVKEY[page] === k ? ' aria-current="page"' : "";
      return '<a href="' + pageHref(p) + '"' + cur + ">" + esc(t("nav." + k)) + "</a>";
    }).join("");

    var head = document.getElementById("site-header");
    if (head) {
      head.innerHTML =
        '<div class="topline"><div class="wrap">' +
          '<span>' + ic("clock", "i-inline") + esc(t("top.hours")) + "</span>" +
          '<span class="sep">•</span>' +
          '<span>' + esc(t("top.note")) + "</span>" +
          '<span class="sep">•</span>' +
          '<a class="num phn" href="tel:' + (C.phone || "").replace(/\s/g, "") + '">' + esc(C.phone || "") + "</a>" +
        "</div></div>" +
        '<div class="masthead"><div class="wrap">' +
          '<div class="mast-side">' + esc(t("top.note")) + "</div>" +
          '<a class="logo" href="index.html"><span class="name">' + esc(t("brand.name")) + "<small>" + esc(t("brand.nameAr")) + "</small></span></a>" +
          '<div class="mast-side end"><button class="lang-sw" type="button" id="langBtn">' + (lang === "ar" ? "English" : "العربية") + "</button></div>" +
        "</div></div>" +
        '<nav class="nav" aria-label="Main"><div class="wrap">' + navHtml +
          '<a class="cta" href="' + waLink(t("js.waIntro")) + '" target="_blank" rel="noopener">' + esc(t("cta.wa")) + "</a>" +
        "</div></nav>";
      var lb = document.getElementById("langBtn");
      if (lb) lb.addEventListener("click", toggleLang);
    }

    var foot = document.getElementById("site-footer");
    if (foot) {
      foot.innerHTML =
        '<div class="wrap"><div class="cols">' +
          '<div><span class="logo"><span class="name">' + esc(t("brand.name")) + "<small>" + esc(t("brand.nameAr")) + "</small></span></span>" +
            '<p style="margin-top:14px;max-width:34ch;font-size:14px">' + esc(t("foot.about")) + "</p>" +
            '<p style="margin-top:16px"><span class="demo-tag">' + esc(t("foot.demo")) + "</span></p></div>" +
          "<div><h4>" + esc(t("foot.linksH")) + '</h4><div class="foot-links">' +
            navKeys.map(function (k) { return '<a href="' + pageHref(k === "home" ? "index" : k) + '">' + esc(t("nav." + k)) + "</a>"; }).join("") +
            '<a href="case-study.html">' + (lang === "ar" ? "دراسة الحالة" : "Case study") + "</a>" +
          "</div></div>" +
          "<div><h4>" + esc(t("foot.contactH")) + '</h4><div class="foot-links">' +
            '<a class="num phn" href="tel:' + (C.phone || "").replace(/\s/g, "") + '">' + esc(C.phone || "") + "</a>" +
            '<a href="' + waLink(t("js.waIntro")) + '" target="_blank" rel="noopener">WhatsApp</a>' +
            '<a href="reserve.html">' + esc(t("cta.book")) + "</a>" +
          "</div></div>" +
          "<div><h4>" + (lang === "ar" ? "العنوان والمواعيد" : "Location &amp; hours") + '</h4><div class="foot-links">' +
            '<span style="opacity:.75">' + esc(t("contact.addr")) + "</span>" +
            '<span style="opacity:.75">' + esc(t("top.hours")) + "</span>" +
          "</div></div>" +
        "</div>" +
        '<div class="base"><span>© ' + new Date().getFullYear() + " " + esc(t("brand.nameAr")) + " — " + esc(t("foot.rights")) + '</span><span>' + esc(t("foot.demo")) + "</span></div></div>";
    }
  }

  function toggleLang() {
    lang = lang === "ar" ? "en" : "ar";
    localStorage.setItem(LANG_KEY, lang);
    load();
  }

  /* ---------------- shared blocks ---------------- */
  function reserveBlock(idPrefix) {
    var slots = (t("reserve.slots") || []).map(function (s) { return "<option>" + esc(s) + "</option>"; }).join("");
    var areas = (t("reserve.areas") || []).map(function (s) { return "<option>" + esc(s) + "</option>"; }).join("");
    var today = new Date().toISOString().slice(0, 10);
    return '<div class="reserve"><div>' +
      '<span class="eyebrow" style="font-size:12px;letter-spacing:3px;color:#F6C98B">' + esc(t("home.reserveKicker")) + "</span>" +
      "<h2 style=\"margin-top:12px\">" + esc(t("home.reserveH")) + "</h2>" +
      "<p>" + esc(t("home.reserveP")) + "</p>" +
      '<ul style="margin-top:22px;display:grid;gap:10px;font-size:14.5px;color:#FBE7D3">' +
        '<li>' + ic("check", "i-inline") + " " + esc((t("reserve.policy") || [])[0] || "") + "</li>" +
        '<li>' + ic("check", "i-inline") + " " + esc((t("reserve.policy") || [])[1] || "") + "</li>" +
      "</ul></div>" +
      '<form class="reserve-form" id="' + idPrefix + 'Form" novalidate>' +
        '<h3 style="font-size:17px;margin-bottom:16px">' + esc(t("reserve.formH")) + "</h3>" +
        '<div class="f-field"><label for="' + idPrefix + 'Name">' + esc(t("reserve.name")) + "</label>" +
          '<input id="' + idPrefix + 'Name" name="name" type="text" placeholder="' + esc(t("reserve.namePh")) + '"></div>' +
        '<div class="f-row">' +
          '<div class="f-field"><label for="' + idPrefix + 'Date">' + esc(t("reserve.date")) + '</label>' +
            '<input id="' + idPrefix + 'Date" name="date" type="date" min="' + today + '" value="' + today + '"></div>' +
          '<div class="f-field"><label for="' + idPrefix + 'Time">' + esc(t("reserve.time")) + '</label>' +
            '<select id="' + idPrefix + 'Time" name="time">' + slots + "</select></div>" +
        "</div>" +
        '<div class="f-row">' +
          '<div class="f-field"><label for="' + idPrefix + 'Guests">' + esc(t("reserve.guests")) + '</label>' +
            '<select id="' + idPrefix + 'Guests" name="guests">' + [1,2,3,4,5,6,7,8,9,10].map(function (n) { return "<option>" + n + "</option>"; }).join("") + "</select></div>" +
          '<div class="f-field"><label for="' + idPrefix + 'Area">' + esc(t("reserve.area")) + '</label>' +
            '<select id="' + idPrefix + 'Area" name="area">' + areas + "</select></div>" +
        "</div>" +
        '<div class="f-field"><label for="' + idPrefix + 'Note">' + esc(t("reserve.note")) + '</label>' +
          '<input id="' + idPrefix + 'Note" name="note" type="text" placeholder="' + esc(t("reserve.notePh")) + '"></div>' +
        '<p class="sum" id="' + idPrefix + 'Sum"></p>' +
        '<button class="btn btn-terra" type="submit" style="width:100%">' + esc(t("cta.send")) + "</button>" +
        '<p id="' + idPrefix + 'Err" style="color:#93371F;font-size:13px;margin-top:10px;display:none"></p>' +
      "</form></div>";
  }

  function wireReserve(idPrefix) {
    var form = document.getElementById(idPrefix + "Form");
    if (!form) return;
    var sum = document.getElementById(idPrefix + "Sum");
    var err = document.getElementById(idPrefix + "Err");
    function guestUnit(n) { return n === 1 ? t("js.guestsOne") : t("js.guestsMany"); }
    function fmtDate(v) {
      if (!v) return "";
      var d = new Date(v + "T12:00:00");
      try { return d.toLocaleDateString(lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { weekday: "short", day: "numeric", month: "long" }); }
      catch (e) { return v; }
    }
    function build() {
      var name = form.name.value.trim();
      var date = form.date.value;
      var time = form.time.value;
      var guests = form.guests.value;
      var area = form.area.value;
      var note = form.note.value.trim();
      var s = t("js.summaryTpl")
        .replace("{name}", name || (lang === "ar" ? "…" : "…"))
        .replace("{date}", fmtDate(date))
        .replace("{time}", time)
        .replace("{guests}", guests)
        .replace("{unit}", guestUnit(Number(guests)))
        .replace("{area}", area);
      if (note) s += "\n" + t("js.noteTpl").replace("{note}", note);
      sum.textContent = t("reserve.summary") + "\n" + s;
      sum.style.whiteSpace = "pre-line";
      return s;
    }
    form.addEventListener("input", build);
    form.addEventListener("change", build);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var date = form.date.value;
      if (!name || !date) { err.textContent = t("js.required"); err.style.display = "block"; form.name.focus(); return; }
      err.style.display = "none";
      var msg = t("js.waIntro") + "\n" + build();
      window.open(waLink(msg), "_blank", "noopener");
    });
    build();
  }

  /* ---------------- page renderers ---------------- */
  var R = {};

  R.home = function () {
    var preview = (t("menu.items") || []).slice(0, 6);
    var qs = t("home.quotes") || [];
    var gal = (t("gallery.items") || []).slice(0, 3);
    return '' +
      '<section class="hero"><div class="wrap">' +
        "<div>" +
          '<span class="eyebrow">' + esc(t("home.eyebrow")) + "</span>" +
          "<h1>" + t("home.h1") + "</h1>" +
          "<p>" + esc(t("home.lead")) + "</p>" +
          '<div class="hero-actions">' +
            '<a class="btn btn-solid" href="menu.html">' + esc(t("cta.menu")) + "</a>" +
            '<a class="btn btn-line" href="reserve.html">' + esc(t("cta.book")) + "</a>" +
          "</div>" +
        "</div>" +
        '<div class="hero-art"><span class="ring"></span><span class="ring b"></span>' +
          '<svg viewBox="0 0 200 200" fill="none" stroke="#FDF3E6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<circle cx="100" cy="100" r="78" stroke-opacity=".3"/>' +
            '<path d="M56 88h62v14a24 24 0 0 1-24 24H80a24 24 0 0 1-24-24Z" stroke-opacity=".95"/>' +
            '<path d="M118 93h9a13 13 0 0 1 0 26h-9" stroke-opacity=".8"/>' +
            '<path d="M44 142h96" stroke-opacity=".75"/>' +
            '<path d="M78 70c0-9 7-11 7-20M100 70c0-9 7-11 7-20" stroke-opacity=".55"/>' +
          "</svg></div>" +
      "</div></section>" +
      '<div class="trustbar"><div class="wrap">' + (t("home.trust") || []).map(function (x, i) {
        var tic = ["leaf", "clock", "wa"][i] || "check";
        return '<div><span class="ti">' + ic(tic) + "</span><span><b>" + esc(x.t) + "</b><small>" + esc(x.d) + "</small></span></div>";
      }).join("") + "</div></div>" +

      '<section class="section"><div class="wrap split">' +
        '<div class="art">' + bigArt() + "</div>" +
        "<div>" +
          '<span class="kicker" style="font-size:12px;letter-spacing:3px;text-transform:uppercase;color:var(--terra);font-weight:600">' + esc(t("home.introKicker")) + "</span>" +
          '<h2 style="margin-top:12px">' + esc(t("home.introH")) + "</h2>" +
          "<p>" + esc(t("home.introP")) + "</p><p>" + esc(t("home.introP2")) + "</p>" +
          '<ul class="notes">' + (t("home.notes") || []).map(function (n) {
            return "<li>" + ic("check") + "<span>" + esc(n) + "</span></li>";
          }).join("") + "</ul>" +
        "</div>" +
      "</div></section>" +

      '<section class="section paper"><div class="wrap">' +
        '<div class="head"><span class="kicker">' + esc(t("home.menuKicker")) + "</span><h2>" + esc(t("home.menuH")) + "</h2><p>" + esc(t("home.menuP")) + "</p></div>" +
        '<div class="menu-grid">' + preview.map(dishHtml).join("") + "</div>" +
        '<div style="text-align:center;margin-top:34px"><a class="btn btn-dark" href="menu.html">' + esc(t("cta.all")) + " " + ic("arrow", "i-inline arrow-i") + "</a></div>" +
      "</div></section>" +

      '<section class="section"><div class="wrap">' +
        '<div class="head"><span class="kicker">' + esc(t("home.galKicker")) + "</span><h2>" + esc(t("home.galH")) + "</h2><p>" + esc(t("home.galP")) + "</p></div>" +
        '<div class="gal">' + gal.map(galHtml).join("") + "</div>" +
        '<div style="text-align:center;margin-top:30px"><a class="btn btn-line" style="border-color:var(--line-2);color:var(--ink)" href="gallery.html">' + esc(t("nav.gallery")) + "</a></div>" +
      "</div></section>" +

      '<section class="section dark"><div class="wrap">' +
        '<div class="head"><span class="kicker" style="color:var(--gold)">' + esc(t("home.quotesKicker")) + "</span><h2>" + esc(t("home.quotesH")) + "</h2></div>" +
        '<div class="quotes">' + qs.map(function (q) {
          return '<figure class="quote" style="background:#332A23;border-color:rgba(255,255,255,.12);color:#F3E7D6">' +
            '<div class="mark">“</div><p>' + esc(q.q) + "</p>" +
            '<footer style="border-color:rgba(255,255,255,.12);color:#B3A392"><b>' + esc(q.a) + "</b> — " + esc(q.r) + "</footer></figure>";
        }).join("") + "</div>" +
      "</div></section>" +

      '<section class="section"><div class="wrap">' + reserveBlock("home") + "</div></section>";
  };

  R.menu = function () {
    var cats = t("menu.cats") || [];
    var items = t("menu.items") || [];
    var tabs = '<button class="tab on" type="button" data-cat="all">' + esc(t("cta.all")) + "</button>" +
      cats.map(function (c) { return '<button class="tab" type="button" data-cat="' + esc(c.id) + '">' + esc(c.label) + "</button>"; }).join("");
    return pageHead("menu") +
      '<section class="section"><div class="wrap">' +
        '<div class="tabs" id="menuTabs">' + tabs + "</div>" +
        '<div class="menu-grid" id="menuGrid">' + items.map(dishHtml).join("") + "</div>" +
        '<p style="text-align:center;margin-top:34px;font-size:13.5px;color:var(--ink-soft)">' + esc(t("menu.note")) + "</p>" +
        '<div style="text-align:center;margin-top:26px"><a class="btn btn-wa" href="' + waLink(t("js.waIntro")) + '" target="_blank" rel="noopener">' + ic("wa", "i-inline") + " " + esc(t("cta.wa")) + "</a></div>" +
      "</div></section>";
  };

  R.about = function () {
    var vals = t("about.values") || [];
    var team = t("about.team") || [];
    return pageHead("about") +
      '<section class="section"><div class="wrap split">' +
        '<div class="art">' + bigArt() + "</div>" +
        "<div>" +
          "<h2>" + esc(t("about.storyH")) + "</h2>" +
          (t("about.story") || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
        "</div>" +
      "</div></section>" +
      '<section class="section paper"><div class="wrap">' +
        '<div class="head"><span class="kicker">' + esc(t("about.kicker")) + "</span><h2>" + esc(t("about.valuesH")) + "</h2></div>" +
        '<div class="cs-cards" style="grid-template-columns:1fr 1fr">' + vals.map(function (v) {
          return '<div class="cs-card"><b>' + esc(v.t) + "</b><p>" + esc(v.d) + "</p></div>";
        }).join("") + "</div>" +
      "</div></section>" +
      '<section class="section"><div class="wrap">' +
        '<div class="head"><h2>' + esc(t("about.teamH")) + "</h2></div>" +
        '<div class="quotes">' + team.map(function (m) {
          return '<div class="quote" style="text-align:center"><div style="width:66px;height:66px;border-radius:50%;background:var(--cream-2);border:1px solid var(--line);display:grid;place-items:center;margin:0 auto 14px;font-family:var(--font-dis);font-size:26px;color:var(--terra)">' + esc(String(m.n).charAt(0)) + "</div>" +
            "<b>" + esc(m.n) + '</b><p style="color:var(--terra);font-size:13px;margin:6px 0 10px">' + esc(m.r) + "</p><p>" + esc(m.d) + "</p></div>";
        }).join("") + "</div>" +
      "</div></section>";
  };

  R.reserve = function () {
    var pol = t("reserve.policy") || [];
    var hours = t("contact.hours") || [];
    return pageHead("reserve") +
      '<section class="section"><div class="wrap">' + reserveBlock("page") + "</div></section>" +
      '<section class="section paper"><div class="wrap c-grid">' +
        "<div><h2 style=\"font-size:24px\">" + esc(t("reserve.policyH")) + "</h2>" +
          '<ul class="notes" style="margin-top:18px">' + pol.map(function (p) { return "<li>" + ic("check") + "<span>" + esc(p) + "</span></li>"; }).join("") + "</ul></div>" +
        "<div><h2 style=\"font-size:24px\">" + esc(t("contact.hoursH")) + "</h2>" +
          '<div style="margin-top:14px">' + hours.map(function (h) {
            return '<div class="hours-row"><span>' + esc(h.d) + "</span><b>" + esc(h.t) + "</b></div>";
          }).join("") + "</div></div>" +
      "</div></section>";
  };

  R.gallery = function () {
    var items = t("gallery.items") || [];
    var qs = (t("home.quotes") || []).slice(0, 3);
    return pageHead("gallery") +
      '<section class="section"><div class="wrap">' +
        '<div class="gal">' + items.map(galHtml).join("") + "</div>" +
      "</div></section>" +
      '<section class="section paper"><div class="wrap"><div class="head"><span class="kicker">' + esc(t("home.quotesKicker")) + "</span><h2>" + esc(t("home.quotesH")) + '</h2></div><div class="quotes">' + qs.map(function (q) {
        return '<figure class="quote"><div class="mark">“</div><p>' + esc(q.q) + '</p><footer><b>' + esc(q.a) + "</b> — " + esc(q.r) + "</footer></figure>";
      }).join("") + "</div></div></section>";
  };

  R.contact = function () {
    var hours = t("contact.hours") || [];
    var faq = t("contact.faq") || [];
    return pageHead("contact") +
      '<section class="section"><div class="wrap c-grid">' +
        '<div class="c-list">' +
          '<div class="c-row">' + ic("pin") + "<div><small>" + esc(t("contact.addrH")) + "</small><b>" + esc(t("contact.addr")) + '</b><p style="font-size:13.5px;color:var(--ink-soft)">' + esc(t("contact.addrNote")) + "</p></div></div>" +
          '<div class="c-row">' + ic("phone") + "<div><small>" + esc(t("contact.phoneH")) + '</small><b><a class="num phn" href="tel:' + (C.phone || "").replace(/\s/g, "") + '">' + esc(C.phone || "") + '</a></b><p style="font-size:13.5px;color:var(--ink-soft)">' + (lang === "ar" ? "واتساب" : "WhatsApp") + ': <span class="num phn">' + esc(C.phone || "") + "</span></p></div></div>" +
          '<div class="c-row">' + ic("bowl") + "<div><small>" + esc(t("contact.deliveryH")) + "</small><p>" + esc(t("contact.delivery")) + "</p></div></div>" +
        "</div>" +
        "<div>" +
          "<h2 style=\"font-size:22px\">" + esc(t("contact.hoursH")) + "</h2>" +
          '<div style="margin-top:14px">' + hours.map(function (h) {
            return '<div class="hours-row"><span>' + esc(h.d) + "</span><b>" + esc(h.t) + "</b></div>";
          }).join("") + "</div>" +
          '<p style="margin-top:16px;font-size:14px;color:var(--ink-soft)">' + esc(t("contact.p")) + "</p>" +
          '<div style="display:flex;gap:10px;margin-top:22px;flex-wrap:wrap">' +
            '<a class="btn btn-wa" href="' + waLink(t("js.waIntro")) + '" target="_blank" rel="noopener">' + ic("wa", "i-inline") + " " + esc(t("cta.wa")) + "</a>" +
            '<a class="btn btn-dark" href="tel:' + (C.phone || "").replace(/\s/g, "") + '">' + esc(t("cta.call")) + "</a>" +
          "</div>" +
        "</div>" +
      "</div></section>" +
      '<section class="section paper"><div class="wrap">' +
        '<div class="head"><h2>' + esc(t("contact.faqH")) + "</h2></div>" +
        '<div class="faq-list">' + faq.map(function (f) {
          return '<div class="faq-row"><b>' + esc(f.q) + "</b><p>" + esc(f.a) + "</p></div>";
        }).join("") + "</div>" +
      "</div></section>";
  };

  function pageHead(key) {
    return '<section class="phead"><div class="wrap">' +
      '<div class="crumbs">' + esc(t("nav.home")) + " / " + esc(t("nav." + key)) + "</div>" +
      "<h1>" + esc(t("" + key + ".h")) + "</h1>" +
      "<p>" + esc(t("" + key + ".p")) + "</p>" +
    "</div></section>";
  }

  function dishHtml(d) {
    var cur = lang === "ar" ? "ج.م" : "EGP";
    return '<div class="dish" data-cat="' + esc(d.cat) + '">' +
      '<span class="dish-art">' + ic(d.art || "bowl") + "</span>" +
      "<div><div class=\"dish-name\">" + esc(d.name) + "<small>" + esc(d.latin) + "</small></div>" +
      '<div class="dish-desc">' + esc(d.desc) + "</div></div>" +
      '<div class="dish-price">' + esc(d.price) + "<small>" + esc(cur) + "</small></div>" +
    "</div>";
  }
  function galHtml(g) {
    return '<div class="tile ' + esc(g.cls) + '">' + ic(g.art || "leaf", "tile-ic") + "<span>" + esc(g.t) + "</span></div>";
  }
  function bigArt() {
    return '<svg viewBox="0 0 400 300" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="22" y="24" width="356" height="252" rx="4" stroke="rgba(42,33,27,.2)"/>' +
      '<path d="M46 216h308" stroke="rgba(42,33,27,.35)"/>' +
      '<ellipse cx="200" cy="190" rx="74" ry="26" stroke="#B94A2B"/>' +
      '<ellipse cx="200" cy="188" rx="52" ry="17" stroke="rgba(185,74,43,.45)"/>' +
      '<path d="M174 181c0-11 12-18 26-18s26 7 26 18" stroke="#B94A2B"/>' +
      '<path d="M188 166c0-7 5-9 5-15M212 166c0-7 5-9 5-15" stroke="rgba(185,74,43,.55)"/>' +
      '<path d="M298 170h32v16a11 11 0 0 1-11 11h-10a11 11 0 0 1-11-11Z" stroke="#5C6B3F"/>' +
      '<path d="M330 174h6a7 7 0 0 1 0 14h-6" stroke="#5C6B3F"/>' +
      '<path d="M304 158c0-6 4-8 4-12M316 158c0-6 4-8 4-12" stroke="rgba(92,107,63,.55)"/>' +
      '<path d="M66 188h56l-7 20a8 8 0 0 1-8 6H81a8 8 0 0 1-8-6Z" stroke="rgba(42,33,27,.6)"/>' +
      '<path d="M78 188c2-13 10-19 16-19s14 6 16 19" stroke="rgba(42,33,27,.45)"/>' +
      '<path d="M144 160v56" stroke="rgba(42,33,27,.4)"/>' +
      '<path d="M139 160v10a5 5 0 0 0 10 0v-10" stroke="rgba(42,33,27,.4)"/>' +
      '<path d="M258 160v56" stroke="rgba(42,33,27,.4)"/>' +
    "</svg>";
  }

  /* ---------------- boot ---------------- */
  function applyDir() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t("meta.title");
    var m = document.querySelector('meta[name="description"]');
    if (m) m.setAttribute("content", t("meta.desc"));
  }

  function wireMenu() {
    var tabs = document.getElementById("menuTabs");
    var grid = document.getElementById("menuGrid");
    if (!tabs || !grid) return;
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cat]");
      if (!b) return;
      var cat = b.getAttribute("data-cat");
      Array.prototype.forEach.call(tabs.querySelectorAll(".tab"), function (x) { x.classList.toggle("on", x === b); });
      Array.prototype.forEach.call(grid.querySelectorAll(".dish"), function (d) {
        d.style.display = (cat === "all" || d.getAttribute("data-cat") === cat) ? "" : "none";
      });
    });
  }

  function load() {
    var url = "content/" + lang + ".json?v=3";
    fetch(url, { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (d) {
      data = d;
      applyDir();
      renderChrome();
      var host = document.querySelector("[data-render]");
      var key = host ? host.getAttribute("data-render") : page;
      if (R[key]) host.innerHTML = R[key]();
      if (key === "home") wireReserve("home");
      if (key === "reserve") wireReserve("page");
      if (key === "menu") wireMenu();
    }).catch(function (err) {
      console.error(err);
    });
  }
  load();
})();

/* ================= PRO layer: reveal, count-up, gathering calculator ================= */
(function () {
  "use strict";
  var C = window.CONFIG || {};
  var RM = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var STAG = ".dish,.card,.gal button,.calc-opts button";
  var CNT = ".stat b,.count b";

  function toNum(v) {
    return parseFloat(String(v).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).replace(/[^0-9.]/g, "")) || 0;
  }
  function animNum(el, to) {
    if (!el) return; to = Math.round(to);
    if (RM) { el.textContent = to.toLocaleString("en-US"); return; }
    var from = toNum(el.textContent);
    el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
    if (from === to) { el.textContent = to.toLocaleString("en-US"); return; }
    var t0 = performance.now(), D = 540;
    function step(now) {
      var k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * e).toLocaleString("en-US");
      if (k < 1) requestAnimationFrame(step); else el.textContent = to.toLocaleString("en-US");
    }
    requestAnimationFrame(step);
  }
  function countUp(el) {
    if (el.__c) return; el.__c = 1;
    var raw = el.textContent.trim();
    var m = raw.match(/^([^0-9٠-٩]*)([0-9٠-٩][0-9٠-٩,.]*)([^0-9]*)$/);
    if (!m) return;
    var pre = m[1], digits = m[2], suf = m[3], target = toNum(digits);
    if (!isFinite(target) || target <= 0) return;
    if (RM) { el.textContent = raw; return; }
    var dec = (digits.split(".")[1] || "").length, t0 = performance.now(), D = 900;
    function step(now) {
      var k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3), v = target * e;
      el.textContent = pre + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-US")) + suf;
      if (k < 1) requestAnimationFrame(step); else el.textContent = raw;
    }
    el.textContent = pre + (dec ? (0).toFixed(dec) : "0") + suf;
    requestAnimationFrame(step);
  }

  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      if (!en.isIntersecting) return;
      if (en.target.hasAttribute("data-cnt")) countUp(en.target);
      else en.target.classList.add("in");
      io.unobserve(en.target);
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }) : null;
  function watch(el) {
    if (!io) { el.classList.add("in"); if (el.hasAttribute("data-cnt")) countUp(el); return; }
    io.observe(el);
  }
  var busy = false;
  function enhance() {
    if (busy) return; busy = true;
    var root = document.querySelector("[data-render]") || document.body;
    if (root) {
      Array.prototype.forEach.call(root.querySelectorAll("section,.band,.strip,.calc"), function (s) {
        if (s.classList.contains("reveal") || s.closest(".hero") || s.id === "calc") return;
        s.classList.add("reveal"); watch(s);
      });
      Array.prototype.forEach.call(root.querySelectorAll(STAG), function (el) {
        if (el.classList.contains("reveal")) return;
        var sibs = el.parentNode ? el.parentNode.children : [], idx = Array.prototype.indexOf.call(sibs, el);
        el.classList.add("reveal");
        el.style.setProperty("--d", Math.min(idx, 6) * 70 + "ms");
        watch(el);
      });
      Array.prototype.forEach.call(root.querySelectorAll(CNT), function (el) {
        if (el.hasAttribute("data-cnt")) return;
        el.setAttribute("data-cnt", "1"); watch(el);
      });
    }
    busy = false;
  }

  /* ---- gathering calculator ---- */
  function waLink(x) { return "https://wa.me/" + (C.whatsapp || "") + "?text=" + encodeURIComponent(x); }
  function lang() { return document.documentElement.lang === "en" ? "en" : "ar"; }
  var DATA = null;
  function loadData() {
    if (DATA) return Promise.resolve(DATA);
    return fetch("content/" + lang() + ".json", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (d) { DATA = d; return d; });
  }
  function build(d) {
    var items = ((d.menu && d.menu.items) || []).filter(function (x) { return x.price; }).slice(0, 4);
    if (!items.length) return "";
    var c = d.calc || {};
    return '<section class="calc" id="calc" data-msg-hdr="' + (c.msgHdr || "") + '" data-unit="' + (c.unit || "") + '"' +
      ' data-guests-l="' + (c.guestsL || "") + '" data-dish-l="' + (c.dishL || "") + '" data-total-l="' + (c.totalL || "") + '"' +
      ' data-hint="' + (c.hint || "") + '"><div class="wrap"><div class="calc-in">' +
      '<div class="calc-hd"><span class="eyebrow">' + (c.kicker || "") + "</span><h2>" + (c.h || "") + "</h2><p>" + (c.p || "") + "</p></div>" +
      '<div class="calc-bd">' +
      '<div class="calc-f"><span class="calc-l">' + (c.dishL || "") + '</span><div class="calc-opts" id="rcDish">' +
      items.map(function (x, i) {
        return '<button type="button" data-price="' + x.price + '" data-name="' + String(x.name).replace(/"/g, "&quot;") + '"' + (i === 0 ? ' class="on"' : "") + ">" +
          x.name + "<small>" + x.price + " " + (c.unit || "") + "</small></button>";
      }).join("") + "</div></div>" +
      '<label class="calc-f"><span class="calc-l">' + (c.guestsL || "") + '<b id="rcGuestsOut">8</b></span>' +
      '<input type="range" id="rcGuests" min="2" max="40" step="1" value="8" aria-label="' + (c.guestsL || "") + '"></label>' +
      '<p class="calc-hint" id="rcHint"></p>' +
      '<div class="calc-out"><span>' + (c.totalL || "") + '</span><b id="rcTotal">0</b><small>' + (c.unit || "") + "</small></div>" +
      '<a class="btn btn-terra calc-cta" id="rcCta" href="#" target="_blank" rel="noopener">' + (c.cta || "") + "</a>" +
      '<p class="calc-note">' + (c.note || "") + "</p>" +
      "</div></div></div></section>";
  }
  function calc() {
    if (document.getElementById("calc")) return;
    var host = document.querySelector("[data-render]");
    if (!host || !host.children.length) return;
    loadData().then(function (d) {
      if (document.getElementById("calc")) return;
      var html = build(d);
      if (!html) return;
      host.insertAdjacentHTML("beforeend", html);
      wire(d);
    }).catch(function () {});
  }
  function wire(d) {
    var box = document.getElementById("calc");
    if (!box || box.__w) return;
    box.__w = 1;
    var st = { guests: 8, dish: null };
    var inp = document.getElementById("rcGuests"), out = document.getElementById("rcGuestsOut");
    var tot = document.getElementById("rcTotal"), hint = document.getElementById("rcHint");
    var cta = document.getElementById("rcCta");
    var unit = box.getAttribute("data-unit") || "";
    function picked() {
      var b = box.querySelector("#rcDish button.on");
      return b ? { price: parseFloat(b.getAttribute("data-price")) || 0, name: b.getAttribute("data-name") || "" } : { price: 0, name: "" };
    }
    function render() {
      st.dish = picked();
      var total = st.guests * st.dish.price;
      animNum(tot, total);
      if (out) out.textContent = st.guests;
      if (hint) {
        var big = st.guests > 10;
        hint.className = "calc-hint" + (big ? " bad" : "");
        hint.textContent = big ? box.getAttribute("data-hint") : "";
      }
      var msg = box.getAttribute("data-msg-hdr") + "\n" +
        "• " + box.getAttribute("data-guests-l") + ": " + st.guests + "\n" +
        "• " + box.getAttribute("data-dish-l") + ": " + st.dish.name + " × " + st.guests + "\n" +
        box.getAttribute("data-total-l") + ": " + total + " " + unit;
      if (cta) cta.href = waLink(msg);
    }
    if (inp) inp.addEventListener("input", function () { st.guests = parseInt(inp.value, 10) || 1; render(); });
    box.addEventListener("click", function (e) {
      var b = e.target.closest("#rcDish button");
      if (!b) return;
      Array.prototype.forEach.call(b.parentNode.children, function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      render();
    });
    render();
    enhance();
  }

  function boot() {
    var host = document.querySelector("[data-render]");
    if (host && !host.__mo) {
      host.__mo = 1;
      new MutationObserver(function () { setTimeout(function () { enhance(); calc(); }, 60); }).observe(host, { childList: true });
    }
    enhance(); calc();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  var iv = setInterval(function () {
    var host = document.querySelector("[data-render]");
    if (host && host.children.length) { clearInterval(iv); boot(); }
  }, 80);
})();
