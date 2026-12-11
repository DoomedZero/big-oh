const root = document.documentElement;
const themeButton = document.getElementById('theme-button');
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

const initTheme = savedTheme || (prefersDark? 'dark' : 'light');
root.setAttribute("data-theme", initTheme);

themeButton.addEventListener('click', () => {

    console.log('test')

    const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
    
})