function sortGames(games, sortOrder) {
  const gamesCopy = [...games];

  switch (sortOrder) {
    case "alphabetical":
      gamesCopy.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "release-date":
      gamesCopy.sort((a, b) => {
        const dateA = new Date(a.release_date || 0);
        const dateB = new Date(b.release_date || 0);
        return dateB - dateA;
      });
      break;
    case "relevance":
    default:
      // Keep original order (as returned from API)
      break;
  }

  return gamesCopy;
}

export { sortGames };
