// Theme Functions - Materialize Dark Mode Support

function setTheme(theme) {
    const themeIcons = document.querySelectorAll('.theme-icon');
    
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
        themeIcons.forEach(icon => {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        });
    } else {
        document.body.classList.remove('dark-theme');
        themeIcons.forEach(icon => {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        });
    }
}

export function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const toggle = document.getElementById('theme-toggle');
    const toggleMobile = document.getElementById('theme-toggle-mobile');
    
    setTheme(savedTheme);
    
    if (toggle) {
        toggle.checked = savedTheme === 'dark';
    }
    if (toggleMobile) {
        toggleMobile.checked = savedTheme === 'dark';
    }
}

export function toggleTheme() {
    const isDark = document.body.classList.contains('dark-theme');
    const newTheme = isDark ? 'light' : 'dark';
    
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    
    const toggle = document.getElementById('theme-toggle');
    const toggleMobile = document.getElementById('theme-toggle-mobile');
    
    if (toggle) {
        toggle.checked = newTheme === 'dark';
    }
    if (toggleMobile) {
        toggleMobile.checked = newTheme === 'dark';
    }
}
