// DOM Elements
const loadingElement = document.getElementById("loading");
const errorElement = document.getElementById("error");

// Shows or hides the loading indicator
 function showLoading(isLoading) {
  if (isLoading) {
    loadingElement.textContent = "Loading games...";
  } else {
    loadingElement.textContent = "";
  }
}

// Shows an error message
 function showError(message) {
  errorElement.textContent = message;
  errorElement.style.display = "block";
}

// Hides the error message
 function hideError() {
  errorElement.style.display = "none";
  errorElement.textContent = "";
}

// Formats the platform string to be more readable
 function formatPlatform(platform) {
  const platformMap = {
    "pc (windows)": "PC (Windows)",
    "web browser": "Web Browser",
    android: "Android",
  };

  return platformMap[platform.toLowerCase()] || platform;
}

// Formats the release date
 function formatDate(dateString) {
  if (!dateString) return "N/A";

  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export { showLoading, hideError, showError, formatPlatform, formatDate, }