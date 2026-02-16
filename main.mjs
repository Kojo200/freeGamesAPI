// Import all modules
import { fetchGamesFromAPI, setAllGames } from "./freeGames/api.mjs";
import {
  filterGames,
  resetFilters,
  populateGenreFilter,
  setGameCardClickHandler,
  displayGames,
} from "./freeGames/filters.mjs";
import {
  showRecommendationsPage,
  showGamesPage,
  setRecommendationsCardClickHandler,
} from "./freeGames/recommendations.mjs";
import {
  showGameDetails,
  showGamesPageFromDetails,
} from "./freeGames/gameDetails.mjs";

// DOM Elements
const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");
const recommendationsBtn = document.getElementById("recommendationsBtn");
const backBtn = document.getElementById("backBtn");
const gameDetailsBackBtn = document.getElementById("gameDetailsBackBtn");
const searchInput = document.getElementById("searchInput");
const platformFilter = document.getElementById("platformFilter");
const genreFilter = document.getElementById("genreFilter");
const sortFilter = document.getElementById("sortFilter");

/**
 * Initializes the application
 */
async function init() {
  // Fetch all games from the API
  const games = await fetchGamesFromAPI("/games");
  setAllGames(games);

  // Set the callback for game card clicks
  setGameCardClickHandler(showGameDetails);
  setRecommendationsCardClickHandler(showGameDetails);

  // Populate genre filter with available genres
  populateGenreFilter();

  // Display the games
  displayGames(games);

  // Add event listeners for search and filters
  searchBtn.addEventListener("click", filterGames);
  resetBtn.addEventListener("click", resetFilters);
  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      filterGames();
    }
  });
  platformFilter.addEventListener("change", filterGames);
  genreFilter.addEventListener("change", filterGames);
  sortFilter.addEventListener("change", filterGames);

  // Add event listeners for page navigation
  recommendationsBtn.addEventListener("click", showRecommendationsPage);
  backBtn.addEventListener("click", showGamesPage);
  gameDetailsBackBtn.addEventListener("click", showGamesPageFromDetails);
}

// Start the application when the DOM is ready
document.addEventListener("DOMContentLoaded", init);
