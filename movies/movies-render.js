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
      title: "🎬 Movies I've watched",
      intro: "A personal list, no pretending to be a critic. Just films I think are worth your evening. Click a card to open it on IMDb.",
      back: "← back to résumé",
      search: "Search…",
      genre: "Genre", decade: "Decade", sort: "Sort", all: "All",
      sorts: { added: "Recently added", yearDesc: "Year: newest", yearAsc: "Year: oldest", az: "Title: A → Z", za: "Title: Z → A" },
      count: function (n, t) { return n === t ? n + (n === 1 ? " film" : " films") : n + " of " + t; },
      empty: "Nothing found. Try other filters.",
      reset: "Reset",
      decadeLabel: function (d) { return d + "s"; },
    },
    ru: {
      title: "🎬 Кино, которое я посмотрел",
      intro: "Личный список без претензий на критику. Просто фильмы, на которые не жалко вечера. Клик по карточке — страница фильма на IMDb.",
      back: "← назад к резюме",
      search: "Поиск…",
      genre: "Жанр", decade: "Десятилетие", sort: "Сортировка", all: "Все",
      sorts: { added: "Недавно добавленные", yearDesc: "Год: сначала новые", yearAsc: "Год: сначала старые", az: "Название: А → Я", za: "Название: Я → А" },
      count: function (n, t) {
        var w = n % 10 === 1 && n % 100 !== 11 ? "фильм" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? "фильма" : "фильмов";
        return n === t ? n + " " + w : n + " из " + t;
      },
      empty: "Ничего не нашлось. Попробуй другие фильтры.",
      reset: "Сбросить",
      decadeLabel: function (d) { return d + "-е"; },
    },
  };

  var state = { lang: "en", q: "", genre: "", decade: "", sort: "added" };
  try { state.lang = localStorage.getItem("movies-lang") === "ru" ? "ru" : "en"; } catch (e) {}

  var movies = (window.MOVIES || []).map(function (m, i) {
    var t = typeof m.title === "string" ? { en: m.title } : m.title || {};
    return Object.assign({}, m, { _i: i, _t: { en: t.en || t.ru || "", ru: t.ru || t.en || "" } });
  });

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

  function card(m) {
    var url = esc(imdbUrl(m.imdb));
    var title = esc(m._t[state.lang]);
    var orig = state.lang === "ru" && m._t.en !== m._t.ru ? '<span class="movie-orig">' + esc(m._t.en) + "</span>" : "";
    var poster = m.poster
      ? '<img src="' + esc(m.poster) + '" alt="" loading="lazy" decoding="async" width="300" height="450" />'
      : '<span class="movie-vhs" style="--hue:' + hue(m._t.en) + '"><span class="vhs-title">' + title +
        '</span><span class="vhs-label">' + (m.year ? esc(m.year) + " · " : "") + "VHS</span></span>";
    var genres = (m.genres || []).map(function (g) {
      return '<button type="button" class="movie-genre" data-genre="' + esc(g) + '">' + esc(genreName(g)) + "</button>";
    }).join("");
    var r = review(m);
    return (
      '<article class="movie-card">' +
        '<a class="movie-poster" href="' + url + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">' +
          poster + (m.year ? '<span class="movie-badge">' + esc(m.year) + "</span>" : "") +
        "</a>" +
        '<div class="movie-info">' +
          '<h3 class="movie-title"><a href="' + url + '" target="_blank" rel="noopener">' + title + "</a></h3>" +
          orig +
          (genres ? '<div class="movie-genres">' + genres + "</div>" : "") +
          (r ? '<p class="movie-review">' + esc(r) + "</p>" : "") +
          '<div class="movie-imdb"><a href="' + url + '" target="_blank" rel="noopener">IMDb ↗</a></div>' +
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
    $("#movies-q").placeholder = t.search;
    $("#movies-reset").textContent = t.reset;
    $("#lbl-genre").textContent = t.genre;
    $("#lbl-decade").textContent = t.decade;
    $("#lbl-sort").textContent = t.sort;

    var genres = {};
    var decades = {};
    movies.forEach(function (m) {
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

  function renderList() {
    var t = UI[state.lang];
    var q = state.q.trim().toLowerCase();
    var list = movies.filter(function (m) {
      if (state.genre && (m.genres || []).indexOf(state.genre) < 0) return false;
      if (state.decade && String(decadeOf(m)) !== state.decade) return false;
      if (q && (m._t.en + " " + m._t.ru).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    var byTitle = function (a, b) { return a._t[state.lang].localeCompare(b._t[state.lang], state.lang, { sensitivity: "base" }); };
    var sorters = {
      added: function (a, b) { return a._i - b._i; },
      yearDesc: function (a, b) { return (b.year || 0) - (a.year || 0) || byTitle(a, b); },
      yearAsc: function (a, b) { return (a.year || 9999) - (b.year || 9999) || byTitle(a, b); },
      az: byTitle,
      za: function (a, b) { return byTitle(b, a); },
    };
    list.sort(sorters[state.sort] || sorters.added);

    $("#movies-count").textContent = t.count(list.length, movies.length);
    $("#movies-reset").hidden = !(state.q || state.genre || state.decade);
    $("#movie-grid").innerHTML = list.length ? list.map(card).join("") : '<p class="movies-empty">' + t.empty + "</p>";
  }

  function render() { renderControls(); renderList(); }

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
    $("#movie-grid").addEventListener("click", function (e) {
      var g = e.target.closest(".movie-genre");
      if (!g) return;
      state.genre = state.genre === g.dataset.genre ? "" : g.dataset.genre;
      render();
      $("#movies-controls").scrollIntoView({ block: "nearest" });
    });
    render();
  });
})();
