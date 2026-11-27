const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

try {
  const savedTheme = localStorage.getItem("research-color-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.dataset.theme = savedTheme;
  }
} catch {
  // The color switch remains usable when the browser blocks local storage.
}

function isDark() {
  return root.dataset.theme ? root.dataset.theme === "dark" : systemTheme.matches;
}

function updateToggle() {
  themeToggle.setAttribute("aria-pressed", String(isDark()));
}

themeToggle.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  updateToggle();
  try {
    localStorage.setItem("research-color-theme", root.dataset.theme);
  } catch {
    // Keep the current choice for this page load.
  }
});

systemTheme.addEventListener("change", updateToggle);
updateToggle();
themeToggle.hidden = false;
