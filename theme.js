const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const initTheme = savedTheme || (prefersDark? 'dark' : 'light');
document.documentElement.setAttribute("data-theme", initTheme);