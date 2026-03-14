const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

function setTheme(theme) {
    body.dataset.theme = theme;
    localStorage.setItem('theme', theme);
    themeToggle.textContent = theme === 'dark' ? '☀ Light' : '☾ Dark';
}

themeToggle.addEventListener('click', () => {
    const current = body.dataset.theme;
    setTheme(current === 'dark' ? 'light' : 'dark');
});

document.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem('theme') || 'dark';
    setTheme(saved);
});
