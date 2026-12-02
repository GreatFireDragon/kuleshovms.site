(function () {
  var CATS = [
    { key: "top", empty: "Пока пусто, но скоро будет жара." },
    { key: "ok", empty: "Пока пусто." },
  ];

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

  function card(m, isTop) {
    var url = esc(imdbUrl(m.imdb));
    var title = esc(m.title || "Без названия");
    var poster = m.poster
      ? '<img src="' + esc(m.poster) + '" alt="Постер: ' + title + '" loading="lazy" decoding="async" width="200" height="300" />'
      : '<span class="movie-vhs" style="--hue:' + hue(m.title || "") + '"><span class="vhs-title">' + title +
        '</span><span class="vhs-label">' + (m.year ? esc(m.year) + " · " : "") + "VHS</span></span>";
    return (
      '<article class="movie-card">' +
        '<a class="movie-poster" href="' + url + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">' +
          poster + (isTop ? '<span class="movie-badge">🔥 TOP</span>' : "") +
        "</a>" +
        '<div class="movie-info">' +
          '<h3 class="movie-title"><a href="' + url + '" target="_blank" rel="noopener">' + title + "</a></h3>" +
          (m.year ? '<span class="movie-year">' + esc(m.year) + "</span>" : "") +
          (m.review ? '<p class="movie-review">' + esc(m.review) + "</p>" : "") +
          '<div class="movie-imdb"><a href="' + url + '" target="_blank" rel="noopener">IMDb ↗</a></div>' +
        "</div>" +
      "</article>"
    );
  }

  document.addEventListener("DOMContentLoaded", function () {
    var data = window.MOVIES || {};
    CATS.forEach(function (c) {
      var list = data[c.key] || [];
      var grid = document.querySelector("#" + c.key + " .movie-grid");
      if (grid) {
        grid.innerHTML = list.length
          ? list.map(function (m) { return card(m, c.key === "top"); }).join("")
          : '<p class="movies-empty">' + c.empty + "</p>";
      }
      document.querySelectorAll('[data-count="' + c.key + '"]').forEach(function (el) {
        el.textContent = list.length;
      });
    });
  });
})();
