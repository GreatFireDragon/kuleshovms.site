(function () {
  var GENRES_RU = {
    Action: "Боевик", Adventure: "Приключения", Animation: "Мультфильм", Biography: "Биография",
    Comedy: "Комедия", Crime: "Криминал", Documentary: "Документальный", Drama: "Драма",
    Family: "Семейный", Fantasy: "Фэнтези", History: "История", Horror: "Ужасы",
    Music: "Музыка", Musical: "Мюзикл", Mystery: "Детектив", Romance: "Мелодрама",
    "Sci-Fi": "Фантастика", Sport: "Спорт", Thriller: "Триллер", War: "Военный", Western: "Вестерн",
  };

  var UI = {
    en: {
      title: "🎬 Movies & shows I've watched",
      intro: "A personal list, no pretending to be a critic. Just stuff I think is worth your evening. Click a pack or a show to see what's inside.",
      back: "← back to résumé",
      search: "Search…",
      genre: "Genre", decade: "Decade", sort: "Sort", type: "Type", all: "All",
      types: { movie: "Movies", series: "Series", anime: "Anime", mult: "Cartoons" },
      series: "Series", poster: "poster", still: "shot", top: "top", heavy: "heavy", anime: "Anime", mult: "Cartoon",
      qheavy: "⚠ heavy", qcool: "✦ cool", qtop: "★ top",
      season: function (n) { return "Season " + n; },
      seasons: function (n) { return n + (n === 1 ? " season" : " seasons"); },
      shots: function (n) { return n + (n === 1 ? " shot" : " shots"); },
      prev: "Previous", next: "Next",
      sorts: { added: "Recently added", yearDesc: "Year: newest", yearAsc: "Year: oldest", az: "Title: A → Z", za: "Title: Z → A" },
      count: function (n, t) { return n === t ? n + (n === 1 ? " title" : " titles") : n + " of " + t + " titles"; },
      empty: "Nothing found. Try other filters.",
      reset: "Reset",
      decadeLabel: function (d) { return d + "s"; },
      packInfo: function (n) { return n + (n === 1 ? " film" : " films"); },
      packHint: "click to open",
      close: "Close",
      channelsTitle: "📺 What I grew up on",
      channelsText: "YouTube channels that raised me. More to come.",
      heavyTitle: "⚠ Heavy but important",
    },
    ru: {
      title: "🎬 Кино и сериалы, которые я посмотрел",
      intro: "Личный список без претензий на критику. Просто то, на что не жалко вечера. Клик по паку или сериалу — что внутри.",
      back: "← назад к резюме",
      search: "Поиск…",
      genre: "Жанр", decade: "Десятилетие", sort: "Сортировка", type: "Тип", all: "Все",
      types: { movie: "Фильмы", series: "Сериалы", anime: "Аниме", mult: "Мульты" },
      series: "Сериал", poster: "постер", still: "кадр", top: "топ", heavy: "тяжёлое", anime: "Аниме", mult: "Мульт",
      qheavy: "⚠ тяжёлый", qcool: "✦ пиздатый", qtop: "★ охуенный",
      season: function (n) { return "Сезон " + n; },
      seasons: function (n) {
        return n + (n % 10 === 1 && n % 100 !== 11 ? " сезон" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? " сезона" : " сезонов");
      },
      shots: function (n) {
        return n + (n % 10 === 1 && n % 100 !== 11 ? " кадр" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? " кадра" : " кадров");
      },
      prev: "Назад", next: "Дальше",
      sorts: { added: "Недавно добавленные", yearDesc: "Год: сначала новые", yearAsc: "Год: сначала старые", az: "Название: А → Я", za: "Название: Я → А" },
      count: function (n, t) {
        function word(x) {
          return x % 10 === 1 && x % 100 !== 11 ? "позиция" :
            x % 10 >= 2 && x % 10 <= 4 && (x % 100 < 10 || x % 100 >= 20) ? "позиции" : "позиций";
        }
        return n === t ? n + " " + word(n) : n + " из " + t + (t === 1 ? " позиции" : " позиций");
      },
      empty: "Ничего не нашлось. Попробуй другие фильтры.",
      reset: "Сбросить",
      decadeLabel: function (d) { return d + "-е"; },
      packInfo: function (n) { return UI.ru.count(n, n); },
      packHint: "нажми, чтобы открыть",
      close: "Закрыть",
      channelsTitle: "📺 На чём я вырос",
      channelsText: "Ютуб-каналы, на которых я вырос. Будет больше.",
      heavyTitle: "⚠ Тяжёлые, но важные",
    },
  };

  var state = { lang: "en", q: "", genre: "", decade: "", type: "", sort: "added" };
  try { state.lang = (localStorage.getItem("site-lang") || localStorage.getItem("movies-lang")) === "ru" ? "ru" : "en"; } catch (e) {}

  var seq = 0;
  function titles(t) {
    t = typeof t === "string" ? { en: t } : t || {};
    return { en: t.en || t.ru || "", ru: t.ru || t.en || "" };
  }
  function movie(m) { return Object.assign({}, m, { _i: seq++, _t: titles(m.title) }); }

  /* сериал с seasons превращается в пак сезонов */
  function seasonPack(e) {
    return Object.assign({}, e, {
      pack: e.imdb,
      show: true,
      movies: e.seasons.map(function (y, i) {
        return Object.assign({}, e, {
          title: { en: UI.en.season(i + 1), ru: UI.ru.season(i + 1) },
          season: i + 1, year: y[0], yearEnd: y[1], seasons: null, review: null, top: null, heavy: null, quality: null,
          img: e.imdb + "-s" + (i + 1),
          url: imdbUrl(e.imdb) + "episodes/?season=" + (i + 1),
        });
      }),
    });
  }
  var entries = (window.MOVIES || []).map(function (e) {
    if (e.seasons) e = seasonPack(e);
    if (!e.movies) return movie(e);
    var i = seq;
    return { pack: e.pack, show: e.show, imdb: e.imdb, _i: i, _t: titles(e.title), review: e.review, quality: e.quality, top: e.top, heavy: e.heavy, movies: e.movies.map(movie) };
  });
  var total = entries.reduce(function (n, e) { return n + (e.movies && !e.show ? e.movies.length : 1); }, 0);

  var byId = {};
  function allMovies() {
    return entries.reduce(function (a, e) { return a.concat(e.movies || [e]); }, []);
  }

  function $(s) { return document.querySelector(s); }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function imdbUrl(v) {
    var m = String(v).match(/tt\d+/);
    return m ? "https://www.imdb.com/title/" + m[0] + "/" : String(v);
  }

  function hue(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360;
    return h;
  }

  function genreName(g) { return state.lang === "ru" ? GENRES_RU[g] || g : g; }
  function decadeOf(m) { return m.year ? Math.floor(m.year / 10) * 10 : null; }
  function review(m) {
    if (!m.review) return "";
    return typeof m.review === "string" ? m.review : m.review[state.lang] || m.review.en || m.review.ru || "";
  }

  var IMG = "/movies/img/";
  function srcset(base, ws) {
    return ws.map(function (w) { return IMG + base + "-" + w + ".webp " + w + "w"; }).join(", ");
  }
  /* sizes — какой ширины картинка на экране, чтобы браузер выбрал 200w или 400w */
  function posterImg(m, sizes, eager) {
    if (m.poster === false) {
      return '<span class="movie-vhs" style="--hue:' + hue(m._t.en) + '"><span class="vhs-title">' + esc(m._t[state.lang]) +
        '</span><span class="vhs-label">' + (m.year ? esc(m.year) + " · " : "") + "VHS</span></span>";
    }
    var b = "posters/" + (m.img || m.imdb);
    return '<img class="blurimg" style="background-image:url(' + IMG + b + '-tiny.webp)" src="' + IMG + b + '-200.webp" srcset="' + srcset(b, [200, 400]) + '" sizes="' + sizes + '"' +
      ' alt="' + esc(m._t[state.lang] + (m.year ? " (" + m.year + ")" : "") + " — " + UI[state.lang].poster) + '"' +
      (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async" width="200" height="300" />' +
      (m.season ? '<span class="movie-season">' + m.season + "</span>" : "");
  }
  function yearText(m) {
    if (!m.year) return "";
    return m.yearEnd && m.yearEnd !== m.year ? m.year + "–" + m.yearEnd : String(m.year);
  }

  function card(m, eager, sizes) {
    var t = UI[state.lang];
    byId[m.imdb] = m;
    var url = esc(m.url || imdbUrl(m.imdb));
    var title = esc(m._t[state.lang]);
    var r = review(m);
    var n = m.stills || 0;
    var badges = (m.year ? '<span class="movie-badge">' + yearText(m) + "</span>" : "") +
      tags(m, t);
    var poster = posterImg(m, sizes || "(max-width: 600px) 46vw, 190px", eager);
    return (
      '<article class="movie-card' + (m.type === "series" ? " series" : "") + (m.poster === false ? " vhs" : "") + '">' +
        (n
          ? '<button type="button" class="movie-poster has-shots" data-imdb="' + esc(m.imdb) + '" aria-haspopup="dialog" aria-label="' +
              title + " — " + t.shots(n) + '">' + poster + badges +
              '<span class="shots-hint"><span class="shots-play">▶</span><span>' + t.shots(n) + "</span></span>" +
            "</button>"
          : '<div class="movie-poster">' + poster + badges + "</div>") +
        '<div class="movie-caption">' +
          '<h3 class="movie-title"><a href="' + url + '" target="_blank" rel="noopener">' + title + "</a></h3>" +
          '<div class="movie-caption-row">' +
            qualityBadge(m, t) +
            (n ? '<span class="shots-chip">▶ ' + n + "</span>" : "") +
            '<span class="movie-imdb"><a href="' + url + '" target="_blank" rel="noopener">IMDb ↗</a></span>' +
          "</div>" +
        "</div>" +
        (r ? '<p class="movie-review">' + esc(r) + "</p>" : "") +
      "</article>"
    );
  }

  function kindsOf(m) {
    var k = (m.tags || []).filter(function (x) { return ["series", "anime", "mult"].indexOf(x) >= 0; });
    if (m.type === "series" && k.indexOf("series") < 0) k.unshift("series");
    return k;
  }
  function qualityOf(m) {
    return m.quality || (m.heavy ? "heavy" : m.top ? "top" : null);
  }
  function qualityBadge(m, t) {
    var q = qualityOf(m);
    return q ? '<span class="movie-quality q-' + q + '">' + esc(t["q" + q]) + "</span>" : "";
  }
  function tags(m, t, series) {
    var h = kindsOf(m).map(function (k) {
      return '<span class="movie-tag movie-kind">' + esc(t[k] || k) + "</span>";
    }).join("");
    return h ? '<span class="movie-tags">' + h + "</span>" : "";
  }

  function years(list) {
    var ys = list.reduce(function (a, m) {
      if (m.year) a.push(m.year);
      if (m.yearEnd) a.push(m.yearEnd);
      return a;
    }, []);
    if (!ys.length) return "";
    var a = Math.min.apply(null, ys), b = Math.max.apply(null, ys);
    return a === b ? String(a) : a + "–" + b;
  }

  /* Места постеров в веере: l2 — передний, l3 — следующий справа, l1 — слева, lh — спрятан позади */
  function layerPos(n) {
    if (n === 2) return ["l3", "l1"];
    var p = ["l2", "l3"];
    for (var i = 3; i < n; i++) p.push("lh");
    return n > 2 ? p.concat("l1") : ["l2"];
  }
  function rotatePack(pack) {
    var ls = pack.querySelectorAll(".pack-layer");
    var n = ls.length;
    if (n < 2) return;
    var pos = layerPos(n);
    var s = (+pack.dataset.step || 0) + 1;
    pack.dataset.step = s;
    ls.forEach(function (l, k) { l.className = "pack-layer " + pos[(k - s % n + n) % n]; });
  }
  /* паки в зоне видимости сами перетасовывают постеры раз в ~3 сек, по очереди */
  var visiblePacks = new Set();
  var packIO = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { visiblePacks[e.isIntersecting ? "add" : "delete"](e.target); });
  }) : null;
  var tick = 0;
  function packTimer() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setInterval(function () {
      tick++;
      if (document.hidden) return;
      var i = 0;
      document.querySelectorAll("#movie-grid > .pack").forEach(function (p) {
        if ((tick + i++) % 3 === 0 && visiblePacks.has(p) && !p.classList.contains("open") && !p.matches(":hover")) rotatePack(p);
      });
    }, 1000);
  }
  function watchPacks() {
    if (!packIO) return;
    packIO.disconnect();
    visiblePacks.clear();
    document.querySelectorAll("#movie-grid > .pack").forEach(function (p) { packIO.observe(p); });
  }

  function packCard(p, list, eager) {
    var t = UI[state.lang];
    var title = esc(p._t[state.lang]);
    var pos = layerPos(list.length);
    var layers = list.map(function (m, i) {
      return '<span class="pack-layer ' + pos[i] + '">' + posterImg(m, "(max-width: 600px) 31vw, 125px", eager && i < 3) + "</span>";
    }).join("");
    var r = review(p);
    var y = years(list);
    return (
      '<article class="movie-card pack' + (p.show ? " series" : "") + '" data-pack="' + esc(p.pack || p._i) + '" style="--n:' + Math.min(list.length, 5) + ";--mcols:" + (p.show ? Math.min(list.length, 3) : list.length > 3 ? 2 : list.length) + '">' +
        '<button type="button" class="pack-cover" aria-expanded="false" aria-label="' + title + '">' +
          layers +
          '<span class="pack-count">×' + list.length + "</span>" +
          (y ? '<span class="movie-badge">' + y + "</span>" : "") +
          tags(p, t) +
        "</button>" +
        '<div class="movie-caption">' +
          '<h3 class="movie-title">' + title + "</h3>" +
          '<div class="movie-caption-row">' + qualityBadge(p, t) +
            '<span class="pack-hint">' + esc(t.packHint) + "</span></div>" +
        "</div>" +
        (r ? '<p class="movie-review">' + esc(r) + "</p>" : "") +
        '<div class="pack-panel" role="region" aria-label="' + title + '">' +
          '<div class="pack-panel-head"><span>' + (p.show ? "📺 " : "📦 ") + title + (y ? ' <span class="pack-years">' + y + "</span>" : "") + "</span>" +
            '<button type="button" class="pack-close" aria-label="' + t.close + '">✕</button></div>' +
          '<div class="pack-grid">' + list.map(function (m) { return card(m, false, "(max-width: 600px) 30vw, 150px"); }).join("") + "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function options(sel, items, current) {
    sel.innerHTML = items.map(function (o) {
      return '<option value="' + esc(o[0]) + '"' + (o[0] === current ? " selected" : "") + ">" + esc(o[1]) + "</option>";
    }).join("");
  }

  function renderControls() {
    var t = UI[state.lang];
    document.documentElement.lang = state.lang;
    $("#movies-title").textContent = t.title;
    $("#movies-text").textContent = t.intro;
    $("#movies-back").textContent = t.back;
    var ct = $("#channels-title"); if (ct) ct.textContent = t.channelsTitle;
    var cx = $("#channels-text"); if (cx) cx.textContent = t.channelsText;
    $("#movies-q").placeholder = t.search;
    $("#movies-reset").textContent = t.reset;
    $("#lbl-genre").textContent = t.genre;
    $("#lbl-decade").textContent = t.decade;
    $("#lbl-sort").textContent = t.sort;

    var genres = {};
    var decades = {};
    allMovies().forEach(function (m) {
      (m.genres || []).forEach(function (g) { genres[g] = 1; });
      var d = decadeOf(m);
      if (d) decades[d] = 1;
    });
    options($("#movies-genre"), [["", t.all]].concat(Object.keys(genres).map(function (g) { return [g, genreName(g)]; })
      .sort(function (a, b) { return a[1].localeCompare(b[1], state.lang); })), state.genre);
    options($("#movies-decade"), [["", t.all]].concat(Object.keys(decades).sort().reverse().map(function (d) { return [d, t.decadeLabel(d)]; })), state.decade);
    options($("#movies-sort"), Object.keys(t.sorts).map(function (k) { return [k, t.sorts[k]]; }), state.sort);

    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === state.lang ? "true" : "false");
    });
  }

  function isHeavy(e) { return qualityOf(e) === "heavy"; }

  function renderChannels() {
    var grid = $("#channels-grid");
    if (!grid) return;
    var list = window.CHANNELS || [];
    grid.innerHTML = list.map(function (c) {
      var ct = titles(c.title);
      var note = c.note ? (state.lang === "ru" ? c.note.ru || c.note.en : c.note.en || c.note.ru) : "";
      var vids = (c.videos || []).map(function (v) {
        return '<a class="yt-video" href="https://www.youtube.com/watch?v=' + esc(v.id) + '" target="_blank" rel="noopener">' +
          '<img src="' + IMG + esc(v.img) + '" alt="' + esc(v.title) + '" loading="lazy" decoding="async" />' +
          '<span class="yt-title">' + esc(v.title) + "</span>" +
        "</a>";
      }).join("");
      return '<div class="channel-group">' +
        '<div class="channel-head"><a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(ct[state.lang]) + "</a>" +
        (note ? '<span class="channel-note">' + esc(note) + "</span>" : "") + "</div>" +
        '<div class="yt-videos">' + vids + "</div>" +
      "</div>";
    }).join("");
  }

  function renderList() {
    var t = UI[state.lang];
    var q = state.q.trim().toLowerCase();
    function match(m, packTitle) {
      if (state.genre && (m.genres || []).indexOf(state.genre) < 0) return false;
      if (state.decade && String(decadeOf(m)) !== state.decade) return false;
      if (q && (m._t.en + " " + m._t.ru + " " + (packTitle || "")).toLowerCase().indexOf(q) < 0) return false;
      return true;
    }
    var shown = 0;
    var list = [];
    entries.forEach(function (e) {
      if (!e.movies) {
        if (match(e)) { list.push({ e: e, year: e.year, title: e._t }); shown++; }
        return;
      }
      var pt = e._t.en + " " + e._t.ru;
      var ms = e.movies.filter(function (m) { return match(m, pt); })
        .sort(function (a, b) { return (a.year || 0) - (b.year || 0); });
      if (!ms.length) return;
      shown += e.show ? 1 : ms.length;
      var ys = ms.map(function (m) { return m.year || 0; });
      list.push({ e: e, ms: ms, year: Math.min.apply(null, ys), yearMax: Math.max.apply(null, ys), title: e._t });
    });
    var byTitle = function (a, b) { return a.title[state.lang].localeCompare(b.title[state.lang], state.lang, { sensitivity: "base" }); };
    var sorters = {
      added: function (a, b) { return a.e._i - b.e._i; },
      yearDesc: function (a, b) { return (b.yearMax || b.year || 0) - (a.yearMax || a.year || 0) || byTitle(a, b); },
      yearAsc: function (a, b) { return (a.year || 9999) - (b.year || 9999) || byTitle(a, b); },
      az: byTitle,
      za: function (a, b) { return byTitle(b, a); },
    };
    list.sort(sorters[state.sort] || sorters.added);

    var normal = [], heavy = [];
    list.forEach(function (x) { (isHeavy(x.e) ? heavy : normal).push(x); });
    shown = normal.reduce(function (n, x) { return n + (x.ms ? (x.e.show ? 1 : x.ms.length) : 1); }, 0) +
      heavy.reduce(function (n, x) { return n + (x.ms ? (x.e.show ? 1 : x.ms.length) : 1); }, 0);

    $("#movies-count").textContent = t.count(shown, total);
    $("#movies-reset").hidden = !(state.q || state.genre || state.decade);
    $("#movie-grid").innerHTML = normal.length
      ? normal.map(function (x, i) { return x.ms ? packCard(x.e, x.ms, i < 4) : card(x.e, i < 4); }).join("")
      : '<p class="movies-empty">' + t.empty + "</p>";
    var heavySection = $("#heavy-list");
    if (heavySection) {
      heavySection.hidden = !heavy.length;
      if (heavy.length) {
        $("#heavy-title").textContent = t.heavyTitle;
        $("#heavy-grid").innerHTML = heavy.map(function (x, i) { return x.ms ? packCard(x.e, x.ms, false) : card(x.e, false); }).join("");
      }
    }
    watchPacks();
  }

  /* Панель пака: шире карточки, поэтому ставим её по центру карточки,
     но так, чтобы не вылезала за края сетки. */
  function placePanel(pack) {
    var grid = $("#movie-grid");
    var panel = pack.querySelector(".pack-panel");
    var gw = grid.clientWidth;
    var n = +pack.style.getPropertyValue("--n") || 3;
    var w = Math.min(gw, n * 150 + (n - 1) * 12 + 28);
    var cardLeft = pack.offsetLeft - grid.offsetLeft;
    var left = cardLeft + pack.offsetWidth / 2 - w / 2;
    left = Math.max(0, Math.min(left, gw - w));
    panel.style.width = w + "px";
    panel.style.left = left - cardLeft + "px";
    panel.style.transformOrigin = cardLeft - left + pack.offsetWidth / 2 + "px 30%";
  }

  function setOpen(pack, on) {
    document.querySelectorAll(".pack.open").forEach(function (p) {
      if (p !== pack || !on) { p.classList.remove("open"); p.querySelector(".pack-cover").setAttribute("aria-expanded", "false"); }
    });
    if (on && pack) {
      placePanel(pack);
      pack.classList.add("open");
      pack.querySelector(".pack-cover").setAttribute("aria-expanded", "true");
    }
  }

  function render() { renderControls(); renderList(); renderChannels(); }

  /* Галерея кадров: картинки грузятся только при открытии */
  var shots = { m: null, i: 0, from: null };
  function stillBase(m, i) { return "stills/" + m.imdb + "-" + (i + 1); }
  function showShot(i) {
    var m = shots.m, n = m.stills, t = UI[state.lang];
    shots.i = (i + n) % n;
    var b = stillBase(m, shots.i);
    var img = $("#shots-img");
    img.classList.remove("in", "loaded");
    void img.offsetWidth;
    img.onload = function () { img.classList.add("loaded"); };
    img.style.backgroundImage = "url(" + IMG + b + "-tiny.webp)";
    img.src = IMG + b + "-640.webp";
    img.srcset = srcset(b, [640, 1280]);
    img.alt = m._t[state.lang] + " — " + t.still + " " + (shots.i + 1);
    img.classList.add("in");
    $("#shots-n").textContent = shots.i + 1 + " / " + n;
    document.querySelectorAll(".shots-thumbs button").forEach(function (b, k) {
      b.setAttribute("aria-current", k === shots.i ? "true" : "false");
    });
    var pre = new Image();
    pre.sizes = img.sizes;
    pre.srcset = srcset(stillBase(m, (shots.i + 1) % n), [640, 1280]);
  }
  function openShots(m, from) {
    var t = UI[state.lang], d = $("#movie-shots");
    shots.m = m; shots.from = from;
    $("#shots-title").textContent = m._t[state.lang];
    $("#shots-year").textContent = yearText(m);
    $("#shots-imdb").href = imdbUrl(m.imdb);
    $("#shots-prev").setAttribute("aria-label", t.prev);
    $("#shots-next").setAttribute("aria-label", t.next);
    $("#shots-close").setAttribute("aria-label", t.close);
    var th = "";
    for (var k = 0; k < m.stills; k++) {
      th += '<button type="button" data-i="' + k + '" aria-label="' + t.still + " " + (k + 1) + '" style="background-image:url(' + IMG + stillBase(m, k) +
        '-tiny.webp)"><img src="' + IMG + stillBase(m, k) + '-320.webp" alt="" width="320" height="180" decoding="async" /></button>';
    }
    $(".shots-thumbs").innerHTML = th;
    showShot(0);
    d.showModal();
  }
  function initShots() {
    var d = $("#movie-shots");
    $("#shots-prev").addEventListener("click", function () { showShot(shots.i - 1); });
    $("#shots-next").addEventListener("click", function () { showShot(shots.i + 1); });
    $("#shots-close").addEventListener("click", function () { d.close(); });
    $(".shots-thumbs").addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (b) showShot(+b.dataset.i);
    });
    d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
    d.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") showShot(shots.i - 1);
      if (e.key === "ArrowRight") showShot(shots.i + 1);
    });
    d.addEventListener("close", function () { if (shots.from && document.contains(shots.from)) shots.from.focus(); });
    var x0 = null;
    d.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    d.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) showShot(shots.i + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    $("#movies-q").addEventListener("input", function (e) { state.q = e.target.value; renderList(); });
    $("#movies-genre").addEventListener("change", function (e) { state.genre = e.target.value; renderList(); });
    $("#movies-decade").addEventListener("change", function (e) { state.decade = e.target.value; renderList(); });
    $("#movies-sort").addEventListener("change", function (e) { state.sort = e.target.value; renderList(); });
    $("#movies-reset").addEventListener("click", function () {
      state.q = state.genre = state.decade = "";
      $("#movies-q").value = "";
      render();
    });
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.addEventListener("click", function () {
        state.lang = b.dataset.lang;
        try { localStorage.setItem("movies-lang", state.lang); } catch (e) {}
        render();
      });
    });
    /* глобальный тоггл в сайдбаре */
    window.addEventListener("site-lang", function (e) {
      if (e.detail !== state.lang) {
        state.lang = e.detail;
        try { localStorage.setItem("movies-lang", state.lang); } catch (err) {}
        render();
      }
    });
    var grid = $("#movie-grid");
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".pack") && !e.target.closest("#movie-shots")) setOpen(null, false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !$("#movie-shots").open) setOpen(null, false);
    });
    window.addEventListener("resize", function () { setOpen(null, false); });
    grid.addEventListener("click", function (e) {
      var cover = e.target.closest(".pack-cover");
      if (cover) {
        var p = cover.closest(".pack");
        setOpen(p, !p.classList.contains("open"));
        return;
      }
      var shot = e.target.closest(".has-shots");
      if (shot) { openShots(byId[shot.dataset.imdb], shot); return; }
      if (e.target.closest(".pack-close")) { setOpen(null, false); return; }
      var g = e.target.closest(".movie-genre");
      if (!g) return;
      state.genre = state.genre === g.dataset.genre ? "" : g.dataset.genre;
      render();
      $("#movies-controls").scrollIntoView({ block: "nearest" });
    });
    /* снимаем прозрачность по мере загрузки картинок (фон уже виден) */
    document.addEventListener("load", function (e) {
      if (e.target.tagName === "IMG" && e.target.classList.contains("blurimg")) e.target.classList.add("loaded");
    }, true);
    initShots();
    render();
    packTimer();
  });
})();
