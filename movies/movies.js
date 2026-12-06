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
     seasons — у сериала: годы каждого сезона, [[2012, 2013], [2014]] — карточка станет паком сезонов
     tags    — мои теги вида: "series", "anime", "mult" (можно несколько)
     quality — моя оценка: "heavy" (тяжёлый, но ебейший), "cool" (пиздатый/норм), "top" (охуенный, высшая награда)
     img     — имя картинки, если не совпадает с imdb (например, сезоны одного сериала)
     url     — своя ссылка вместо страницы IMDb по imdb
   Пак (несколько фильмов в одной карточке, раскрывается по клику):
     { pack: "id-латиницей", title: { en: "... Pack", ru: "Пак ..." }, review: "...", movies: [ фильмы как выше ] }
   После правки поднять ?v= у movies.js в movies/index.html. */
window.MOVIES = [
  {
    imdb: "tt0261392",
    title: { en: "Jay and Silent Bob Strike Back", ru: "Джей и Молчаливый Боб наносят ответный удар" },
    year: 2001,
    genres: ["Comedy"],
    quality: "cool",
    review: { en: "Kevin Smith's universe goes on a road trip. Dumb in the best way.", ru: "Вселенная Кевина Смита в роуд-муви. Туповато — в лучшем смысле." },
  },
  {
    imdb: "tt0109445",
    title: { en: "Clerks", ru: "Клерки" },
    year: 1994,
    genres: ["Comedy"],
    quality: "cool",
    review: { en: "A day at a convenience store for $27k. Where it all started.", ru: "Один день в магазинчике за $27 000. С этого всё началось." },
  },
  {
    pack: "austin-powers",
    title: { en: "Austin Powers Pack", ru: "Пак «Остин Пауэрс»" },
    quality: "cool",
    review: { en: "Yeah, baby! Mike Myers' spy spoofs.", ru: "Йеа, бэйби! Шпионские пародии Майка Майерса." },
    movies: [
      {
        imdb: "tt0118655",
        title: { en: "Austin Powers: International Man of Mystery", ru: "Остин Пауэрс: Международный человек-загадка" },
        year: 1997,
        genres: ["Adventure", "Comedy"],
        quality: "cool",
      },
      {
        imdb: "tt0145660",
        title: { en: "Austin Powers: The Spy Who Shagged Me", ru: "Остин Пауэрс: Шпион, который меня соблазнил" },
        year: 1999,
        genres: ["Adventure", "Comedy"],
        quality: "cool",
      },
      {
        imdb: "tt0295178",
        title: { en: "Austin Powers: Goldmember", ru: "Остин Пауэрс: Голдмембер" },
        year: 2002,
        genres: ["Action", "Adventure", "Comedy"],
        quality: "cool",
      },
    ],
  },
  {
    pack: "naked-gun",
    title: { en: "The Naked Gun Pack", ru: "Пак «Голый пистолет»" },
    quality: "cool",
    review: { en: "Leslie Nielsen, the king of deadpan. Don't call me Shirley.", ru: "Лесли Нильсен — король каменного лица. Не называй меня Ширли." },
    movies: [
      {
        imdb: "tt0095705",
        title: { en: "The Naked Gun: From the Files of Police Squad!", ru: "Голый пистолет" },
        year: 1988,
        genres: ["Comedy", "Crime"],
        quality: "cool",
      },
      {
        imdb: "tt0102510",
        title: { en: "The Naked Gun 2½: The Smell of Fear", ru: "Голый пистолет 2½: Запах страха" },
        year: 1991,
        genres: ["Action", "Comedy", "Crime"],
        quality: "cool",
      },
      {
        imdb: "tt0110623",
        title: { en: "Naked Gun 33⅓: The Final Insult", ru: "Голый пистолет 33⅓: Последний выстрел" },
        year: 1994,
        genres: ["Action", "Comedy", "Crime"],
        quality: "cool",
      },
    ],
  },
  {
    imdb: "tt0119472",
    title: { en: "Knockin' on Heaven's Door", ru: "Достучаться до небес" },
    year: 1997,
    genres: ["Action", "Comedy", "Crime"],
    quality: "cool",
    review: { en: "Two terminally ill guys, a stolen car and the sea. German, but hits hard.", ru: "Два смертельно больных, угнанная тачка и море. Немецкий, но пробирает." },
  },
  {
    imdb: "tt0099077",
    title: { en: "Awakenings", ru: "Пробуждение" },
    year: 1990,
    genres: ["Biography", "Drama"],
    review: { en: "De Niro and Williams on real events. Watch with tissues.", ru: "Де Ниро и Уильямс по реальным событиям. Смотреть с платочками." },
  },
  {
    imdb: "tt1542344",
    title: { en: "127 Hours", ru: "127 часов" },
    year: 2010,
    genres: ["Biography", "Drama"],
    quality: "heavy",
    review: { en: "One guy, one canyon, one arm. Danny Boyle.", ru: "Один парень, один каньон, одна рука. Дэнни Бойл." },
  },
  {
    imdb: "tt0072288",
    title: { en: "Thunderbolt and Lightfoot", ru: "Громовик и Лайтфут" },
    year: 1974,
    genres: ["Crime", "Comedy", "Drama"],
    quality: "cool",
    review: { en: "Eastwood and Bridges, road crime — and an unexpectedly touching ending.", ru: "Иствуд и Бриджес, роуд-криминал — и неожиданно трогательный финал." },
  },
  {
    imdb: "tt0117951",
    title: { en: "Trainspotting", ru: "На игле" },
    year: 1996,
    genres: ["Crime", "Drama"],
    quality: "heavy",
    review: { en: "A straight hit: brutal, stylish, funny.", ru: "Прямое попадание: жёстко, стильно, с юмором." },
  },
  {
    imdb: "tt0120586",
    title: { en: "American History X", ru: "Американская история X" },
    year: 1998,
    genres: ["Crime", "Drama"],
    quality: "heavy",
    review: { en: "Thematically close to This Is England — the American take.", ru: "Тематически рядом с «Это Англия», но американский взгляд." },
  },
  {
    imdb: "tt0118715",
    title: { en: "The Big Lebowski", ru: "Большой Лебовски" },
    year: 1998,
    genres: ["Comedy", "Crime"],
    quality: "top",
    review: { en: "The cult crime comedy.", ru: "Культовая криминальная комедия." },
  },
  {
    imdb: "tt0829482",
    title: { en: "Superbad", ru: "SuperПерцы" },
    year: 2007,
    genres: ["Comedy"],
    quality: "cool",
  },
  {
    imdb: "tt0070666",
    title: { en: "Serpico", ru: "Серпико" },
    year: 1973,
    genres: ["Biography", "Crime", "Drama"],
    review: { en: "Same Lumet and Pacino as Dog Day Afternoon.", ru: "Тот же Люмет и Пачино, что и в «Собачьем полдне»." },
  },
  {
    imdb: "tt3032476",
    title: { en: "Better Call Saul", ru: "Лучше звоните Солу" },
    year: 2015,
    type: "series",
    genres: ["Crime", "Drama"],
    tags: ["series"],
    seasons: [[2015], [2016], [2017], [2018], [2020], [2022]],
  },
  {
    imdb: "tt0903747",
    title: { en: "Breaking Bad", ru: "Во все тяжкие" },
    year: 2008,
    type: "series",
    genres: ["Crime", "Drama", "Thriller"],
    tags: ["series"],
    seasons: [[2008], [2009], [2010], [2011], [2012, 2013]],
  },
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
  },
  {
    imdb: "tt0480025",
    title: { en: "This Is England", ru: "Это Англия" },
    year: 2006,
    genres: ["Crime", "Drama"],
    quality: "heavy",
  },
  {
    imdb: "tt0180093",
    title: { en: "Requiem for a Dream", ru: "Реквием по мечте" },
    year: 2000,
    genres: ["Drama"],
    quality: "heavy",
  },
  {
    imdb: "tt1192431",
    title: { en: "We Are from the Future", ru: "Мы из будущего" },
    year: 2008,
    genres: ["Action", "Drama", "Fantasy", "War"],
    quality: "heavy",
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
    seasons: [[2014, 2015], [2016]],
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
    quality: "top",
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
    review: {
      en: "Underrated classic. Almost nobody's heard of it — but it's a fucking great film.",
      ru: "Недооценённая классика: мало кто слышал, а это ебать супер фильм.",
    },
  },
];

/* Ютуб-каналы «на чём я вырос» — отдельная секция на странице /movies/.
   Поля: title {en,ru}, url, note {en,ru} — кто это, videos — ровно 3 видео
   { id, title, img: "ytvids/<id>.webp" } (превью 640×360 в movies/img/ytvids/). */
window.CHANNELS = [
  {
    title: { en: "Rainbow Dash Presents", ru: "Rainbow Dash Presents" },
    url: "https://www.youtube.com/@DawnSomewhere",
    note: { en: "by Dawn Somewhere — where it all started", ru: "от Dawn Somewhere — с этого всё началось" },
    videos: [
      { id: "UMcA6NvJXmk", title: "Rainbow Dash Presents: Bittersweet", img: "ytvids/UMcA6NvJXmk.webp" },
      { id: "n7HrijDkfHc", title: "Rainbow Dash Presents: Captain Hook the Biker Gorilla", img: "ytvids/n7HrijDkfHc.webp" },
      { id: "PH1U87rNR7Q", title: "Rainbow Dash Presents: My Little Dashie", img: "ytvids/PH1U87rNR7Q.webp" }
    ],
  },
  {
    title: { en: "Игрооргии / School 13", ru: "Игрооргии / School 13" },
    url: "https://www.youtube.com/playlist?list=PLyTnph2RpprzLuU-0BujGeLIIfg9xFD5U",
    note: { en: "D3 Media × IGM", ru: "D3 Media × IGM" },
    videos: [
      { id: "T_m_TB5ogxw", title: "School 13 - Игрооргии: Сезон 2 - Эпизод 3 - Outlast", img: "ytvids/T_m_TB5ogxw.webp" },
      { id: "hmcy5U1C1Ts", title: "School 13 - Game Orgies: Episode 16 - God of War III", img: "ytvids/hmcy5U1C1Ts.webp" },
      { id: "c8qnvOfGmYg", title: "School 13 - Игрооргии: Сезон 3 - Эпизод 4 - Fallout 4", img: "ytvids/c8qnvOfGmYg.webp" }
    ],
  },
  {
    title: { en: "hotdiggedydemon", ru: "hotdiggedydemon" },
    url: "https://www.youtube.com/@hotdiggedydemon",
    note: { en: "Max Gilardi — PONY MOV and more", ru: "Макс Гиларди — PONY MOV и не только" },
    videos: [
      { id: "cH-yA8U2XgI", title: "SHED.MOV", img: "ytvids/cH-yA8U2XgI.webp" },
      { id: "7R7HCAXFBQY", title: "Jerry", img: "ytvids/7R7HCAXFBQY.webp" },
      { id: "Ymo-Tiwq2pA", title: "WGJ4K Finale Promo 3", img: "ytvids/Ymo-Tiwq2pA.webp" }
    ],
  },
  {
    title: { en: "Joel Haver", ru: "Joel Haver" },
    url: "https://www.youtube.com/@Joel-Haver",
    note: { en: "rotoscope films & animations", ru: "ротоскоп-фильмы и анимации" },
    videos: [
      { id: "h3UA8yfKRFY", title: "The Diarrhea Brothers Save The Day", img: "ytvids/h3UA8yfKRFY.webp" },
      { id: "jGpwCRLni3M", title: "We Have to Leave Here Together", img: "ytvids/jGpwCRLni3M.webp" },
      { id: "xT8uX9IMNfM", title: "a very important video about three(?) guys who have a sleepover", img: "ytvids/xT8uX9IMNfM.webp" }
    ],
  },
  {
    title: { en: "Smosh (early)", ru: "СМОШ (ранний)" },
    url: "https://www.youtube.com/@Smosh",
    note: { en: "the original Smosh, before the split", ru: "оригинальный СМОШ, до разделения" },
    videos: [
      { id: "bJXKkxE1Ri0", title: "Smosh - Food Battle 2006", img: "ytvids/bJXKkxE1Ri0.webp" },
      { id: "YcBJuuYKo_A", title: "MOLESTER MOON", img: "ytvids/YcBJuuYKo_A.webp" },
      { id: "lJsjJVPeEOo", title: "Smosh - The Best Car EVER", img: "ytvids/lJsjJVPeEOo.webp" }
    ],
  },
];
