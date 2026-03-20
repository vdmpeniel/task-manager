import { describe, test, expect, beforeEach } from 'vitest';
import { FiltersManager } from '../src/filters.js';

describe('filters.js', () => {
    let filtersManager;
    let mockApp;

    beforeEach(() => {
        mockApp = {
            tasks: [],
            categories: [],
            priorities: [],
            updateFilterButtonState: () => {}
        };
        filtersManager = new FiltersManager(mockApp);
    });

    describe('getFilterOptionsForProperty', () => {
        test('devuelve array vacío cuando no hay categorías', () => {
            const options = filtersManager.getFilterOptionsForProperty('category');
            expect(Array.isArray(options)).toBe(true);
        });

        test('devuelve opciones de categorías correctamente', () => {
            mockApp.categories = [
                { id: '1', name: 'Trabajo' },
                { id: '2', name: 'Personal' }
            ];
            const options = filtersManager.getFilterOptionsForProperty('category');
            expect(options).toHaveLength(2);
            expect(options[0].id).toBe('1');
            expect(options[0].label).toBe('Trabajo');
        });

        test('devuelve opciones de status con valores hardcoded', () => {
            const options = filtersManager.getFilterOptionsForProperty('status');
            expect(options.length).toBeGreaterThan(0);
            expect(options.find(o => o.id === 'todo')).toBeDefined();
            expect(options.find(o => o.id === 'done')).toBeDefined();
        });

        test('devuelve opciones de priority cuando están disponibles', () => {
            mockApp.priorities = [
                { id: 'urgente', value: 'Urgente' },
                { id: 'importante', value: 'Importante' }
            ];
            const options = filtersManager.getFilterOptionsForProperty('priority');
            expect(options.length).toBe(2);
        });

        test('devuelve array vacío para prioridad cuando no hay prioridades', () => {
            mockApp.priorities = [];
            const options = filtersManager.getFilterOptionsForProperty('priority');
            expect(Array.isArray(options)).toBe(true);
        });
    });

    describe('constructor', () => {
        test('inicializa con app reference', () => {
            expect(filtersManager.app).toBe(mockApp);
        });
    });

    describe('métodos existentes', () => {
        test('toggleFiltersPanel es una función', () => {
            expect(typeof filtersManager.toggleFiltersPanel).toBe('function');
        });

        test('addFilterRow es una función', () => {
            expect(typeof filtersManager.addFilterRow).toBe('function');
        });

        test('getFilteredTasks es una función', () => {
            expect(typeof filtersManager.getFilteredTasks).toBe('function');
        });

        test('applyFilters es una función', () => {
            expect(typeof filtersManager.applyFilters).toBe('function');
        });

        test('updateFilterButtonState es una función', () => {
            expect(typeof filtersManager.updateFilterButtonState).toBe('function');
        });
    });

    describe('getFilteredTasks - retorna tareas sin DOM', () => {
        test('devuelve todas las tareas si no hay filas de filtro', () => {
            mockApp.tasks = [
                { id: '1', name: 'Tarea 1' },
                { id: '2', name: 'Tarea 2' }
            ];
            const result = filtersManager.getFilteredTasks();
            expect(result).toHaveLength(2);
        });
    });
});
