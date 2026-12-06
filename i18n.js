/* =========================================================
   Глобальный RU/EN.
   - выбор хранится в localStorage["site-lang"]
   - первый заход: по локали браузера мгновенно, потом точнее
     по геолокации IP (ipapi.co) — СНГ → ru, остальные → en
   - перевод: элементы с data-i18n, русский текст берётся из
     разметки, английский — из словаря EN ниже
   ========================================================= */
(function () {
  var LS = "site-lang";
  var CIS_GEO = { RU: 1, UA: 1, BY: 1, KZ: 1, KG: 1, TJ: 1, UZ: 1, TM: 1, AM: 1, AZ: 1, MD: 1 };
  var CIS_LOCALE = /^(ru|uk|be|kk|ky|uz|tg|hy|az|mo|cv|ba|tt|sah|os|ab|ka|kk)/i;

  var EN = {
    /* общий: сайдбар и модалки (на всех страницах) */
    common: {
      "sb.home": "Home",
      "sb.resume": "Résumé",
      "sb.pages": "Pages",
      "sb.projects": "Projects",
      "sb.movies": "Movies",
      "sb.games": "Games",
      "sb.fun": "Fun",
      "sb.contact": "Contact",
      "sb.tg": "Telegram ↗",
      "sb.sudoku": "Can you solve this sudoku?",
      "md.sdk.open": "solve it on sudokupad ↗",
      "md.close": "close",
      "md.tc.p": "The Coffin of Andy and Leyley — a brother and sister, cannibalism and supernatural confusion. Great game.",
      "md.tc.go": "open on Steam ↗",
      "md.tc.no": "nah",
      "gn.1": "Printer ate the paper again — experts shrug",
      "gn.2": "All servers online, admin suspiciously calm",
      "gn.3": "Cursor wrote another service while the admin had coffee",
      "gn.4": "Scientists: in 90% of cases it's DNS's fault",
      "g.up": "● load average: stable",
      "g.ld": "copying experience…",
      "g.le": "left: calculating…",
      "g.l1": "net", "g.l2": "servers", "g.l3": "cams", "g.l4": "Wi-Fi", "g.l5": "services", "g.l6": "coffee",
      "cc.1": "CAM 01 · SALES FLOOR", "cc.2": "CAM 07 · WAREHOUSE", "cc.3": "CAM 29 · STREET", "cc.4": "CAM 12 · SERVER ROOM"
    },

    /* главная — меню разделов */
    "/": {
      "doc.title": "Mikhail Kuleshov",
      "mn.h": "🗃️ Site sections",
      "mn.r.t": "Résumé",
      "mn.r.d": "My time at DNS, the vibe-coded division services, past jobs, workday photos and certificates",
      "mn.p.t": "Projects",
      "mn.p.d": "Kickass services we vibe-coded — running in the division's production every day",
      "mn.m.t": "Movies & shows",
      "mn.m.d": "Posters, ratings, franchise packs and short reviews",
      "mn.g.t": "Games",
      "mn.g.d": "Disco Elysium, Nancy Drew, Enderal and other shelves",
      "h.sub": "System administrator / IT specialist",
      "h.loc": "Location:",
      "h.city": "Moscow, Perovo metro",
      "h.copy": "copied!",
      "h.dl": "Download résumé (PDF)",
      "wp.h": "📸 Everyday work",
      "wp.cap": "Somewhere in there, a server is <s class=\"oops\">going down</s> coming up",
      "exp.h": "💼 Work experience",
      "e0.date": "01.2026 – present",
      "e0.role": "IT infrastructure engineer for the division",
      "e0.roleoff": "(system administrator on paper)",
      "e0.intro": "I run the IT infrastructure of DNS's Central division: networks, servers, cash registers and CCTV across <b class=\"big-num\">350+</b> stores in Moscow, Moscow and Tver regions, warehouses and a distribution centre. To keep a scale like that from catching fire, I write my own services for the whole division.",
      "e0.mega": "🚀 We vibe-coded some kickass stuff",
      "e0.quote": "Designed and built together with colleagues — with no dedicated dev team, alongside our day jobs. The whole division uses these every day.",
      "e0.more": "More about each →",
      "d.more": "More about the work",
      "e0.b1": "🚗 <b>Trips and openings:</b> I travel to new branches, mount and launch server hardware. The store opens — and everything already works.",
      "e0.b2": "🌐 <b>Network infrastructure:</b> I plan and deploy branch networks from scratch: Cisco, SNR, MikroTik, SD-WAN, Wi-Fi. Yes, cable management too.",
      "e0.b3": "🆘 <b>Helping the whole division:</b> stores, warehouses, service centres — everyone knows who to message when \"everything is down\".",
      "e0.b4": "📹 <b>CCTV and cash registers:</b> cameras, PoE, face-detect, fiscal registers and \"Chestny Znak\". Error 99 isn't a lottery — it's the COM port again.",
      "e1.role": "Technical specialist / SEO analyst",
      "e1.p1": "Site audits, servers, SEO, and everything that broke in the office.",
      "e1.gif": "It looked something like this →",
      "e1.q": "«I quit SEO when I realized my job was convincing a robot to show my text to other robots»",
      "e1.b1": "🔧 <b>Support:</b> site down — I'm already talking to the hoster and digging through files over SSH. Everything under control. Almost.",
      "e1.b2": "🌐 <b>Server side:</b> deployed SSL and configured Nginx on VPSes. The green padlock doesn't install itself.",
      "e1.b3": "🔎 <b>SEO analysis:</b> figured out why a site lives on page 10 of search results and explained to developers what to fix.",
      "e2.role": "1C support specialist / Junior administrator",
      "e2.p": "My first job: started in tech support digging through 1C. Supported users, tweaked configurations.",
      "e2.q": "«I don't usually mention my 6 years of 1C experience at interviews. Easier to just say I was on heroin. Fewer questions, less pity and horror in HR's eyes»",
      "e2.cite": "— my own words, yup",
      "e2.b1": "💾 <b>1C administration:</b> backups, recovery, updates. Rule one: backup first, heroics second.",
      "e2.b2": "🛠️ <b>Configuration tweaking:</b> fixed errors and wrote new bits in the 1C configurator. Yes, the yellow one.",
      "pa.h": "Projects from before the AI era",
      "pa.n": "Hand-written before neural networks. Now it's an evening in Cursor — back then it was a whole vacation 🗿",
      "pa.d1": "Yandex Wordstat assistant",
      "pa.d2": "My Firefox add-ons",
      "pa.d3": "My Greasyfork scripts",
      "pa.d4": "My Userstyles CSS",
      "ed.h": "Education",
      "ed.d": "Unfinished degree",
      "ed.1": "<b>ITMO</b> — Telecommunications",
      "ed.2": "<b>SPbSUTD</b> — Applied Informatics",
      "lg.h": "Languages & driving",
      "lg.1": "🇬🇧 <b>English</b> — fluent, certified B2",
      "lg.2": "🚗 <b>Driver's license</b> + own car",
      "sh.h": "🗃️ My shelves",
      "shm.t": "Movies & shows",
      "shm.d": "Posters, ratings, franchise packs and short reviews",
      "shg.t": "Games",
      "shg.d": "Disco Elysium, Nancy Drew, Enderal and other shelves",
      "shp.t": "Projects",
      "shp.d": "Services running in the division's production",
      /* карточки сервисов на главной */
      "sc.t": "Network equipment management",
      "sc.d": "A panel for all the division's switches: collects port configs every hour — finds where a device was and when it went silent by MAC, IP or name.",
      "bp.t": "Portal for store managers",
      "bp.d": "A manager sees their branch's network and equipment — no calls to IT. Plus switches and devices with search, software with links to instructions, and broadcast set-top boxes.",
      "tv.t": "Centralized broadcast",
      "tv.d": "One controller: all settings of the stores' TV set-top boxes are managed from a single place.",
      "wf.t": "Wi-Fi monitoring",
      "wf.d": "The controller notices when a new UniFi AP gets plugged into a switch, adopts it and files it into the right folder — and highlights errors.",
      "aw.t": "Visitor counters & camera health",
      "aw.d": "Visitors are counted by \"Liniya 8\" instead of the old PC-choking app. The controller onboards a branch in one click: errors, cameras, licenses, NTP.",
      "au.t": "Automation",
      "au.d": "A new store joins monitoring via one form instead of an hour of manual work, access credentials assemble themselves, and all the vibe code lives in our own Gitea."
    },

    /* /projects/ */
    "projects": {
      "doc.title": "Projects — Mikhail Kuleshov",
      "pj.h": "🛠️ Kickass services we vibe-coded",
      "pj.lead": "All of this runs in production in the Central division of DNS. The era of basement programmers is over — the era of basement vibe-coders has begun. Not all of it was me alone, but not without me either. The services are kickass. Shame management didn't pay a single ruble of bonus.",
      "pj.back": "← back to résumé",
      "pj.s1.t": "Network equipment management",
      "pj.s1.lead": "Web panel for all the division's switches: finds where any device is plugged in within seconds, and configures the connection without typing a single command.",
      "pj.s1.b1": "Finds which port a device hangs on by MAC or IP",
      "pj.s1.b2": "Port presets: camera, access point, cash register — in a couple of clicks",
      "pj.s1.b3": "Collects port config history hourly: find by MAC, IP or device name where it was and when it went silent",
      "pj.s1.cap": "The real interface: MAC search, switch ports and a built-in cheat sheet",
      "pj.s2.t": "Portal for store managers",
      "pj.s2.lead": "A store manager sees their branch's network and equipment status — no calls or tickets to IT. Plus their switches and devices with search, software with links to manuals, and their broadcast set-top boxes.",
      "pj.s2.b1": "Branch network and equipment status — no call to IT",
      "pj.s2.b2": "Read-only: nothing can be broken",
      "pj.s2.cap": "Screen recording + shots: what a manager sees for their store",
      "pj.s3.t": "Centralized broadcasting",
      "pj.s3.lead": "A single controller for centralized broadcasting: all the TV set-top box settings of the stores are managed from one place.",
      "pj.s3.b1": "Set-top boxes and playlists configured centrally",
      "pj.s3.b2": "Sign-in with a corporate account",
      "pj.s3.cap": "Every store's TVs — in one window",
      "pj.s4.t": "Wi-Fi monitoring",
      "pj.s4.lead": "A UniFi controller is nice, but the APs still need finding, connecting and fixing. This one notices when a new AP gets plugged into a switch, connects it and files it into the right folder — and flags possible errors.",
      "pj.s4.b1": "Auto-detects and connects new UniFi APs",
      "pj.s4.b2": "Flags configuration errors and dead APs",
      "pj.s4.cap": "529 UniFi APs on one screen",
      "pj.s5.t": "Visitor counters & camera health",
      "pj.s5.lead": "Visitors used to be counted by a separate program that bogged down every PC. A colleague wrote a module that moved this functionality straight into \"Liniya 8\", plus a controller for it — a branch joins the system in one click.",
      "pj.s5.b1": "Visitor counters from \"Liniya 8\" across all branches in one panel",
      "pj.s5.b2": "Monitoring errors, camera counts and licenses on the video server",
      "pj.s5.b3": "NTP server setup on cameras from the controller",
      "pj.s5.cap": "Branch connects in one click: errors, cameras, licenses, NTP",
      "pj.s6.t": "Automation",
      "pj.s6.lead": "Automation across the board: a new store joins monitoring via one form instead of an hour of manual work, hardware credentials assemble themselves, and all the vibe-code lives in our own Gitea.",
      "pj.s6.b1": "Adding all branch equipment to Zabbix via templates",
      "pj.s6.b2": "MobaXterm sessions for all branches assemble themselves from a table",
      "pj.s6.b3": "Our own Gitea for comfy vibe-coding",
      "pj.s6.cap": "Our own Gitea, a software repo and automatic monitoring reactions",
      "pj.s7.t": "Surveillance license tracking",
      "pj.s7.lead": "16 thousand activated cameras across 376 branches — and all of that is licenses that have to be tracked somewhere. Used to be tracked in Excel and recounted by hand.",
      "pj.s7.b1": "All keys for all branches in one table: what's activated, what's spare",
      "pj.s7.b2": "Moving and distributing licenses without the mail-and-Excel circus",
      "pj.s7.b3": "You can see where licenses gather dust — and where they're short",
      "pj.s7.cap": "All the division's surveillance licenses in one place"
    },

    /* /fun/ */
    "fun": {
      "doc.title": "Fun & games — Mikhail Kuleshov",
      "fn.h": "🎪 Fun & games",
      "fn.p": "All the interactive widgets from the main page moved here — poke it, break it, fix it back. Snake, CRT panel, LEDs, Clippy and all the rest.",
      "fn.back": "← back to résumé"
    }
  };

  /* /resume/ — то же резюме, что было на главной; свой doc.title */
  EN.resume = {};
  for (var rk in EN["/"]) EN.resume[rk] = EN["/"][rk];
  EN.resume["doc.title"] = "Mikhail Kuleshov — system administrator";

  var lang = "ru";
  try { lang = localStorage.getItem(LS) || ""; } catch (e) {}

  function dict() {
    var d = {};
    for (var k in EN.common) d[k] = EN.common[k];
    var seg = location.pathname.split("/")[1];
    var p = EN[seg === "" || seg === "index.html" ? "/" : seg];
    if (p) for (var k2 in p) d[k2] = p[k2];
    return d;
  }

  function apply(root) {
    var d = dict();
    var scope = root || document;
    scope.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (el._ru == null) el._ru = el.innerHTML;
      var key = el.getAttribute("data-i18n");
      el.innerHTML = (lang === "en" && d[key] != null) ? d[key] : el._ru;
    });
    /* то же внутри <template> (гэп-вставки) */
    scope.querySelectorAll("template").forEach(function (tp) {
      tp.content.querySelectorAll("[data-i18n]").forEach(function (el) {
        if (el._ru == null) el._ru = el.innerHTML;
        var key = el.getAttribute("data-i18n");
        el.innerHTML = (lang === "en" && d[key] != null) ? d[key] : el._ru;
      });
    });
    document.documentElement.lang = lang === "en" ? "en" : "ru";
    if (d["doc.title"]) {
      if (!document._titleRu) document._titleRu = document.title;
      document.title = lang === "en" ? d["doc.title"] : document._titleRu;
    }
    document.querySelectorAll(".site-lang-switch button, .lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
    });
  }

  function set(l, save) {
    if (l !== "ru" && l !== "en") return;
    lang = l;
    if (save !== false) {
      try {
        localStorage.setItem(LS, l);
        localStorage.setItem("movies-lang", l);
        localStorage.setItem("games-lang", l);
      } catch (e) {}
    }
    apply();
    window.dispatchEvent(new CustomEvent("site-lang", { detail: l }));
  }

  function detect() {
    /* мгновенная догадка по локали браузера */
    set(CIS_LOCALE.test(navigator.language || "") ? "ru" : "en", true);
    /* точнее — по геолокации IP (только при первом заходе) */
    var ctl = "AbortController" in window ? new AbortController() : null;
    var t = ctl && setTimeout(function () { ctl.abort(); }, 2000);
    fetch("https://ipapi.co/json/", ctl ? { signal: ctl.signal } : {})
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (t) clearTimeout(t);
        var l = j && CIS_GEO[j.country_code] ? "ru" : "en";
        if (l !== lang) set(l, true);
      })
      .catch(function () { if (t) clearTimeout(t); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.addEventListener("click", function (e) {
      var b = e.target.closest(".site-lang-switch button, .lang-switch button");
      if (b && b.dataset.lang) set(b.dataset.lang);
    });
    if (lang) set(lang, false);
    else detect();
  });

  window.I18N = { set: set, apply: apply, get lang() { return lang; } };
})();
