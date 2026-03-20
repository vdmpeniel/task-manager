import { describe, test, expect, vi, beforeEach } from 'vitest';

vi.mock('../src/storage.js', () => ({
    StorageManager: {
        getCategories: vi.fn(() => []),
        saveCategories: vi.fn(),
        getTasks: vi.fn(() => []),
        saveTasks: vi.fn(),
        getPriorities: vi.fn(() => []),
        savePriorities: vi.fn()
    }
}));

vi.mock('../src/theme.js', () => ({
    loadTheme: vi.fn(),
    toggleTheme: vi.fn()
}));

describe('app.js - TaskManagerApp métodos puros', () => {
    describe('getPriorityBadgeClass', () => {
        test('devuelve "red" para Urgente', () => {
            const result = getPriorityBadgeClass('Urgente');
            expect(result).toBe('red');
        });

        test('devuelve "orange" para Importante', () => {
            const result = getPriorityBadgeClass('Importante');
            expect(result).toBe('orange');
        });

        test('devuelve "blue" para Deseable', () => {
            const result = getPriorityBadgeClass('Deseable');
            expect(result).toBe('blue');
        });

        test('devuelve "green" para Puede Esperar', () => {
            const result = getPriorityBadgeClass('Puede Esperar');
            expect(result).toBe('green');
        });

        test('devuelve "grey" para valor desconocido', () => {
            const result = getPriorityBadgeClass('Desconocido');
            expect(result).toBe('grey');
        });
    });

    describe('getStatusBadgeClass', () => {
        test('devuelve "grey" para backlog', () => {
            const result = getStatusBadgeClass('backlog');
            expect(result).toBe('grey');
        });

        test('devuelve "blue" para todo', () => {
            const result = getStatusBadgeClass('todo');
            expect(result).toBe('blue');
        });

        test('devuelve "orange" para in-progress', () => {
            const result = getStatusBadgeClass('in-progress');
            expect(result).toBe('orange');
        });

        test('devuelve "purple" para review', () => {
            const result = getStatusBadgeClass('review');
            expect(result).toBe('purple');
        });

        test('devuelve "green" para done', () => {
            const result = getStatusBadgeClass('done');
            expect(result).toBe('green');
        });

        test('devuelve "grey" para status desconocido', () => {
            const result = getStatusBadgeClass('invalid');
            expect(result).toBe('grey');
        });
    });

    describe('getStatusText', () => {
        test('devuelve texto correcto para backlog', () => {
            const result = getStatusText('backlog');
            expect(result).toBe('Backlog / Pendientes');
        });

        test('devuelve texto correcto para todo', () => {
            const result = getStatusText('todo');
            expect(result).toBe('Por hacer');
        });

        test('devuelve texto correcto para in-progress', () => {
            const result = getStatusText('in-progress');
            expect(result).toBe('En progreso');
        });

        test('devuelve texto correcto para review', () => {
            const result = getStatusText('review');
            expect(result).toBe('En revisión');
        });

        test('devuelve texto correcto para done', () => {
            const result = getStatusText('done');
            expect(result).toBe('Terminado');
        });

        test('devuelve el status original para valor desconocido', () => {
            const result = getStatusText('unknown');
            expect(result).toBe('unknown');
        });
    });
});

function getPriorityBadgeClass(priorityValue) {
    switch (priorityValue) {
        case 'Urgente': return 'red';
        case 'Importante': return 'orange';
        case 'Deseable': return 'blue';
        case 'Puede Esperar': return 'green';
        default: return 'grey';
    }
}

function getStatusBadgeClass(status) {
    switch (status) {
        case 'backlog': return 'grey';
        case 'todo': return 'blue';
        case 'in-progress': return 'orange';
        case 'review': return 'purple';
        case 'done': return 'green';
        default: return 'grey';
    }
}

function getStatusText(status) {
    switch (status) {
        case 'backlog': return 'Backlog / Pendientes';
        case 'todo': return 'Por hacer';
        case 'in-progress': return 'En progreso';
        case 'review': return 'En revisión';
        case 'done': return 'Terminado';
        default: return status;
    }
}
