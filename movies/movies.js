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
   Пак (несколько фильмов в одной карточке, раскрывается по клику):
     { pack: "id-латиницей", title: { en: "... Pack", ru: "Пак ..." }, review: "...", movies: [ фильмы как выше ] }
   После правки поднять ?v= у movies.js в movies/index.html. */
window.MOVIES = [
  {
    pack: "miyazaki",
    title: { en: "Hayao Miyazaki Pack", ru: "Пак Хаяо Миядзаки" },
    movies: [
      { imdb: "tt0087544", title: { en: "Nausicaä of the Valley of the Wind", ru: "Навсикая из Долины ветров" }, year: 1984, genres: ["Animation", "Adventure", "Sci-Fi"], stills: 5 },
      { imdb: "tt0096283", title: { en: "My Neighbor Totoro", ru: "Мой сосед Тоторо" }, year: 1988, genres: ["Animation", "Adventure", "Family"], stills: 5 },
      { imdb: "tt0104652", title: { en: "Porco Rosso", ru: "Порко Россо" }, year: 1992, genres: ["Animation", "Adventure", "Comedy"], stills: 5 },
      { imdb: "tt0119698", title: { en: "Princess Mononoke", ru: "Принцесса Мононокэ" }, year: 1997, genres: ["Animation", "Adventure", "Fantasy"], stills: 5 },
      { imdb: "tt0245429", title: { en: "Spirited Away", ru: "Унесённые призраками" }, year: 2001, genres: ["Animation", "Adventure", "Family"], stills: 5 },
      { imdb: "tt0347149", title: { en: "Howl's Moving Castle", ru: "Ходячий замок" }, year: 2004, genres: ["Animation", "Adventure", "Family"], stills: 5 },
    ],
  },
  {
    imdb: "tt2359704",
    title: { en: "JoJo's Bizarre Adventure", ru: "Невероятное приключение ДжоДжо" },
    type: "series", year: 2012,
    genres: ["Animation", "Action", "Adventure"],
    review: { en: "First three seasons.", ru: "Первые три сезона." },
    stills: 5,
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
        title: { en: "Pineapple Express", ru: "Ананасовый экспресс" },
        year: 2008,
        genres: ["Action", "Comedy", "Crime"],
        stills: 5,
      },
      {
        imdb: "tt1247667",
        title: { en: "High School", ru: "Крутые кексы" },
        year: 2010,
        genres: ["Comedy"],
        stills: 5,
      },
    ],
  },
  {
    imdb: "tt0151804",
    title: { en: "Office Space", ru: "Офисное пространство" },
    year: 1999,
    genres: ["Comedy"],
    top: true,
    review: { en: "Just fucking love it.", ru: "Просто обожаю." },
    stills: 5,
  },
  {
    imdb: "tt5323662",
    title: { en: "A Silent Voice", ru: "Форма голоса" },
    year: 2016,
    genres: ["Animation", "Drama", "Romance"],
    stills: 5,
  },
  {
    imdb: "tt7236034",
    title: { en: "I Want to Eat Your Pancreas", ru: "Хочу съесть твою поджелудочную" },
    year: 2018,
    genres: ["Animation", "Drama", "Romance"],
    review: { en: "10/10.", ru: "10/10." },
    stills: 5,
  },
  {
    pack: "shinkai",
    title: { en: "Makoto Shinkai Pack", ru: "Пак Макото Синкая" },
    movies: [
      {
        imdb: "tt5311514",
        title: { en: "Your Name.", ru: "Твоё имя" },
        year: 2016,
        genres: ["Animation", "Drama", "Fantasy"],
        stills: 5,
      },
      {
        imdb: "tt9426210",
        title: { en: "Weathering with You", ru: "Дитя погоды" },
        year: 2019,
        genres: ["Animation", "Drama", "Fantasy"],
        stills: 5,
      },
    ],
  },
  {
    pack: "shrek",
    title: { en: "Shrek Pack", ru: "Пак «Шрек»" },
    movies: [
      {
        imdb: "tt0126029",
        title: { en: "Shrek", ru: "Шрек" },
        year: 2001,
        genres: ["Animation", "Adventure", "Comedy"],
        stills: 5,
      },
      {
        imdb: "tt0298148",
        title: { en: "Shrek 2", ru: "Шрек 2" },
        year: 2004,
        genres: ["Animation", "Adventure", "Comedy"],
        stills: 5,
      },
      {
        imdb: "tt0413267",
        title: { en: "Shrek the Third", ru: "Шрек Третий" },
        year: 2007,
        genres: ["Animation", "Adventure", "Comedy"],
        stills: 5,
      },
      {
        imdb: "tt0892791",
        title: { en: "Shrek Forever After", ru: "Шрек навсегда" },
        year: 2010,
        genres: ["Animation", "Adventure", "Comedy"],
        stills: 5,
      },
    ],
  },
  {
    imdb: "tt1305826",
    title: { en: "Adventure Time", ru: "Время приключений" },
    type: "series", year: 2010, yearEnd: 2018,
    genres: ["Animation", "Adventure", "Comedy"],
    stills: 5,
  },
  {
    imdb: "tt1031283",
    title: { en: "Superjail!", ru: "Супертюрьма!" },
    type: "series", year: 2007, yearEnd: 2014,
    genres: ["Animation", "Action", "Comedy"],
    stills: 5,
  },
  {
    imdb: "tt2950342",
    title: { en: "Mr. Pickles", ru: "Мистер Пиклз" },
    type: "series", year: 2013, yearEnd: 2019,
    genres: ["Animation", "Comedy", "Horror"],
    stills: 5,
  },
  {
    imdb: "tt0839188",
    title: { en: "Metalocalypse", ru: "Металлопокалипсис" },
    type: "series", year: 2006, yearEnd: 2023,
    genres: ["Animation", "Comedy", "Music"],
    stills: 5,
  },
  {
    pack: "ritchie",
    title: { en: "Guy Ritchie Pack", ru: "Пак Гая Ричи" },
    movies: [
      {
        imdb: "tt0120735",
        title: { en: "Lock, Stock and Two Smoking Barrels", ru: "Карты, деньги, два ствола" },
        year: 1998,
        genres: ["Comedy", "Crime"],
        stills: 5,
      },
      {
        imdb: "tt0208092",
        title: { en: "Snatch", ru: "Большой куш" },
        year: 2000,
        genres: ["Comedy", "Crime"],
        stills: 5,
      },
    ],
  },
  {
    pack: "tarantino",
    title: { en: "Quentin Tarantino Pack", ru: "Пак Квентина Тарантино" },
    movies: [
      {
        imdb: "tt0105236",
        title: { en: "Reservoir Dogs", ru: "Бешеные псы" },
        year: 1992,
        genres: ["Crime", "Drama", "Thriller"],
        stills: 5,
      },
      {
        imdb: "tt0108399",
        title: { en: "True Romance", ru: "Настоящая любовь" },
        year: 1993,
        genres: ["Crime", "Drama", "Romance"],
        stills: 5,
      },
      {
        imdb: "tt0110912",
        title: { en: "Pulp Fiction", ru: "Криминальное чтиво" },
        year: 1994,
        genres: ["Crime", "Drama"],
        stills: 5,
      },
    ],
  },
  {
    imdb: "tt0158983",
    title: { en: "South Park: Bigger, Longer & Uncut", ru: "Южный Парк: Большой, длинный, необрезанный" },
    year: 1999,
    genres: ["Animation", "Comedy", "Musical"],
    stills: 5,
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
        title: { en: "Bone Tomahawk", ru: "Костяной томагавк" },
        year: 2015,
        genres: ["Horror", "Western", "Drama"],
        stills: 5,
      },
      {
        imdb: "tt5657856",
        title: { en: "Brawl in Cell Block 99", ru: "Драка в блоке 99" },
        year: 2017,
        genres: ["Action", "Crime", "Drama"],
        stills: 5,
      },
      {
        imdb: "tt6491178",
        title: { en: "Dragged Across Concrete", ru: "Закатать в асфальт" },
        year: 2018,
        genres: ["Crime", "Drama", "Thriller"],
        stills: 5,
      },
    ],
  },
  {
    pack: "lotr",
    title: { en: "The Lord of the Rings Pack", ru: "Пак «Властелин колец»" },
    movies: [
      {
        imdb: "tt0120737",
        title: { en: "The Lord of the Rings: The Fellowship of the Ring", ru: "Властелин колец: Братство Кольца" },
        year: 2001,
        genres: ["Adventure", "Drama", "Fantasy"],
        stills: 5,
      },
      {
        imdb: "tt0167261",
        title: { en: "The Lord of the Rings: The Two Towers", ru: "Властелин колец: Две крепости" },
        year: 2002,
        genres: ["Adventure", "Drama", "Fantasy"],
        stills: 5,
      },
      {
        imdb: "tt0167260",
        title: { en: "The Lord of the Rings: The Return of the King", ru: "Властелин колец: Возвращение короля" },
        year: 2003,
        genres: ["Adventure", "Drama", "Fantasy"],
        stills: 5,
      },
    ],
  },
  {
    pack: "bttf",
    title: { en: "Back to the Future Pack", ru: "Пак «Назад в будущее»" },
    movies: [
      {
        imdb: "tt0088763",
        title: { en: "Back to the Future", ru: "Назад в будущее" },
        year: 1985,
        genres: ["Adventure", "Comedy", "Sci-Fi"],
        stills: 5,
      },
      {
        imdb: "tt0096874",
        title: { en: "Back to the Future Part II", ru: "Назад в будущее 2" },
        year: 1989,
        genres: ["Adventure", "Comedy", "Sci-Fi"],
        stills: 5,
      },
      {
        imdb: "tt0099088",
        title: { en: "Back to the Future Part III", ru: "Назад в будущее 3" },
        year: 1990,
        genres: ["Adventure", "Comedy", "Sci-Fi", "Western"],
        stills: 5,
      },
    ],
  },
  {
    imdb: "tt0365830",
    title: { en: "Tenacious D in The Pick of Destiny", ru: "Tenacious D: Медиатор судьбы" },
    year: 2006,
    genres: ["Comedy", "Music", "Fantasy"],
    stills: 5,
  },
  {
    imdb: "tt0073629",
    title: { en: "The Rocky Horror Picture Show", ru: "Шоу ужасов Рокки Хоррора" },
    review: "LET'S DO THE TIME WARP AGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIN",
    year: 1975,
    genres: ["Comedy", "Horror", "Musical"],
    stills: 5,
  },
  {
    imdb: "tt0096256",
    title: { en: "They Live", ru: "Чужие среди нас" },
    year: 1988,
    genres: ["Action", "Horror", "Sci-Fi"],
    stills: 5,
  },
  {
    imdb: "tt0072890",
    title: { en: "Dog Day Afternoon", ru: "Собачий полдень" },
    year: 1975,
    genres: ["Biography", "Crime", "Drama"],
    top: true,
    review: {
      en: "Underrated classic. Almost nobody's heard of it — but it's a fucking great film.",
      ru: "Недооценённая классика: мало кто слышал, а это ебать супер фильм.",
    },
    stills: 5,
  },
];
