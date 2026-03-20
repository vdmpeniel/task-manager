import { describe, test, expect, beforeEach } from 'vitest';
import { StorageManager, Category, Task, Priority, STORAGE_KEYS } from '../src/storage.js';

describe('storage.js', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    describe('STORAGE_KEYS', () => {
        test('contiene las claves esperadas', () => {
            expect(STORAGE_KEYS.CATEGORIES).toBe('task_manager_categories');
            expect(STORAGE_KEYS.TASKS).toBe('task_manager_tasks');
            expect(STORAGE_KEYS.PRIORITIES).toBe('task_manager_priorities');
        });
    });

    describe('Category', () => {
        test('crea instancia con id y name', () => {
            const category = new Category('cat-1', 'Trabajo');
            expect(category.id).toBe('cat-1');
            expect(category.name).toBe('Trabajo');
        });

        test('genera id automáticamente si no se provee', () => {
            const category = new Category(null, 'Trabajo');
            expect(category.id).toBeDefined();
            expect(typeof category.id).toBe('string');
        });
    });

    describe('Task', () => {
        test('crea instancia con todas las propiedades', () => {
            const task = new Task('task-1', 'Tarea 1', 'Descripción', 'todo', '2024-12-31', 'cat-1', 'p1');
            expect(task.id).toBe('task-1');
            expect(task.name).toBe('Tarea 1');
            expect(task.description).toBe('Descripción');
            expect(task.status).toBe('todo');
            expect(task.dueDate).toBe('2024-12-31');
            expect(task.categoryId).toBe('cat-1');
            expect(task.priorityId).toBe('p1');
        });

        test('valores por defecto son strings vacíos', () => {
            const task = new Task('task-1', 'Tarea');
            expect(task.description).toBe('');
            expect(task.status).toBe('backlog');
            expect(task.dueDate).toBe('');
            expect(task.categoryId).toBe('');
            expect(task.priorityId).toBe('');
        });

        test('genera id automáticamente si no se provee', () => {
            const task = new Task(null, 'Tarea');
            expect(task.id).toBeDefined();
            expect(typeof task.id).toBe('string');
        });
    });

    describe('Priority', () => {
        test('crea instancia con id y value', () => {
            const priority = new Priority('urgente', 'Urgente');
            expect(priority.id).toBe('urgente');
            expect(priority.value).toBe('Urgente');
        });

        test('genera id automáticamente si no se provee', () => {
            const priority = new Priority(null, 'Test');
            expect(priority.id).toBeDefined();
            expect(typeof priority.id).toBe('string');
        });
    });

    describe('StorageManager (métodos estáticos)', () => {
        describe('getCategories / saveCategories', () => {
            test('getCategories devuelve array vacío inicialmente', () => {
                const categories = StorageManager.getCategories();
                expect(Array.isArray(categories)).toBe(true);
                expect(categories).toHaveLength(0);
            });

            test('saveCategories persiste en localStorage', () => {
                const cat = new Category('cat-1', 'Trabajo');
                StorageManager.saveCategories([cat]);
                const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.CATEGORIES));
                expect(stored).toHaveLength(1);
                expect(stored[0].id).toBe('cat-1');
            });

            test('getCategories devuelve categorías guardadas', () => {
                const cat = new Category('cat-1', 'Trabajo');
                StorageManager.saveCategories([cat]);
                const categories = StorageManager.getCategories();
                expect(categories).toHaveLength(1);
                expect(categories[0].id).toBe('cat-1');
            });
        });

        describe('getTasks / saveTasks', () => {
            test('getTasks devuelve array vacío inicialmente', () => {
                const tasks = StorageManager.getTasks();
                expect(Array.isArray(tasks)).toBe(true);
                expect(tasks).toHaveLength(0);
            });

            test('saveTasks persiste en localStorage', () => {
                const task = new Task('task-1', 'Tarea 1');
                StorageManager.saveTasks([task]);
                const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.TASKS));
                expect(stored).toHaveLength(1);
                expect(stored[0].name).toBe('Tarea 1');
            });

            test('getTasks devuelve tareas guardadas', () => {
                const task = new Task('task-1', 'Tarea 1');
                StorageManager.saveTasks([task]);
                const tasks = StorageManager.getTasks();
                expect(tasks).toHaveLength(1);
                expect(tasks[0].id).toBe('task-1');
            });
        });

        describe('getPriorities / savePriorities', () => {
            test('getPriorities devuelve array vacío inicialmente', () => {
                const priorities = StorageManager.getPriorities();
                expect(Array.isArray(priorities)).toBe(true);
                expect(priorities).toHaveLength(0);
            });

            test('savePriorities persiste en localStorage', () => {
                const priority = new Priority('p1', 'Prioridad 1');
                StorageManager.savePriorities([priority]);
                const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.PRIORITIES));
                expect(stored).toHaveLength(1);
                expect(stored[0].id).toBe('p1');
            });

            test('getPriorities devuelve prioridades guardadas', () => {
                const priority = new Priority('p1', 'Prioridad 1');
                StorageManager.savePriorities([priority]);
                const priorities = StorageManager.getPriorities();
                expect(priorities).toHaveLength(1);
                expect(priorities[0].id).toBe('p1');
            });
        });
    });
});
