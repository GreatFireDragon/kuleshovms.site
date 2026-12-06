document.addEventListener("DOMContentLoaded", function () {
  // Page has finished loading. Now, do things.
  loadLayoutByPetraPixel();  
});

function loadLayoutByPetraPixel() {
  const mainEl = document.querySelector("main");
  if (!mainEl) return;

  mainEl.insertAdjacentHTML("beforebegin", headerHTML());

  mainEl.insertAdjacentHTML("afterbegin", sidebarHTML_normal());
  
  mainEl.insertAdjacentHTML("afterend", footerHTML());
  giveActiveClassToCurrentPage();
}

function headerHTML() {
  
    return `
    <!-- =============================================== -->
<!-- HEADER -->
<!-- =============================================== -->

<header>
  <a href="/index.html">
    <img src="/images/me/avatar-pixel.png" alt="KuleshovMS" width="70" height="70" class="pixel-avatar" fetchpriority="high" />
  </a>
  <h1>KuleshovMS</h1>
</header>
    `;
}

function sidebarHTML_normal() {
  // тот же адрес, что в <link rel="preload"> страницы — иначе предзагрузка пропадает зря
  let fileUrl = '/Layout/sidebar.html?v=31';

  fetch(fileUrl)
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.text();
    })
    .then(htmlContent => {
      document.querySelector('div.layout').insertAdjacentHTML('afterbegin', htmlContent);
      makeTickers();
      wireSudoku();
      wireTcoaal();
      if (window.I18N) I18N.apply(document.querySelector('div.layout'));
    })
    .catch(error => {
      console.error('Error loading the sidebar:', error);
    });

  return ``;
}

function footerHTML() {

  const currentYear = new Date().getFullYear();

  return `

      <!-- =============================================== -->
      <!-- FOOTER -->
      <!-- =============================================== -->

      <footer>
           KuleshovMS &copy; 2020-${currentYear} 
      </footer>`;
}

/* Do not edit anything below this line unless you know what you're doing. */

function giveActiveClassToCurrentPage() {
  const els = document.querySelectorAll("nav a");
  [...els].forEach((el) => {
    const href = el.getAttribute("href").replace(".html", "").replace("#", "");
    const pathname = window.location.pathname.replace("/public/", "");
    const currentHref = window.location.href.replace(".html", "") + "END";

	/* Homepage */
    if (href == "/" || href == "/index.html") {
      if (pathname == "/") {
        el.classList.add("active");
      }
    } else {
      /* Other pages */
      if (currentHref.includes(href + "END")) {
        el.classList.add("active");

        /* Subnavigation: */
		
        if (el.closest("details")) {
          el.closest("details").setAttribute("open", "open");
          el.closest("details").classList.add("active");
        }

        if (el.closest("ul")) {
          if (el.closest("ul").closest("ul")) {
          	el.closest("ul").closest("ul").classList.add("active");
          }
        }
      }
    }
  });
}

/* Бесконечная лента 88x31 вместо <marquee>: содержимое дублируется,
   лента сдвигается ровно на половину своей ширины и начинается заново —
   разрыва в конце не видно. */
function makeTickers() {
  document.querySelectorAll('marquee.img88x31, marquee.tech-stack-icons').forEach(function (mq) {
    var items = Array.prototype.slice.call(mq.children);
    var ticker = document.createElement('div');
    ticker.className = 'ticker88' + (mq.classList.contains('tech-stack-icons') ? ' tech-stack-icons' : '') + (mq.classList.contains('reverse') ? ' reverse' : '');
    var track = document.createElement('div');
    track.className = 'ticker88-track';
    // минимум 6 значков в половине ленты, чтобы она была шире сайдбара
    var copies = Math.max(1, Math.ceil(6 / items.length));
    for (var half = 0; half < 2; half++) {
      for (var c = 0; c < copies; c++) {
        items.forEach(function (el) {
          var clone = el.cloneNode(true);
          if (half === 1) clone.setAttribute('aria-hidden', 'true');
          // картинки ленты качаем, только когда лента подъехала к экрану (см. ниже)
          var imgs = clone.tagName === 'IMG' ? [clone] : Array.prototype.slice.call(clone.querySelectorAll('img'));
          imgs.forEach(function (i) { i.dataset.src = i.getAttribute('src'); i.removeAttribute('src'); i.loading = 'eager'; });
          track.appendChild(clone);
        });
      }
    }
    track.style.animationDuration = (items.length * copies * (mq.classList.contains('tech-stack-icons') ? 1.5 : 2.5)) + 's';
    ticker.appendChild(track);
    mq.replaceWith(ticker);
    watchTicker(ticker);
  });
}

// Лента вне экрана: картинки не грузим, анимацию ставим на паузу.
function watchTicker(ticker) {
  function load() {
    ticker.querySelectorAll('img[data-src]').forEach(function (i) { i.src = i.dataset.src; i.removeAttribute('data-src'); });
  }
  if (!('IntersectionObserver' in window)) return load();
  ticker.classList.add('off');
  new IntersectionObserver(function (es) {
    var on = es[0].isIntersecting;
    ticker.classList.toggle('off', !on);
    if (on) load();
  }, { rootMargin: '300px 0px' }).observe(ticker);
}

/* -------------------------------------------------------- */
/* Судоку: клик по бейджу открывает модалку с iframe          */
/* sudokupad (решается прямо на сайте).                       */
/* -------------------------------------------------------- */

function wireSudoku() {
  var img = document.getElementById("sidebar-sudoku");
  if (!img) return;
  var link = img.closest("a");
  if (!link) return;
  link.addEventListener("click", function (e) {
    e.preventDefault();
    openSudoku(link.href);
  });
}

function openSudoku(extHref) {
  if (document.getElementById("sudoku-overlay")) return;

  var css =
    "#sudoku-overlay{position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.6);display:flex;justify-content:center;align-items:center;backdrop-filter:blur(4px);padding:16px}" +
    ".sdk-card{background:#ead8be;color:#3d3831;border-radius:14px;border:4px solid #a39683;box-shadow:8px 8px 0 rgba(0,0,0,.4);padding:16px;font-family:'Anonymous Pro',monospace;text-align:center;width:min(94vw,720px);display:flex;flex-direction:column;max-height:94vh}" +
    ".sdk-card h3{margin:0 0 8px;font-family:Verdana,sans-serif}" +
    ".sdk-frame{width:100%;flex:1;min-height:420px;border:2px solid #a39683;border-radius:8px;background:#fff}" +
    ".sdk-actions{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px}" +
    ".sdk-actions button,.sdk-actions a{font:700 14px 'Anonymous Pro',monospace;border:2px solid #a39683;border-radius:8px;background:#fff8e6;color:#3d3831;cursor:pointer;padding:6px 14px;text-decoration:none;display:inline-block}" +
    ".sdk-actions button:hover,.sdk-actions a:hover{background:#f2e2a0}";

  var ov = document.createElement("div");
  ov.id = "sudoku-overlay";
  var style = document.createElement("style");
  style.textContent = css;
  ov.appendChild(style);

  var card = document.createElement("div");
  card.className = "sdk-card";
  card.innerHTML =
    '<h3 data-i18n="sb.sudoku">Сможешь решить судоку?</h3>' +
    '<iframe class="sdk-frame" src="' + extHref + '" title="Судоку на sudokupad" loading="lazy"></iframe>' +
    '<div class="sdk-actions">' +
      '<a href="' + extHref + '" target="_blank" rel="noopener" data-i18n="md.sdk.open">решать отдельно на sudokupad ↗</a>' +
      '<button class="sdk-close" data-i18n="md.close">закрыть</button>' +
    "</div>";
  ov.appendChild(card);
  document.body.appendChild(ov);
  if (window.I18N) I18N.apply(ov);

  function close() { ov.remove(); document.removeEventListener("keydown", onKey); }
  card.querySelector(".sdk-close").addEventListener("click", close);
  ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
  function onKey(e) { if (e.key === "Escape") close(); }
  document.addEventListener("keydown", onKey);
}

/* -------------------------------------------------------- */
/* TCOAAL: клик по бейджу → модалка с крупной картинкой и     */
/* подтверждением перехода в Steam (Steam запрещает iframe).  */
/* -------------------------------------------------------- */

function wireTcoaal() {
  var img = document.getElementById("sidebar-tcoaal");
  if (!img) return;
  var link = img.closest("a");
  if (!link) return;
  link.addEventListener("click", function (e) {
    e.preventDefault();
    openTcoaal(link.href);
  });
}

function openTcoaal(steamHref) {
  if (document.getElementById("tcoaal-overlay")) return;

  var css =
    "#tcoaal-overlay{position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.6);display:flex;justify-content:center;align-items:center;backdrop-filter:blur(4px);padding:16px}" +
    ".tc-card{background:#ead8be;color:#3d3831;border-radius:14px;border:4px solid #a39683;box-shadow:8px 8px 0 rgba(0,0,0,.4);padding:20px;font-family:'Anonymous Pro',monospace;text-align:center;width:min(94vw,520px)}" +
    ".tc-card h3{margin:0 0 12px;font-family:Verdana,sans-serif}" +
    ".tc-card img{width:100%;border-radius:8px;border:2px solid #a39683;display:block}" +
    ".tc-card p{margin:12px 0;font-size:.95em}" +
    ".tc-actions{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}" +
    ".tc-actions button,.tc-actions a{font:700 14px 'Anonymous Pro',monospace;border:2px solid #a39683;border-radius:8px;background:#fff8e6;color:#3d3831;cursor:pointer;padding:6px 14px;text-decoration:none;display:inline-block}" +
    ".tc-actions button:hover,.tc-actions a:hover{background:#f2e2a0}" +
    ".tc-actions .tc-go{background:#739854;color:#fff;border-color:#4c6b33}" +
    ".tc-actions .tc-go:hover{background:#5d8040}";

  var ov = document.createElement("div");
  ov.id = "tcoaal-overlay";
  var style = document.createElement("style");
  style.textContent = css;
  ov.appendChild(style);

  var card = document.createElement("div");
  card.className = "tc-card";
  card.innerHTML =
    "<h3>I love TCOAAL 🖤</h3>" +
    '<img src="/images/88x31/88x31_coffinHug.jpg" alt="The Coffin of Andy and Leyley" />' +
    '<p data-i18n="md.tc.p">The Coffin of Andy and Leyley — брат и сестра, каннибализм и сверхъестественная путанка. Отличная игра.</p>' +
    '<div class="tc-actions">' +
      '<a class="tc-go" href="' + steamHref + '" target="_blank" rel="noopener" data-i18n="md.tc.go">перейти на Steam ↗</a>' +
      '<button class="tc-close" data-i18n="md.tc.no">не надо</button>' +
    "</div>";
  ov.appendChild(card);
  document.body.appendChild(ov);
  if (window.I18N) I18N.apply(ov);

  function close() { ov.remove(); document.removeEventListener("keydown", onKey); }
  card.querySelector(".tc-close").addEventListener("click", close);
  ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
  function onKey(e) { if (e.key === "Escape") close(); }
  document.addEventListener("keydown", onKey);
}
