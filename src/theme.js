// Theme Functions - Bootstrap Dark Mode Support

function setTheme(theme) {
    const navbar = document.querySelector('.navbar');
    
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        document.documentElement.setAttribute('data-bs-theme', 'dark');
        if (navbar) navbar.setAttribute('data-bs-theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
        document.documentElement.setAttribute('data-bs-theme', 'light');
        if (navbar) navbar.setAttribute('data-bs-theme', 'light');
    }
}

export function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const toggle = document.getElementById('theme-toggle');
    
    setTheme(savedTheme);
    if (toggle) toggle.checked = savedTheme === 'dark';
}

export function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    
    if (document.getElementById('theme-toggle')) {
        document.getElementById('theme-toggle').checked = newTheme === 'dark';
    }
}
