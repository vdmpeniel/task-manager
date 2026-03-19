// Storage keys for localStorage
export const STORAGE_KEYS = {
    CATEGORIES: 'task_manager_categories',
    TASKS: 'task_manager_tasks',
    PRIORITIES: 'task_manager_priorities'
};

// Storage manager class
export class StorageManager {
    static getCategories() {
        const categories = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
        return categories ? JSON.parse(categories) : [];
    }

    static saveCategories(categories) {
        localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    }

    static getTasks() {
        const tasks = localStorage.getItem(STORAGE_KEYS.TASKS);
        return tasks ? JSON.parse(tasks) : [];
    }

    static saveTasks(tasks) {
        localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    }

    static getPriorities() {
        const priorities = localStorage.getItem(STORAGE_KEYS.PRIORITIES);
        return priorities ? JSON.parse(priorities) : [];
    }

    static savePriorities(priorities) {
        localStorage.setItem(STORAGE_KEYS.PRIORITIES, JSON.stringify(priorities));
    }
}

// Category class
export class Category {
    constructor(id, name) {
        this.id = id || Date.now().toString();
        this.name = name;
    }
}

// Task class
export class Task {
    constructor(id, name, description, status, dueDate, categoryId, priorityId) {
        this.id = id || Date.now().toString();
        this.name = name;
        this.description = description || '';
        this.status = status || 'backlog';
        this.dueDate = dueDate || '';
        this.categoryId = categoryId || '';
        this.priorityId = priorityId || '';
    }
}

// Priority class
export class Priority {
    constructor(id, value) {
        this.id = id || Date.now().toString();
        this.value = value;
    }
}
