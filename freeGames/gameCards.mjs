import { formatPlatform, formatDate } from "./utils.mjs";

// Creates a game card element
function createGameCard(game, onCardClick) {
  const card = document.createElement("div");
  card.className = "game-card";
  card.style.cursor = "pointer";

  const thumbnailImg = new Image();
  thumbnailImg.src = game.thumbnail;
  thumbnailImg.alt = game.title;
  thumbnailImg.className = "game-thumbnail";

  const infoDiv = document.createElement("div");
  infoDiv.className = "game-info";

  // Title
  const titleDiv = document.createElement("div");
  titleDiv.className = "game-title";
  titleDiv.textContent = game.title;

  // Description
  const descriptionDiv = document.createElement("div");
  descriptionDiv.className = "game-description";
  descriptionDiv.textContent = game.short_description;

  // Genre
  const genreSpan = document.createElement("span");
  genreSpan.className = "game-genre";
  genreSpan.textContent = game.genre;

  // Platform
  const platformSpan = document.createElement("span");
  platformSpan.className = "game-platform";
  platformSpan.textContent = formatPlatform(game.platform);

  // Release date
  const releaseDiv = document.createElement("div");
  releaseDiv.className = "game-meta";
  releaseDiv.textContent = `Released: ${formatDate(game.release_date)}`;

  infoDiv.appendChild(titleDiv);
  infoDiv.appendChild(descriptionDiv);
  infoDiv.appendChild(releaseDiv);
  infoDiv.appendChild(genreSpan);
  infoDiv.appendChild(platformSpan);

  card.appendChild(thumbnailImg);
  card.appendChild(infoDiv);

  // Add click listener to show game details
  if (onCardClick) {
    card.addEventListener("click", () => {
      onCardClick(game.id);
    });
  }

  return card;
}

export { createGameCard };
