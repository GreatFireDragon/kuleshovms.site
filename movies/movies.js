/* Список фильмов и сериалов для страницы /movies/. Новые — в начало массива.
   Добавить фильм: python3 scripts/movie_fetch.py tt0158983 — скачает постер и кадры
   в movies/img/ и напечатает готовую запись.
   Поля:
     imdb    — id с IMDb (tt0072890), обязательно; по нему же ищутся картинки:
               movies/img/posters/<imdb>-{200,400}.webp, movies/img/stills/<imdb>-<n>-{320,640,1280}.webp
     title   — { en: "...", ru: "..." }, обязательно (en — оригинальное)
     year    — год (у сериала — год начала, yearEnd — год конца)
     type    — "series" для сериалов, у фильмов не нужно
     genres  — жанры по-английски, как на IMDb (перевод — GENRES_RU в movies-render.js)
     stills  — сколько кадров скачано (0 — галереи нет)
     poster  — false, если постера нет (будет нарисована кассета)
     review  — по желанию: строка или { en: "...", ru: "..." }
     top     — true, если прям ебать супер (плашка «топ» на карточке)
     seasons — у сериала: годы каждого сезона, [[2012, 2013], [2014]] — карточка станет паком сезонов
     tags    — мои теги вида: "series", "anime", "mult" (можно несколько)
     quality — моя оценка: "heavy" (тяжёлый, но ебейший), "cool" (пиздатый/норм), "top" (охуенный, высшая награда)
     heavy   — true, если тяжёлое, но важное к просмотру (плашка «тяжёлое»)
     img     — имя картинки, если не совпадает с imdb (например, сезоны одного сериала)
     url     — своя ссылка вместо страницы IMDb по imdb
   Пак (несколько фильмов в одной карточке, раскрывается по клику):
     { pack: "id-латиницей", title: { en: "... Pack", ru: "Пак ..." }, review: "...", movies: [ фильмы как выше ] }
   После правки поднять ?v= у movies.js в movies/index.html. */
window.MOVIES = [
  {
    imdb: "tt10767426",
    title: { en: "The Text", ru: "Текст" },
    year: 2019,
    genres: ["Drama", "Thriller"],
    quality: "heavy",
    review: { en: "Based on Glukhovsky's novel. Brutal.", ru: "По роману Глуховского. Жёсткий." },
  },
  {
    imdb: "tt0093779",
    title: { en: "The Princess Bride", ru: "Принцесса-невеста" },
    year: 1987,
    genres: ["Adventure", "Comedy", "Family"],
  },
  {
    imdb: "tt15466426",
    quality: "top",
    title: { en: "Everybody Hates Johan", ru: "Все ненавидят Йохана" },
    year: 2022,
    genres: ["Comedy"],
    top: true,
  },
  {
    imdb: "tt0480025",
    title: { en: "This Is England", ru: "Это Англия" },
    year: 2006,
    genres: ["Crime", "Drama"],
    heavy: true,
  },
  {
    imdb: "tt0180093",
    title: { en: "Requiem for a Dream", ru: "Реквием по мечте" },
    year: 2000,
    genres: ["Drama"],
    heavy: true,
  },
  {
    imdb: "tt1192431",
    title: { en: "We Are from the Future", ru: "Мы из будущего" },
    year: 2008,
    genres: ["Action", "Drama", "Fantasy", "War"],
    heavy: true,
  },
  {
    pack: "miyazaki",
    title: { en: "Hayao Miyazaki Pack", ru: "Пак Хаяо Миядзаки" },
    movies: [
      { imdb: "tt0096283", title: { en: "My Neighbor Totoro", ru: "Мой сосед Тоторо" }, year: 1988, genres: ["Animation", "Adventure", "Family"], tags: ["anime"], quality: "cool" },
      { imdb: "tt0104652", title: { en: "Porco Rosso", ru: "Порко Россо" }, year: 1992, genres: ["Animation", "Adventure", "Comedy"], tags: ["anime"], quality: "cool" },
      { imdb: "tt0245429", title: { en: "Spirited Away", ru: "Унесённые призраками" }, year: 2001, genres: ["Animation", "Adventure", "Family"], tags: ["anime"], quality: "cool" },
    ],
  },
  {
    imdb: "tt2359704",
    tags: ["series", "anime"],
    title: { en: "JoJo's Bizarre Adventure", ru: "Невероятное приключение ДжоДжо" },
    type: "series",
    genres: ["Animation", "Action", "Adventure"],
    seasons: [[2012, 2013], [2014, 2015], [2016]],
  },
  {
    pack: "weed",
    title: { en: "Weed Pack", ru: "Пак про травку" },
    review: {
      en: "I'm against drugs, but these films are amazing.",
      ru: "Я против наркотиков, но фильмы замечательные.",
    },
    movies: [
      {
        imdb: "tt0910936",
        quality: "cool",
        title: { en: "Pineapple Express", ru: "Ананасовый экспресс" },
        year: 2008,
        genres: ["Action", "Comedy", "Crime"],
      },
      {
        imdb: "tt1247667",
        quality: "cool",
        title: { en: "High School", ru: "Крутые кексы" },
        year: 2010,
        genres: ["Comedy"],
      },
    ],
  },
  {
    imdb: "tt0151804",
    quality: "top",
    title: { en: "Office Space", ru: "Офисное пространство" },
    year: 1999,
    genres: ["Comedy"],
    top: true,
    review: { en: "Just fucking love it.", ru: "Просто обожаю." },
  },
  {
    imdb: "tt5323662",
    quality: "top",
    tags: ["anime"],
    title: { en: "A Silent Voice", ru: "Форма голоса" },
    year: 2016,
    genres: ["Animation", "Drama", "Romance"],
  },
  {
    imdb: "tt7236034",
    quality: "top",
    tags: ["anime"],
    title: { en: "I Want to Eat Your Pancreas", ru: "Хочу съесть твою поджелудочную" },
    year: 2018,
    genres: ["Animation", "Drama", "Romance"],
    review: { en: "10/10.", ru: "10/10." },
  },
  {
    pack: "shinkai",
    title: { en: "Makoto Shinkai Pack", ru: "Пак Макото Синкая" },
    top: true,
    review: { en: "SHINKAI IS GOD", ru: "СИНКАЙ БОГ" },
    movies: [
      {
        imdb: "tt5311514",
        quality: "cool",
        tags: ["anime"],
        title: { en: "Your Name.", ru: "Твоё имя" },
        year: 2016,
        genres: ["Animation", "Drama", "Fantasy"],
      },
      {
        imdb: "tt9426210",
        quality: "cool",
        tags: ["anime"],
        title: { en: "Weathering with You", ru: "Дитя погоды" },
        year: 2019,
        genres: ["Animation", "Drama", "Fantasy"],
      },
    ],
  },
  {
    pack: "shrek",
    title: { en: "Shrek Pack", ru: "Пак «Шрек»" },
    review: "Shrek is love, Shrek is life...",
    movies: [
      {
        imdb: "tt0126029",
        tags: ["mult"],
        title: { en: "Shrek", ru: "Шрек" },
        year: 2001,
        genres: ["Animation", "Adventure", "Comedy"],
      },
      {
        imdb: "tt0298148",
        tags: ["mult"],
        title: { en: "Shrek 2", ru: "Шрек 2" },
        year: 2004,
        genres: ["Animation", "Adventure", "Comedy"],
      },
      {
        imdb: "tt0413267",
        tags: ["mult"],
        title: { en: "Shrek the Third", ru: "Шрек Третий" },
        year: 2007,
        genres: ["Animation", "Adventure", "Comedy"],
      },
      {
        imdb: "tt0892791",
        tags: ["mult"],
        title: { en: "Shrek Forever After", ru: "Шрек навсегда" },
        year: 2010,
        genres: ["Animation", "Adventure", "Comedy"],
      },
    ],
  },
  {
    imdb: "tt1305826",
    tags: ["series", "mult"],
    title: { en: "Adventure Time", ru: "Время приключений" },
    type: "series",
    genres: ["Animation", "Adventure", "Comedy"],
    seasons: [[2010], [2010, 2011], [2011, 2012], [2012], [2012, 2014], [2014, 2015], [2015, 2016], [2016, 2017], [2017], [2017, 2018]],
  },
  {
    imdb: "tt1031283",
    tags: ["series", "mult"],
    title: { en: "Superjail!", ru: "Супертюрьма!" },
    type: "series",
    genres: ["Animation", "Action", "Comedy"],
    seasons: [[2007, 2008], [2011], [2012], [2014]],
  },
  {
    imdb: "tt2950342",
    tags: ["series", "mult"],
    title: { en: "Mr. Pickles", ru: "Мистер Пиклз" },
    type: "series",
    genres: ["Animation", "Comedy", "Horror"],
    seasons: [[2013, 2014], [2016], [2018], [2019]],
  },
  {
    imdb: "tt0839188",
    tags: ["series", "mult"],
    title: { en: "Metalocalypse", ru: "Металлопокалипсис" },
    type: "series",
    genres: ["Animation", "Comedy", "Music"],
    seasons: [[2006], [2007, 2008], [2009, 2010], [2012], [2013]],
  },
  {
    pack: "ritchie",
    title: { en: "Guy Ritchie Pack", ru: "Пак Гая Ричи" },
    movies: [
      {
        imdb: "tt0120735",
        quality: "cool",
        title: { en: "Lock, Stock and Two Smoking Barrels", ru: "Карты, деньги, два ствола" },
        year: 1998,
        genres: ["Comedy", "Crime"],
      },
      {
        imdb: "tt0208092",
        quality: "cool",
        title: { en: "Snatch", ru: "Большой куш" },
        year: 2000,
        genres: ["Comedy", "Crime"],
      },
    ],
  },
  {
    pack: "tarantino",
    title: { en: "Quentin Tarantino Pack", ru: "Пак Квентина Тарантино" },
    movies: [
      {
        imdb: "tt0105236",
        quality: "cool",
        title: { en: "Reservoir Dogs", ru: "Бешеные псы" },
        year: 1992,
        genres: ["Crime", "Drama", "Thriller"],
      },
      {
        imdb: "tt0108399",
        quality: "cool",
        title: { en: "True Romance", ru: "Настоящая любовь" },
        year: 1993,
        genres: ["Crime", "Drama", "Romance"],
      },
      {
        imdb: "tt0110912",
        quality: "cool",
        title: { en: "Pulp Fiction", ru: "Криминальное чтиво" },
        year: 1994,
        genres: ["Crime", "Drama"],
      },
    ],
  },
  {
    imdb: "tt0158983",
    tags: ["mult"],
    title: { en: "South Park: Bigger, Longer & Uncut", ru: "Южный Парк: Большой, длинный, необрезанный" },
    year: 1999,
    genres: ["Animation", "Comedy", "Musical"],
  },
  {
    pack: "zahler",
    title: { en: "S. Craig Zahler Pack", ru: "Пак Крейга Залера" },
    review: {
      en: "Brutal, but fucking awesome. Very Tarantino vibes.",
      ru: "Жёсткие, но ебейшие, напоминают Тарантино.",
    },
    movies: [
      {
        imdb: "tt2494362",
        quality: "cool",
        title: { en: "Bone Tomahawk", ru: "Костяной томагавк" },
        year: 2015,
        genres: ["Horror", "Western", "Drama"],
      },
      {
        imdb: "tt5657856",
        quality: "cool",
        title: { en: "Brawl in Cell Block 99", ru: "Драка в блоке 99" },
        year: 2017,
        genres: ["Action", "Crime", "Drama"],
      },
      {
        imdb: "tt6491178",
        quality: "cool",
        title: { en: "Dragged Across Concrete", ru: "Закатать в асфальт" },
        year: 2018,
        genres: ["Crime", "Drama", "Thriller"],
      },
    ],
  },
  {
    pack: "lotr",
    title: { en: "The Lord of the Rings Pack", ru: "Пак «Властелин колец»" },
    movies: [
      {
        imdb: "tt0120737",
        quality: "cool",
        title: { en: "The Lord of the Rings: The Fellowship of the Ring", ru: "Властелин колец: Братство Кольца" },
        year: 2001,
        genres: ["Adventure", "Drama", "Fantasy"],
      },
      {
        imdb: "tt0167261",
        quality: "cool",
        title: { en: "The Lord of the Rings: The Two Towers", ru: "Властелин колец: Две крепости" },
        year: 2002,
        genres: ["Adventure", "Drama", "Fantasy"],
      },
      {
        imdb: "tt0167260",
        quality: "cool",
        title: { en: "The Lord of the Rings: The Return of the King", ru: "Властелин колец: Возвращение короля" },
        year: 2003,
        genres: ["Adventure", "Drama", "Fantasy"],
      },
    ],
  },
  {
    pack: "bttf",
    title: { en: "Back to the Future Pack", ru: "Пак «Назад в будущее»" },
    movies: [
      {
        imdb: "tt0088763",
        quality: "cool",
        title: { en: "Back to the Future", ru: "Назад в будущее" },
        year: 1985,
        genres: ["Adventure", "Comedy", "Sci-Fi"],
      },
      {
        imdb: "tt0096874",
        quality: "cool",
        title: { en: "Back to the Future Part II", ru: "Назад в будущее 2" },
        year: 1989,
        genres: ["Adventure", "Comedy", "Sci-Fi"],
      },
      {
        imdb: "tt0099088",
        quality: "cool",
        title: { en: "Back to the Future Part III", ru: "Назад в будущее 3" },
        year: 1990,
        genres: ["Adventure", "Comedy", "Sci-Fi", "Western"],
      },
    ],
  },
  {
    imdb: "tt0365830",
    quality: "top",
    title: { en: "Tenacious D in The Pick of Destiny", ru: "Tenacious D: Медиатор судьбы" },
    year: 2006,
    genres: ["Comedy", "Music", "Fantasy"],
  },
  {
    imdb: "tt0073629",
    quality: "top",
    title: { en: "The Rocky Horror Picture Show", ru: "Шоу ужасов Рокки Хоррора" },
    review: "LET'S DO THE TIME WARP AGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIN",
    year: 1975,
    genres: ["Comedy", "Horror", "Musical"],
  },
  {
    imdb: "tt0096256",
    quality: "top",
    title: { en: "They Live", ru: "Чужие среди нас" },
    year: 1988,
    genres: ["Action", "Horror", "Sci-Fi"],
  },
  {
    imdb: "tt0072890",
    quality: "top",
    title: { en: "Dog Day Afternoon", ru: "Собачий полдень" },
    year: 1975,
    genres: ["Biography", "Crime", "Drama"],
    top: true,
    review: {
      en: "Underrated classic. Almost nobody's heard of it — but it's a fucking great film.",
      ru: "Недооценённая классика: мало кто слышал, а это ебать супер фильм.",
    },
  },
];

/* Ютуб-каналы «на чём я вырос» — отдельная секция на странице /movies/.
   Поля: title {en,ru}, url, img (файл в movies/img/yt/), note {en,ru} — кто это. */
window.CHANNELS = [
  {
    title: { en: "Smosh (early)", ru: "СМОШ (ранний)" },
    url: "https://www.youtube.com/@Smosh",
    note: { en: "the original Smosh, before the split", ru: "оригинальный СМОШ, до разделения" },
    videos: [
      { id: "YD0nLVZeqto", title: "Smosh Winter Games Trailer | Behind The Scenes", img: "ytvids/smosh-YD0nLVZeqto.webp" },
      { id: "D6azmeRWwCc", title: "Smosh Winter Games 2026 Trailer", img: "ytvids/smosh-D6azmeRWwCc.webp" },
      { id: "9ifV8dQTeOs", title: "Thanksgiving Special | Behind The Scenes", img: "ytvids/smosh-9ifV8dQTeOs.webp" },
      { id: "FJmnGSPAL4A", title: "It's Giving Smosh | A Thanksgiving Special", img: "ytvids/smosh-FJmnGSPAL4A.webp" },
      { id: "fjv0u2V0q7o", title: "The Smosh Halloween Special (Unrated)", img: "ytvids/smosh-fjv0u2V0q7o.webp" },
      { id: "jm6wdIV8Cxk", title: "The Smosh Halloween Special | Behind The Scenes", img: "ytvids/smosh-jm6wdIV8Cxk.webp" }
    ],
  },
  {
    title: { en: "hotdiggedydemon", ru: "hotdiggedydemon" },
    url: "https://www.youtube.com/@hotdiggedydemon",
    note: { en: "Max Gilardi — PONY MOV and more", ru: "Макс Гиларди — PONY MOV и не только" },
    videos: [
      { id: "L54fnVf1L_E", title: "Can I Beat MIKE TYSON??", img: "ytvids/hotdiggedydemon-L54fnVf1L_E.webp" },
      { id: "dBHvcW7olPs", title: "Mario's Favorite Game", img: "ytvids/hotdiggedydemon-dBHvcW7olPs.webp" },
      { id: "We2MsKE5e3c", title: "What Is Fash Ism?", img: "ytvids/hotdiggedydemon-We2MsKE5e3c.webp" },
      { id: "NZ6FZFega8k", title: "Stimpson Q. Cat (PARODY)", img: "ytvids/hotdiggedydemon-NZ6FZFega8k.webp" },
      { id: "Y5TIAJnqGbA", title: "WOW, world's BIGGEST house of cards!! (2021 world record)", img: "ytvids/hotdiggedydemon-Y5TIAJnqGbA.webp" },
      { id: "L0eFLC0xBJg", title: "EATTHERICH.MOV", img: "ytvids/hotdiggedydemon-L0eFLC0xBJg.webp" }
    ],
  },
  {
    title: { en: "Rainbow Dash Presents", ru: "Rainbow Dash Presents" },
    url: "https://www.youtube.com/@DawnSomewhere",
    note: { en: "by Dawn Somewhere", ru: "от Dawn Somewhere" },
    videos: [
      { id: "cLn2l6UkxwQ", title: "Inglethom's Rise, Part 8", img: "ytvids/rainbowdash-cLn2l6UkxwQ.webp" },
      { id: "9KQQ2-BcAL8", title: "TRAILER: Rainbow Dash Presents: The Big Little Pony Hippo Film", img: "ytvids/rainbowdash-9KQQ2-BcAL8.webp" },
      { id: "tW9_qB5sK3o", title: "Inglethom's Rise, Part 7", img: "ytvids/rainbowdash-tW9_qB5sK3o.webp" },
      { id: "bcU4kw0zhDY", title: "Inglethom's Rise, Part 6", img: "ytvids/rainbowdash-bcU4kw0zhDY.webp" },
      { id: "JTVK0TIrgV4", title: "Article Read: Mister Bumpy He Goes Bump in the Night, Part 3", img: "ytvids/rainbowdash-JTVK0TIrgV4.webp" },
      { id: "nLml5AfbcdI", title: "Inglethom's Rise, Part 5", img: "ytvids/rainbowdash-nLml5AfbcdI.webp" }
    ],
  },
  {
    title: { en: "Joel Haver", ru: "Joel Haver" },
    url: "https://www.youtube.com/@Joel-Haver",
    note: { en: "rotoscope films & animations", ru: "ротоскоп-фильмы и анимации" },
    videos: [
      { id: "OBLOgitYbXg", title: "DIARRHEA UPDATE", img: "ytvids/joelhaver-OBLOgitYbXg.webp" },
      { id: "C9ECTlYUsWg", title: "The Best New Mount in Elden Ring", img: "ytvids/joelhaver-C9ECTlYUsWg.webp" },
      { id: "KxoppLofeZw", title: "How to Navigate an Argument With a Friend", img: "ytvids/joelhaver-KxoppLofeZw.webp" },
      { id: "PdqewxsCLlw", title: "YouTubers Can Make Movies?!?!", img: "ytvids/joelhaver-PdqewxsCLlw.webp" },
      { id: "9zc2zMHRppU", title: "This video was supposed to be simple.", img: "ytvids/joelhaver-9zc2zMHRppU.webp" },
      { id: "HrUXW0zT9Q4", title: "The Email", img: "ytvids/joelhaver-HrUXW0zT9Q4.webp" }
    ],
  },
];
