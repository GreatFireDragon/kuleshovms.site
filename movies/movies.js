/* Список фильмов для страницы /movies/. Новые — в начало массива.
   Поля:
     imdb    — id с IMDb (tt0072890) или ссылка, обязательно
     title   — { en: "...", ru: "..." }, обязательно (en — оригинальное)
     year    — год
     genres  — жанры по-английски, как на IMDb: Action, Adventure, Biography,
               Comedy, Crime, Drama, Fantasy, Horror, Music, Musical, Mystery,
               Romance, Sci-Fi, Thriller, War, Western, Animation, Documentary...
               (перевод на русский — в GENRES_RU в movies-render.js)
     poster  — /movies/posters/<imdb>.webp, 300x450 (берётся с IMDb)
     review  — по желанию: строка или { en: "...", ru: "..." }
   После правки поднять ?v= у movies.js в movies/index.html. */
window.MOVIES = [
  {
    imdb: "tt2494362",
    title: { en: "Bone Tomahawk", ru: "Костяной томагавк" },
    year: 2015,
    genres: ["Horror", "Western", "Drama"],
    poster: "/movies/posters/tt2494362.webp",
  },
  {
    imdb: "tt5657856",
    title: { en: "Brawl in Cell Block 99", ru: "Драка в блоке 99" },
    year: 2017,
    genres: ["Action", "Crime", "Drama"],
    poster: "/movies/posters/tt5657856.webp",
  },
  {
    imdb: "tt6491178",
    title: { en: "Dragged Across Concrete", ru: "Закатать в асфальт" },
    year: 2018,
    genres: ["Crime", "Drama", "Thriller"],
    poster: "/movies/posters/tt6491178.webp",
  },
  {
    imdb: "tt0120737",
    title: { en: "The Lord of the Rings: The Fellowship of the Ring", ru: "Властелин колец: Братство Кольца" },
    year: 2001,
    genres: ["Adventure", "Drama", "Fantasy"],
    poster: "/movies/posters/tt0120737.webp",
  },
  {
    imdb: "tt0167261",
    title: { en: "The Lord of the Rings: The Two Towers", ru: "Властелин колец: Две крепости" },
    year: 2002,
    genres: ["Adventure", "Drama", "Fantasy"],
    poster: "/movies/posters/tt0167261.webp",
  },
  {
    imdb: "tt0167260",
    title: { en: "The Lord of the Rings: The Return of the King", ru: "Властелин колец: Возвращение короля" },
    year: 2003,
    genres: ["Adventure", "Drama", "Fantasy"],
    poster: "/movies/posters/tt0167260.webp",
  },
  {
    imdb: "tt0088763",
    title: { en: "Back to the Future", ru: "Назад в будущее" },
    year: 1985,
    genres: ["Adventure", "Comedy", "Sci-Fi"],
    poster: "/movies/posters/tt0088763.webp",
  },
  {
    imdb: "tt0096874",
    title: { en: "Back to the Future Part II", ru: "Назад в будущее 2" },
    year: 1989,
    genres: ["Adventure", "Comedy", "Sci-Fi"],
    poster: "/movies/posters/tt0096874.webp",
  },
  {
    imdb: "tt0099088",
    title: { en: "Back to the Future Part III", ru: "Назад в будущее 3" },
    year: 1990,
    genres: ["Adventure", "Comedy", "Sci-Fi", "Western"],
    poster: "/movies/posters/tt0099088.webp",
  },
  {
    imdb: "tt0365830",
    title: { en: "Tenacious D in The Pick of Destiny", ru: "Tenacious D: Медиатор судьбы" },
    year: 2006,
    genres: ["Comedy", "Music", "Fantasy"],
    poster: "/movies/posters/tt0365830.webp",
  },
  {
    imdb: "tt0073629",
    title: { en: "The Rocky Horror Picture Show", ru: "Шоу ужасов Рокки Хоррора" },
    year: 1975,
    genres: ["Comedy", "Horror", "Musical"],
    poster: "/movies/posters/tt0073629.webp",
  },
  {
    imdb: "tt0096256",
    title: { en: "They Live", ru: "Чужие среди нас" },
    year: 1988,
    genres: ["Action", "Horror", "Sci-Fi"],
    poster: "/movies/posters/tt0096256.webp",
  },
  {
    imdb: "tt0072890",
    title: { en: "Dog Day Afternoon", ru: "Собачий полдень" },
    year: 1975,
    genres: ["Biography", "Crime", "Drama"],
    poster: "/movies/posters/tt0072890.webp",
  },
];
