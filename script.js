// dark mode toggle functionality
const darkModeToggle = document.getElementById('dark-mode-toggle');
const htmlElement = document.documentElement;

// checks for saved dark mode preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    htmlElement.setAttribute('data-theme', 'dark');
    darkModeToggle.classList.add('active');
}

// toggle dark mode
darkModeToggle.addEventListener('click', () => {
    darkModeToggle.classList.toggle('active');
    
    if (darkModeToggle.classList.contains('active')) {
        htmlElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        htmlElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    }
});
