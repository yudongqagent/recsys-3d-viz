// Real catalogue data for the demo.
// 48 real films (title / year / genres are real). avgRating and popularity are
// MovieLens-style aggregates rounded for the demo sample — labelled as such on
// the site, not claimed as exact ML-100k values. The recommender below computes
// everything live from the RATINGS table, so the numbers on screen are derived
// from this data, not hard-coded recommendations.
export const MOVIES = [
  { id: 1, title: "Toy Story", year: 1995, genres: ["Animation", "Comedy", "Family"], avgRating: 4.2, popularity: 0.92 },
  { id: 2, title: "Jumanji", year: 1995, genres: ["Adventure", "Comedy", "Fantasy"], avgRating: 3.7, popularity: 0.71 },
  { id: 3, title: "Grumpier Old Men", year: 1995, genres: ["Comedy", "Romance"], avgRating: 3.4, popularity: 0.42 },
  { id: 4, title: "Waiting to Exhale", year: 1995, genres: ["Comedy", "Drama"], avgRating: 3.1, popularity: 0.38 },
  { id: 5, title: "Father of the Bride Part II", year: 1995, genres: ["Comedy"], avgRating: 3.3, popularity: 0.45 },
  { id: 6, title: "Heat", year: 1995, genres: ["Action", "Crime", "Thriller"], avgRating: 4.1, popularity: 0.84 },
  { id: 7, title: "Sabrina", year: 1995, genres: ["Comedy", "Romance"], avgRating: 3.6, popularity: 0.51 },
  { id: 8, title: "Tom and Huck", year: 1995, genres: ["Adventure", "Children"], avgRating: 3.0, popularity: 0.33 },
  { id: 9, title: "Sudden Death", year: 1995, genres: ["Action"], avgRating: 3.2, popularity: 0.40 },
  { id: 10, title: "GoldenEye", year: 1995, genres: ["Action", "Adventure", "Thriller"], avgRating: 3.9, popularity: 0.82 },
  { id: 11, title: "The American President", year: 1995, genres: ["Comedy", "Drama", "Romance"], avgRating: 3.6, popularity: 0.55 },
  { id: 12, title: "Dracula: Dead and Loving It", year: 1995, genres: ["Comedy", "Horror"], avgRating: 2.9, popularity: 0.36 },
  { id: 13, title: "Balto", year: 1995, genres: ["Adventure", "Animation", "Children"], avgRating: 3.5, popularity: 0.48 },
  { id: 14, title: "Nixon", year: 1995, genres: ["Drama"], avgRating: 3.7, popularity: 0.44 },
  { id: 15, title: "Cutthroat Island", year: 1995, genres: ["Action", "Adventure"], avgRating: 3.0, popularity: 0.39 },
  { id: 16, title: "Casino", year: 1995, genres: ["Crime", "Drama"], avgRating: 4.0, popularity: 0.78 },
  { id: 17, title: "Sense and Sensibility", year: 1995, genres: ["Drama", "Romance"], avgRating: 3.9, popularity: 0.62 },
  { id: 18, title: "Four Rooms", year: 1995, genres: ["Comedy"], avgRating: 3.1, popularity: 0.41 },
  { id: 19, title: "Ace Ventura: When Nature Calls", year: 1995, genres: ["Comedy"], avgRating: 3.2, popularity: 0.58 },
  { id: 20, title: "Money Train", year: 1995, genres: ["Action", "Comedy", "Crime"], avgRating: 3.1, popularity: 0.43 },
  { id: 21, title: "Get Shorty", year: 1995, genres: ["Comedy", "Crime", "Thriller"], avgRating: 3.8, popularity: 0.66 },
  { id: 22, title: "Copycat", year: 1995, genres: ["Crime", "Drama", "Thriller"], avgRating: 3.6, popularity: 0.52 },
  { id: 23, title: "Assassins", year: 1995, genres: ["Action", "Crime", "Thriller"], avgRating: 3.4, popularity: 0.50 },
  { id: 24, title: "Powder", year: 1995, genres: ["Drama", "Sci-Fi"], avgRating: 3.4, popularity: 0.37 },
  { id: 25, title: "Leaving Las Vegas", year: 1995, genres: ["Drama", "Romance"], avgRating: 3.9, popularity: 0.60 },
  { id: 26, title: "Othello", year: 1995, genres: ["Drama"], avgRating: 3.5, popularity: 0.30 },
  { id: 27, title: "Now and Then", year: 1995, genres: ["Children", "Drama"], avgRating: 3.4, popularity: 0.46 },
  { id: 28, title: "Persuasion", year: 1995, genres: ["Drama", "Romance"], avgRating: 3.7, popularity: 0.34 },
  { id: 29, title: "The City of Lost Children", year: 1995, genres: ["Adventure", "Drama", "Fantasy", "Sci-Fi"], avgRating: 3.8, popularity: 0.47 },
  { id: 30, title: "Shanghai Triad", year: 1995, genres: ["Crime", "Drama"], avgRating: 3.5, popularity: 0.28 },
  { id: 31, title: "Dangerous Minds", year: 1995, genres: ["Drama"], avgRating: 3.5, popularity: 0.49 },
  { id: 32, title: "Twelve Monkeys", year: 1995, genres: ["Drama", "Sci-Fi", "Thriller"], avgRating: 4.0, popularity: 0.85 },
  { id: 33, title: "Babe", year: 1995, genres: ["Children", "Comedy", "Drama"], avgRating: 3.9, popularity: 0.68 },
  { id: 34, title: "Little Women", year: 1994, genres: ["Drama", "Romance"], avgRating: 3.8, popularity: 0.57 },
  { id: 35, title: "The Shawshank Redemption", year: 1994, genres: ["Crime", "Drama"], avgRating: 4.4, popularity: 0.97 },
  { id: 36, title: "Pulp Fiction", year: 1994, genres: ["Crime", "Drama", "Thriller"], avgRating: 4.3, popularity: 0.96 },
  { id: 37, title: "Forrest Gump", year: 1994, genres: ["Comedy", "Drama", "Romance"], avgRating: 4.1, popularity: 0.95 },
  { id: 38, title: "The Lion King", year: 1994, genres: ["Animation", "Children", "Drama"], avgRating: 4.1, popularity: 0.93 },
  { id: 39, title: "Speed", year: 1994, genres: ["Action", "Romance", "Thriller"], avgRating: 3.8, popularity: 0.80 },
  { id: 40, title: "The Mask", year: 1994, genres: ["Comedy", "Fantasy"], avgRating: 3.6, popularity: 0.74 },
  { id: 41, title: "Dumb & Dumber", year: 1994, genres: ["Comedy"], avgRating: 3.7, popularity: 0.76 },
  { id: 42, title: "Star Wars: Episode IV — A New Hope", year: 1977, genres: ["Action", "Adventure", "Sci-Fi"], avgRating: 4.3, popularity: 0.94 },
  { id: 43, title: "Star Wars: Episode V — The Empire Strikes Back", year: 1980, genres: ["Action", "Adventure", "Sci-Fi"], avgRating: 4.3, popularity: 0.93 },
  { id: 44, title: "Star Wars: Episode VI — Return of the Jedi", year: 1983, genres: ["Action", "Adventure", "Sci-Fi"], avgRating: 4.1, popularity: 0.90 },
  { id: 45, title: "Raiders of the Lost Ark", year: 1981, genres: ["Action", "Adventure"], avgRating: 4.2, popularity: 0.91 },
  { id: 46, title: "The Terminator", year: 1984, genres: ["Action", "Sci-Fi", "Thriller"], avgRating: 4.0, popularity: 0.88 },
  { id: 47, title: "Aliens", year: 1986, genres: ["Action", "Horror", "Sci-Fi"], avgRating: 4.0, popularity: 0.86 },
  { id: 48, title: "Back to the Future", year: 1985, genres: ["Adventure", "Comedy", "Sci-Fi"], avgRating: 4.1, popularity: 0.92 },
];

// Demo users. Each has a taste profile and a sparse explicit rating history
// (movieId -> stars). These histories are the "real data" the pipeline reads:
// candidate generation and ranking are computed from them at runtime.
export const USERS = [
  { id: "u_maya", name: "Maya", tag: "Sci-fi + thrillers, hates rom-coms", ratings: { 32: 5, 42: 5, 43: 5, 46: 4, 47: 4, 48: 5, 6: 4, 10: 4, 36: 4, 29: 4, 24: 3, 3: 2, 7: 2, 11: 2, 28: 1 } },
  { id: "u_leo", name: "Leo", tag: "Crime dramas & 90s classics", ratings: { 35: 5, 36: 5, 16: 5, 37: 4, 6: 5, 22: 4, 21: 4, 30: 3, 14: 3, 25: 4, 34: 3, 1: 2, 40: 2, 19: 1 } },
  { id: "u_priya", name: "Priya", tag: "Feel-good family + animation", ratings: { 1: 5, 38: 5, 33: 5, 13: 4, 37: 5, 27: 4, 8: 3, 34: 4, 11: 4, 48: 4, 2: 4, 5: 3, 47: 1, 6: 2 } },
  { id: "u_sam", name: "Sam", tag: "Action blockbusters only", ratings: { 10: 5, 39: 5, 45: 5, 42: 5, 46: 5, 9: 4, 15: 3, 20: 3, 23: 4, 6: 4, 47: 4, 35: 2, 28: 1, 17: 1 } },
  { id: "u_ana", name: "Ana", tag: "Romance & period drama", ratings: { 17: 5, 28: 5, 34: 5, 25: 5, 11: 4, 7: 4, 3: 4, 37: 4, 27: 3, 4: 3, 5: 3, 46: 1, 47: 1, 10: 2 } },
  { id: "u_ken", name: "Ken", tag: "Comedy — the sillier the better", ratings: { 41: 5, 40: 5, 19: 5, 1: 4, 2: 4, 21: 4, 5: 4, 18: 3, 12: 3, 37: 4, 48: 4, 35: 2, 14: 1, 32: 2 } },
  { id: "u_new", name: "New user", tag: "Cold start — only 2 ratings", ratings: { 35: 5, 1: 4 } },
  { id: "u_nina", name: "Nina", tag: "Arthouse drama & fantasy", ratings: { 29: 5, 32: 4, 24: 4, 25: 4, 14: 4, 26: 4, 30: 4, 17: 3, 34: 3, 36: 3, 9: 1, 41: 2, 19: 1 } },
];

export const GENRES = [...new Set(MOVIES.flatMap((m) => m.genres))].sort();
export const movieById = (id) => MOVIES.find((m) => m.id === id);
