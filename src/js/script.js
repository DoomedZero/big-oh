const root = document.documentElement;
const themeButton = document.getElementById('theme-button');

themeButton.addEventListener('click', () => {
    const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);

})

const logo = document.getElementById('logo');

logo.addEventListener('click', () => {
    window.location.reload();
})