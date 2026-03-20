import { describe, test, expect, beforeEach } from 'vitest';
import { loadTheme, toggleTheme } from '../src/theme.js';

describe('theme.js', () => {
    beforeEach(() => {
        document.body.className = '';
        document.body.innerHTML = `
            <input type="checkbox" id="theme-toggle">
            <input type="checkbox" id="theme-toggle-mobile">
            <i class="fa-solid fa-moon theme-icon"></i>
        `;
    });

    describe('loadTheme', () => {
        test('no agrega clase dark-theme si no hay preferencia guardada', () => {
            localStorage.removeItem('theme');
            loadTheme();
            expect(document.body.classList.contains('dark-theme')).toBe(false);
        });

        test('carga tema oscuro desde localStorage cuando theme es "dark"', () => {
            localStorage.setItem('theme', 'dark');
            loadTheme();
            expect(document.body.classList.contains('dark-theme')).toBe(true);
        });

        test('no agrega clase dark-theme si theme es "light"', () => {
            localStorage.setItem('theme', 'light');
            loadTheme();
            expect(document.body.classList.contains('dark-theme')).toBe(false);
        });

        test('actualiza el checkbox cuando carga tema oscuro', () => {
            localStorage.setItem('theme', 'dark');
            loadTheme();
            const toggle = document.getElementById('theme-toggle');
            expect(toggle.checked).toBe(true);
        });
    });

    describe('toggleTheme', () => {
        test('toggle de light a dark', () => {
            localStorage.setItem('theme', 'light');
            toggleTheme();
            expect(document.body.classList.contains('dark-theme')).toBe(true);
            expect(localStorage.getItem('theme')).toBe('dark');
        });

        test('toggle de dark a light', () => {
            document.body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
            toggleTheme();
            expect(document.body.classList.contains('dark-theme')).toBe(false);
            expect(localStorage.getItem('theme')).toBe('light');
        });

        test('guarda preferencia en localStorage', () => {
            localStorage.removeItem('theme');
            toggleTheme();
            expect(localStorage.getItem('theme')).toBe('dark');
        });

        test('alternar dos veces vuelve al estado original', () => {
            localStorage.removeItem('theme');
            toggleTheme();
            toggleTheme();
            expect(document.body.classList.contains('dark-theme')).toBe(false);
        });
    });
});
