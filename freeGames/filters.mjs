import { createGameCard } from "./gameCards.mjs";
import { sortGames } from "./sorting.mjs";
import { getAllGames } from "./api.mjs";

// DOM Elements
const gamesContainer = document.getElementById("gamesContainer");
const searchInput = document.getElementById("searchInput");
const platformFilter = document.getElementById("platformFilter");
const genreFilter = document.getElementById("genreFilter");
const sortFilter = document.getElementById("sortFilter");

let onGameCardClick = null;

// Set the callback for game card clicks
function setGameCardClickHandler(handler) {
  onGameCardClick = handler;
}

// Displays games on the page
function displayGames(games) {
  gamesContainer.innerHTML = "";

  if (games.length === 0) {
    gamesContainer.innerHTML =
      '<div class="no-results">No games found. Try adjusting your filters.</div>';
    return;
  }

  games.forEach((game) => {
    const gameCard = createGameCard(game, onGameCardClick);
    gamesContainer.appendChild(gameCard);
  });
}

// Filters and sorts games based on search term, platform, genre, and sort order
function filterGames() {
  const allGames = getAllGames();
  const searchTerm = searchInput.value.toLowerCase().trim();
  const platform = platformFilter.value.toLowerCase().trim();
  const genre = genreFilter.value.toLowerCase().trim();
  const sortOrder = sortFilter.value;

  let filtered = allGames;

  // Filter by search term
  if (searchTerm) {
    filtered = filtered.filter(
      (game) =>
        game.title.toLowerCase().includes(searchTerm) ||
        game.short_description.toLowerCase().includes(searchTerm),
    );
  }

  // Filter by platform
  if (platform) {
    filtered = filtered.filter((game) =>
      game.platform.toLowerCase().includes(platform),
    );
  }

  // Filter by genre
  if (genre) {
    filtered = filtered.filter((game) =>
      game.genre.toLowerCase().includes(genre),
    );
  }

  // Apply sorting
  filtered = sortGames(filtered, sortOrder);

  displayGames(filtered);
}

// Resets filters and displays all games
function resetFilters() {
  searchInput.value = "";
  platformFilter.value = "";
  genreFilter.value = "";
  sortFilter.value = "relevance";
  displayGames(getAllGames());
}

// Populates the genre filter dropdown with available genres
function populateGenreFilter() {
  const allGames = getAllGames();
  // Get unique genres from all games
  const genres = [...new Set(allGames.map((game) => game.genre))].sort();

  // Add genre options to the dropdown
  genres.forEach((genre) => {
    const option = document.createElement("option");
    option.value = genre.toLowerCase();
    option.textContent = genre;
    genreFilter.appendChild(option);
  });
}

export {
  filterGames,
  resetFilters,
  populateGenreFilter,
  setGameCardClickHandler,
  displayGames,
};
