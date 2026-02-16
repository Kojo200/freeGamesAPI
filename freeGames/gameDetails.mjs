import { fetchGameDetails } from "./api.mjs";
import { showLoading, formatDate, formatPlatform } from "./utils.mjs";

// DOM Elements
const gamesPage = document.getElementById("gamesPage");
const recommendationsPage = document.getElementById("recommendationsPage");
const gameDetailsPage = document.getElementById("gameDetailsPage");
const gameDetailsContent = document.getElementById("gameDetailsContent");

// Displays game details on a dedicated page
async function showGameDetails(gameId) {
  try {
    // Show loading state
    showLoading(true);

    // Hide other pages and controls
    gamesPage.style.display = "none";
    recommendationsPage.classList.remove("active");
    gameDetailsPage.classList.add("active");

    // Hide controls and filters
    const controls = document.querySelector(".controls");
    const filters = document.querySelector(".filters");
    if (controls) controls.style.display = "none";
    if (filters) filters.style.display = "none";

    // Fetch game details
    const gameDetails = await fetchGameDetails(gameId);
    showLoading(false);

    // Create and display the game details page
    displayGameDetailsPage(gameDetails);
  } catch (error) {
    showLoading(false);
    gameDetailsContent.innerHTML = `<div style="color: #ff6b6b; padding: 20px;">Failed to load game details: ${error.message}</div>`;
  }
}

// Displays game details on the details page
function displayGameDetailsPage(gameDetails) {
  const systemReq = gameDetails.minimum_system_requirements || {};

  const html = `
        <div class="game-details-header">
            <img src="${gameDetails.thumbnail}" alt="${gameDetails.title}" class="game-details-thumbnail">
            <div class="game-details-title-section">
                <div class="game-details-title">${gameDetails.title}</div>
                <div class="game-details-subtitle">${gameDetails.developer} • ${formatDate(gameDetails.release_date)}</div>
                <div class="game-details-tags">
                    <span class="game-details-tag genre">${gameDetails.genre}</span>
                    <span class="game-details-tag platform">${formatPlatform(gameDetails.platform)}</span>
                    <span class="game-details-tag status">${gameDetails.status}</span>
                </div>
            </div>
        </div>

        <div class="game-details-section">
            <div class="game-details-section-title">Description</div>
            <div class="game-details-section-content">${gameDetails.description}</div>
        </div>

        <div class="game-info-grid">
            <div class="info-item">
                <div class="info-label">Developer</div>
                <div class="info-value">${gameDetails.developer}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Publisher</div>
                <div class="info-value">${gameDetails.publisher}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Genre</div>
                <div class="info-value">${gameDetails.genre}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Platform</div>
                <div class="info-value">${formatPlatform(gameDetails.platform)}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Release Date</div>
                <div class="info-value">${formatDate(gameDetails.release_date)}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Status</div>
                <div class="info-value">${gameDetails.status}</div>
            </div>
        </div>

        ${
          gameDetails.freetogame_profile_url
            ? `
        <div class="game-details-section">
            <div class="game-details-section-title">Game Page</div>
            <div class="game-details-section-content">
                <a href="${gameDetails.freetogame_profile_url}" target="_blank" class="game-details-link">
                    View on FreeToGame →
                </a>
            </div>
        </div>
        `
            : ""
        }

        ${
          systemReq &&
          (systemReq.os ||
            systemReq.processor ||
            systemReq.memory ||
            systemReq.graphics ||
            systemReq.storage)
            ? `
        <div class="game-details-section">
            <div class="game-details-section-title">Minimum System Requirements</div>
            <div class="game-info-grid">
                ${
                  systemReq.os
                    ? `
                <div class="info-item">
                    <div class="info-label">OS</div>
                    <div class="info-value">${systemReq.os}</div>
                </div>
                `
                    : ""
                }
                ${
                  systemReq.processor
                    ? `
                <div class="info-item">
                    <div class="info-label">Processor</div>
                    <div class="info-value">${systemReq.processor}</div>
                </div>
                `
                    : ""
                }
                ${
                  systemReq.memory
                    ? `
                <div class="info-item">
                    <div class="info-label">Memory</div>
                    <div class="info-value">${systemReq.memory}</div>
                </div>
                `
                    : ""
                }
                ${
                  systemReq.graphics
                    ? `
                <div class="info-item">
                    <div class="info-label">Graphics</div>
                    <div class="info-value">${systemReq.graphics}</div>
                </div>
                `
                    : ""
                }
                ${
                  systemReq.storage
                    ? `
                <div class="info-item">
                    <div class="info-label">Storage</div>
                    <div class="info-value">${systemReq.storage}</div>
                </div>
                `
                    : ""
                }
            </div>
        </div>
        `
            : ""
        }
    `;

  gameDetailsContent.innerHTML = html;
}

// Shows the games page from details page
function showGamesPageFromDetails() {
  gameDetailsPage.classList.remove("active");
  gamesPage.style.display = "block";
  const controls = document.querySelector(".controls");
  const filters = document.querySelector(".filters");
  if (controls) controls.style.display = "flex";
  if (filters) filters.style.display = "flex";
}

export { showGameDetails, showGamesPageFromDetails, displayGameDetailsPage };
