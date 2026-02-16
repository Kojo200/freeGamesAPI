import { showLoading, hideError, showError } from "./utils.mjs";

// API Configuration
const CORS_PROXY = "https://api.codetabs.com/v1/proxy?quest=";
const API_BASE_URL = "https://www.freetogame.com/api";

// Shared state
let allGames = [];

// Fetches games from the FreeToGame API
async function fetchGamesFromAPI(endpoint) {
  try {
    showLoading(true);
    hideError();

    const fullUrl = `${API_BASE_URL}${endpoint}`;
    const proxyUrl = `${CORS_PROXY}${encodeURIComponent(fullUrl)}`;

    const response = await fetch(proxyUrl);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    showLoading(false);
    return data;
  } catch (error) {
    showLoading(false);
    showError(`Failed to fetch games: ${error.message}`);
    console.error("Fetch error:", error);
    return [];
  }
}

// Fetches detailed information about a specific game by ID
async function fetchGameDetails(gameId) {
  try {
    const fullUrl = `${API_BASE_URL}/game?id=${gameId}`;
    const proxyUrl = `${CORS_PROXY}${encodeURIComponent(fullUrl)}`;

    const response = await fetch(proxyUrl);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching game details:", error);
    throw error;
  }
}

// Updates the allGames state
function setAllGames(games) {
  allGames = games;
}

// Gets all games
function getAllGames() {
  return allGames;
}

export { fetchGamesFromAPI, setAllGames, fetchGameDetails, getAllGames };
