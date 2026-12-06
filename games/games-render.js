(function () {
  var GENRES_RU = {
    Action: "Экшен", Adventure: "Приключения", Comedy: "Комедия", Horror: "Хоррор",
    Mystery: "Детектив", Narrative: "Сюжетная", Platformer: "Платформер",
    Puzzle: "Головоломка", RPG: "РПГ", Shooter: "Шутер", Simulation: "Симулятор",
    Strategy: "Стратегия", Survival: "Выживание", "City Builder": "Градостроительный симулятор",
    "Point & Click": "Квест",
  };
  var UI = {
    en: {
      title: "🎮 Games I've played",
      intro: "A personal shelf of favorites, finished games, and things that stuck with me. Click a pack to see what's inside.",
      home: "← back to résumé",
      movies: "🎬 Movies",
      search: "Search games…",
      genre: "Genre",
      decade: "Decade",
      sort: "Sort",
      all: "All",
      reset: "Reset",
      empty: "Nothing found. Try another search or filter.",
      packHint: "click to open",
      close: "Close",
      store: "Steam ↗",
      top: "★ top",
      sorts: {
        added: "Recently added",
        yearDesc: "Year: newest",
        yearAsc: "Year: oldest",
        az: "Title: A → Z",
        za: "Title: Z → A",
      },
      count: function (n, total) {
        return n === total ? n + (n === 1 ? " game" : " games") : n + " of " + total + " games";
      },
      decadeLabel: function (year) { return year + "s"; },
    },
    ru: {
      title: "🎮 Игры, которые мне запомнились",
      intro: "Личная полка любимого, пройденного и просто запомнившегося. Пак открывается кликом — внутри все части.",
      home: "← на главную",
      movies: "🎬 Фильмы",
      search: "Поиск игр…",
      genre: "Жанр",
      decade: "Десятилетие",
      sort: "Сортировка",
      all: "Все",
      reset: "Сбросить",
      empty: "Ничего не нашлось. Попробуй другой поиск или фильтр.",
      packHint: "нажми, чтобы открыть",
      close: "Закрыть",
      store: "Steam ↗",
      top: "★ охуенный",
      sorts: {
        added: "Недавно добавленные",
        yearDesc: "Год: сначала новые",
        yearAsc: "Год: сначала старые",
        az: "Название: А → Я",
        za: "Название: Я → А",
      },
      count: function (n, total) {
        function word(value) {
          return value % 10 === 1 && value % 100 !== 11 ? "игра" :
            value % 10 >= 2 && value % 10 <= 4 && (value % 100 < 10 || value % 100 >= 20) ? "игры" : "игр";
        }
        return n === total ? n + " " + word(n) : n + " из " + total + (total === 1 ? " игры" : " игр");
      },
      decadeLabel: function (year) { return year + "-е"; },
    },
  };

  var state = { lang: "en", q: "", genre: "", decade: "", sort: "added" };
  try { state.lang = (localStorage.getItem("site-lang") || localStorage.getItem("games-lang")) === "ru" ? "ru" : "en"; } catch (e) {}

  function $(selector) { return document.querySelector(selector); }
  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function titles(value) {
    value = typeof value === "string" ? { en: value } : value || {};
    return { en: value.en || value.ru || "", ru: value.ru || value.en || "" };
  }
  function allGames() {
    return (window.GAMES || []).reduce(function (all, entry) {
      return all.concat(entry.games || [entry]);
    }, []);
  }
  function totalCount(list) {
    return list.reduce(function (total, entry) { return total + (entry.games ? entry.games.length : 1); }, 0);
  }
  var total = totalCount(window.GAMES || []);
  var IMG = "/games/img/";

  function decadeOf(game) { return game.year ? Math.floor(game.year / 10) * 10 : null; }
  function yearRange(list) {
    var years = list.reduce(function (all, game) {
      if (game.year) all.push(game.year);
      if (game.yearEnd) all.push(game.yearEnd);
      return all;
    }, []);
    if (!years.length) return "";
    var first = Math.min.apply(null, years);
    var last = Math.max.apply(null, years);
    return first === last ? String(first) : first + "–" + last;
  }
  function gameYearText(game) {
    if (!game.year) return "";
    return game.yearEnd && game.yearEnd !== game.year ? game.year + "–" + game.yearEnd : String(game.year);
  }
  function genreName(genre) { return state.lang === "ru" ? GENRES_RU[genre] || genre : genre; }
  function displayTitle(value) { return titles(value)[state.lang]; }
  function noteText(note) {
    if (!note) return "";
    return typeof note === "string" ? note : note[state.lang] || note.en || note.ru || "";
  }
  function qualityBadge(game) {
    return game.quality === "top" ? '<span class="movie-quality q-top">' + esc(UI[state.lang].top) + "</span>" : "";
  }
  function yearBadge(game) {
    var year = gameYearText(game);
    return year ? '<span class="movie-badge">' + esc(year) + "</span>" : "";
  }
  function coverImage(game, eager, sizes) {
    var title = titles(game.title);
    if (game.cover === false) {
      return '<span class="movie-vhs" style="--hue:' + hue(title.en) + '"><span class="vhs-title">' +
        esc(title[state.lang]) + '</span><span class="vhs-label">' + esc(game.year || "") + " · PC</span></span>";
    }
    var base = "covers/" + (game.cover || game.id);
    return '<img class="blurimg" style="background-image:url(' + IMG + base + '-tiny.webp)" src="' + IMG + base + '-200.webp"' +
      ' srcset="' + IMG + base + '-200.webp 200w, ' + IMG + base + '-400.webp 400w"' +
      ' sizes="' + (sizes || "(max-width: 600px) 46vw, 190px") + '"' +
      ' alt="' + esc(title[state.lang] + (game.year ? " (" + game.year + ")" : "") + " — cover") + '"' +
      (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async" width="200" height="300" />';
  }
  function hue(value) {
    var h = 0;
    for (var i = 0; i < value.length; i++) h = (h * 31 + value.charCodeAt(i)) % 360;
    return h;
  }

  function card(game, eager, sizes) {
    var title = titles(game.title);
    var note = noteText(game.note);
    return '<article class="movie-card game-card' + (game.cover === false ? " vhs" : "") + '">' +
      '<div class="movie-poster">' + coverImage(game, eager, sizes) + yearBadge(game) + "</div>" +
      '<div class="movie-caption">' +
        '<h3 class="movie-title">' + esc(title[state.lang]) + "</h3>" +
        '<div class="movie-caption-row">' +
          qualityBadge(game) +
          (game.store ? '<span class="movie-imdb"><a href="' + esc(game.store) + '" target="_blank" rel="noopener">' + UI[state.lang].store + "</a></span>" : "") +
        "</div>" +
      "</div>" +
      (note ? '<p class="movie-review game-note">' + esc(note) + "</p>" : "") +
    "</article>";
  }

  function layerPositions(count) {
    if (count === 2) return ["l3", "l1"];
    if (count < 2) return ["l2"];
    var positions = ["l2", "l3"];
    for (var i = 3; i < count; i++) positions.push("lh");
    positions.push("l1");
    return positions;
  }
  function packCard(entry, list, eager) {
    var title = titles(entry.title);
    var positions = layerPositions(list.length);
    var layers = list.map(function (game, i) {
      return '<span class="pack-layer ' + positions[i] + '">' +
        coverImage(game, eager && i < 3, "(max-width: 600px) 31vw, 125px") + "</span>";
    }).join("");
    var years = yearRange(list);
    var columns = Math.min(list.length, 5);
    var mobileColumns = Math.min(list.length, 3);
    var note = noteText(entry.note);
    return '<article class="movie-card pack game-pack" data-pack="' + esc(entry.pack) +
      '" style="--n:' + columns + ";--mcols:" + mobileColumns + '">' +
      '<button type="button" class="pack-cover" aria-expanded="false" aria-label="' + esc(title[state.lang]) + '">' +
        layers +
        '<span class="pack-count">×' + list.length + "</span>" +
        (years ? '<span class="movie-badge">' + esc(years) + "</span>" : "") +
      "</button>" +
      '<div class="movie-caption">' +
        '<h3 class="movie-title">' + esc(title[state.lang]) + "</h3>" +
        '<div class="movie-caption-row">' + qualityBadge(entry) +
          '<span class="pack-hint">🎮 ' + esc(UI[state.lang].packHint) + "</span>" +
        "</div>" +
      "</div>" +
      (note ? '<p class="movie-review game-note">' + esc(note) + "</p>" : "") +
      '<div class="pack-panel" role="region" aria-label="' + esc(title[state.lang]) + '">' +
        '<div class="pack-panel-head"><span>🎮 ' + esc(title[state.lang]) +
          (years ? ' <span class="pack-years">' + esc(years) + "</span>" : "") + "</span>" +
          '<button type="button" class="pack-close" aria-label="' + UI[state.lang].close + '">✕</button></div>' +
        '<div class="pack-grid">' +
          list.map(function (game) { return card(game, false, "(max-width: 600px) 30vw, 150px"); }).join("") +
        "</div>" +
      "</div>" +
    "</article>";
  }

  function options(select, items, current) {
    select.innerHTML = items.map(function (item) {
      return '<option value="' + esc(item[0]) + '"' + (item[0] === current ? " selected" : "") + ">" +
        esc(item[1]) + "</option>";
    }).join("");
  }
  function renderControls() {
    var text = UI[state.lang];
    document.documentElement.lang = state.lang;
    $("#games-title").textContent = text.title;
    $("#games-text").textContent = text.intro;
    $("#games-home").textContent = text.home;
    $("#games-movies").textContent = text.movies;
    $("#games-q").placeholder = text.search;
    $("#games-reset").textContent = text.reset;
    $("#games-genre-label").textContent = text.genre;
    $("#games-decade-label").textContent = text.decade;
    $("#games-sort-label").textContent = text.sort;
    document.querySelectorAll(".lang-switch button").forEach(function (button) {
      button.setAttribute("aria-pressed", button.dataset.lang === state.lang ? "true" : "false");
    });

    var genres = {};
    var decades = {};
    allGames().forEach(function (game) {
      (game.genres || []).forEach(function (genre) { genres[genre] = true; });
      var decade = decadeOf(game);
      if (decade) decades[decade] = true;
    });
    options($("#games-genre"), [["", text.all]].concat(Object.keys(genres).map(function (genre) {
      return [genre, genreName(genre)];
    }).sort(function (a, b) { return a[1].localeCompare(b[1], state.lang); })), state.genre);
    options($("#games-decade"), [["", text.all]].concat(Object.keys(decades).sort().reverse().map(function (decade) {
      return [decade, text.decadeLabel(decade)];
    })), state.decade);
    options($("#games-sort"), Object.keys(text.sorts).map(function (key) {
      return [key, text.sorts[key]];
    }), state.sort);
  }

  function matches(game, packTitle) {
    if (state.genre && (game.genres || []).indexOf(state.genre) < 0) return false;
    if (state.decade && String(decadeOf(game)) !== state.decade) return false;
    if (!state.q) return true;
    var title = titles(game.title);
    return (title.en + " " + title.ru + " " + (packTitle || "")).toLowerCase().indexOf(state.q) >= 0;
  }
  function bounds(list) {
    var years = list.reduce(function (all, game) {
      if (game.year) all.push(game.year);
      if (game.yearEnd) all.push(game.yearEnd);
      return all;
    }, []);
    return years.length ? { min: Math.min.apply(null, years), max: Math.max.apply(null, years) } : { min: 9999, max: 0 };
  }
  function renderList() {
    var query = state.q.trim().toLowerCase();
    state.q = query;
    var visible = [];
    var shown = 0;
    (window.GAMES || []).forEach(function (entry, index) {
      if (!entry.games) {
        if (matches(entry)) {
          var range = bounds([entry]);
          visible.push({ entry: entry, index: index, year: range.min, yearMax: range.max });
          shown++;
        }
        return;
      }
      var packTitle = titles(entry.title).en + " " + titles(entry.title).ru;
      var games = entry.games.filter(function (game) { return matches(game, packTitle); });
      if (!games.length) return;
      var packRange = bounds(games);
      visible.push({ entry: entry, games: games, index: index, year: packRange.min, yearMax: packRange.max });
      shown += games.length;
    });

    var titleSort = function (a, b) {
      return displayTitle(a.entry.title).localeCompare(displayTitle(b.entry.title), state.lang, { sensitivity: "base" });
    };
    var sorters = {
      added: function (a, b) { return a.index - b.index; },
      yearDesc: function (a, b) { return b.yearMax - a.yearMax || titleSort(a, b); },
      yearAsc: function (a, b) { return a.year - b.year || titleSort(a, b); },
      az: titleSort,
      za: function (a, b) { return titleSort(b, a); },
    };
    visible.sort(sorters[state.sort] || sorters.added);
    $("#games-count").textContent = UI[state.lang].count(shown, total);
    $("#games-reset").hidden = !(state.q || state.genre || state.decade);
    $("#games-grid").innerHTML = visible.length
      ? visible.map(function (item, index) {
        return item.games
          ? packCard(item.entry, item.games, index < 4)
          : card(item.entry, index < 4);
      }).join("")
      : '<p class="movies-empty">' + UI[state.lang].empty + "</p>";
    watchPacks();
  }

  function placePanel(pack) {
    var grid = $("#games-grid");
    var panel = pack.querySelector(".pack-panel");
    var gridWidth = grid.clientWidth;
    var columns = +pack.style.getPropertyValue("--n") || 3;
    var width = Math.min(gridWidth, columns * 150 + (columns - 1) * 12 + 28);
    var cardLeft = pack.offsetLeft - grid.offsetLeft;
    var left = cardLeft + pack.offsetWidth / 2 - width / 2;
    left = Math.max(0, Math.min(left, gridWidth - width));
    panel.style.width = width + "px";
    panel.style.left = left - cardLeft + "px";
    panel.style.transformOrigin = cardLeft - left + pack.offsetWidth / 2 + "px 30%";
  }
  function setOpen(pack, on) {
    document.querySelectorAll("#games-grid .pack.open").forEach(function (openPack) {
      if (openPack !== pack || !on) {
        openPack.classList.remove("open");
        openPack.querySelector(".pack-cover").setAttribute("aria-expanded", "false");
      }
    });
    if (on && pack) {
      placePanel(pack);
      pack.classList.add("open");
      pack.querySelector(".pack-cover").setAttribute("aria-expanded", "true");
    }
  }

  function rotatePack(pack) {
    var layers = pack.querySelectorAll(".pack-layer");
    var count = layers.length;
    if (count < 2) return;
    var positions = layerPositions(count);
    var step = (+pack.dataset.step || 0) + 1;
    pack.dataset.step = step;
    layers.forEach(function (layer, index) {
      layer.className = "pack-layer " + positions[(index - step % count + count) % count];
    });
  }
  var visiblePacks = new Set();
  var packObserver = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      visiblePacks[entry.isIntersecting ? "add" : "delete"](entry.target);
    });
  }) : null;
  function watchPacks() {
    if (!packObserver) return;
    packObserver.disconnect();
    visiblePacks.clear();
    document.querySelectorAll("#games-grid > .pack").forEach(function (pack) {
      packObserver.observe(pack);
    });
  }
  function startPackShuffle() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var tick = 0;
    setInterval(function () {
      tick++;
      if (document.hidden) return;
      document.querySelectorAll("#games-grid > .pack").forEach(function (pack, index) {
        if (tick % 3 === index % 3 && visiblePacks.has(pack) &&
            !pack.classList.contains("open") && !pack.matches(":hover")) rotatePack(pack);
      });
    }, 1000);
  }

  document.addEventListener("DOMContentLoaded", function () {
    $("#games-q").addEventListener("input", function (event) {
      state.q = event.target.value;
      renderList();
    });
    $("#games-genre").addEventListener("change", function (event) {
      state.genre = event.target.value;
      renderList();
    });
    $("#games-decade").addEventListener("change", function (event) {
      state.decade = event.target.value;
      renderList();
    });
    $("#games-sort").addEventListener("change", function (event) {
      state.sort = event.target.value;
      renderList();
    });
    $("#games-reset").addEventListener("click", function () {
      state.q = state.genre = state.decade = "";
      $("#games-q").value = "";
      renderControls();
      renderList();
    });
    document.querySelectorAll(".lang-switch button").forEach(function (button) {
      button.addEventListener("click", function () {
        state.lang = button.dataset.lang;
        try { localStorage.setItem("games-lang", state.lang); } catch (e) {}
        render();
      });
    });
    /* глобальный тоггл в сайдбаре */
    window.addEventListener("site-lang", function (e) {
      if (e.detail !== state.lang) {
        state.lang = e.detail;
        try { localStorage.setItem("games-lang", state.lang); } catch (err) {}
        render();
      }
    });
    document.addEventListener("click", function (event) {
      if (!event.target.closest("#games-grid .pack")) setOpen(null, false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(null, false);
    });
    $("#games-grid").addEventListener("click", function (event) {
      var cover = event.target.closest(".pack-cover");
      if (cover) {
        var pack = cover.closest(".pack");
        setOpen(pack, !pack.classList.contains("open"));
        return;
      }
      if (event.target.closest(".pack-close")) {
        setOpen(null, false);
        return;
      }
    });
    document.addEventListener("load", function (event) {
      if (event.target.tagName === "IMG" && event.target.classList.contains("blurimg")) {
        event.target.classList.add("loaded");
      }
    }, true);
    window.addEventListener("resize", function () { setOpen(null, false); });
    render();
    startPackShuffle();
  });

  function render() { renderControls(); renderList(); }
})();
