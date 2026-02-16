import { createGameCard } from "./gameCards.mjs";
import { getAllGames } from "./api.mjs";

// DOM Elements
const gamesPage = document.getElementById("gamesPage");
const recommendationsPage = document.getElementById("recommendationsPage");
const recommendationsContainer = document.getElementById(
  "recommendationsContainer",
);

let onGameCardClick = null;

// Set the callback for game card clicks
function setRecommendationsCardClickHandler(handler) {
  onGameCardClick = handler;
}

// Updates and shows the recommendations page
function showRecommendationsPage() {
  gamesPage.style.display = "none";
  const controls = document.querySelector(".controls");
  const filters = document.querySelector(".filters");
  if (controls) controls.style.display = "none";
  if (filters) filters.style.display = "none";
  recommendationsPage.classList.add("active");

  const allGames = getAllGames();
  if (allGames.length === 0) {
    recommendationsContainer.innerHTML =
      '<div class="no-results">No games available</div>';
    return;
  }

  // Get random selection of games
  const shuffled = [...allGames].sort(() => 0.5 - Math.random()).slice(0, 20);

  recommendationsContainer.innerHTML = "";
  shuffled.forEach((game) => {
    const gameCard = createGameCard(game, onGameCardClick);
    recommendationsContainer.appendChild(gameCard);
  });
}

// Shows the games page
function showGamesPage() {
  gamesPage.style.display = "block";
  const controls = document.querySelector(".controls");
  const filters = document.querySelector(".filters");
  if (controls) controls.style.display = "flex";
  if (filters) filters.style.display = "flex";
  recommendationsPage.classList.remove("active");

  const gameDetailsPage = document.getElementById("gameDetailsPage");
  if (gameDetailsPage) gameDetailsPage.classList.remove("active");
}

// Gets recommended games based on the current game's genre
function getRecommendedGames(currentGame, count = 4) {
  const allGames = getAllGames();
  const recommended = allGames.filter(
    (game) => game.genre === currentGame.genre && game.id !== currentGame.id,
  );

  // Return a random selection of recommended games
  return recommended.sort(() => 0.5 - Math.random()).slice(0, count);
}

export {
  showRecommendationsPage,
  showGamesPage,
  setRecommendationsCardClickHandler,
  getRecommendedGames,
};
