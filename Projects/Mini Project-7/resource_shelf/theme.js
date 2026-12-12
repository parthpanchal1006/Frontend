export function initializeTheme() {
  const savedTheme = localStorage.getItem("shelfTheme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }

  updateThemeButton();
}

export function toggleTheme() {
  document.body.classList.toggle("dark");

  const currentTheme = document.body.classList.contains("dark")
    ? "dark"
    : "light";

  localStorage.setItem("shelfTheme", currentTheme);

  updateThemeButton();
}

function updateThemeButton() {
  const themeBtn = document.getElementById("themeBtn");

  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "☀️ Light Mode";
  } else {
    themeBtn.textContent = "🌙 Dark Mode";
  }
}
