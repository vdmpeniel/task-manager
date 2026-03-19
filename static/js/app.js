// Gestor de Tareas Categóricas - Lógica en JavaScript con localStorage

// Constantes para las claves de localStorage
const STORAGE_KEYS = {
    CATEGORIES: 'task_manager_categories',
    TASKS: 'task_manager_tasks',
    PRIORITIES: 'task_manager_priorities'
};

// Clase para manejar el almacenamiento en localStorage
class StorageManager {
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

// Clase para representar una Categoría
class Category {
    constructor(id, name) {
        this.id = id || Date.now().toString(); // Generar ID único si no se proporciona
        this.name = name;
    }
}

// Clase para representar una Tarea
class Task {
    constructor(id, name, description, status, dueDate, categoryId, priorityId) {
        this.id = id || Date.now().toString(); // Generar ID único si no se proporciona
        this.name = name;
        this.description = description || '';
        this.status = status || 'todo'; // 'todo', 'in-progress', 'done'
        this.dueDate = dueDate || ''; // Formato YYYY-MM-DD
        this.categoryId = categoryId || '';
        this.priorityId = priorityId || '';
    }
}

// Clase para representar una Prioridad
class Priority {
    constructor(id, value) {
        this.id = id || Date.now().toString(); // Generar ID único si no se proporciona
        this.value = value; // 'Urgente', 'Importante', 'Deseable', 'Puede Esperar'
    }
}

// Clase principal de la aplicación
class TaskManagerApp {
    constructor() {
        this.categories = StorageManager.getCategories();
        this.tasks = StorageManager.getTasks();
        this.priorities = StorageManager.getPriorities();
        this.currentEditingCategoryId = null;
        this.currentEditingTaskId = null;
        this.activeFilters = [];
        this.filtersPanelOpenedOnce = false;
        
        this.init();
    }
    
    init() {
        this.loadTheme();
        this.bindEvents();
        this.renderCategories();
        this.renderTasks();
        this.updateCategoryFilters();
        this.initializeDefaultPriorities();
        this.updateFilterButtonState();
    }

    // Theme methods
    loadTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        const toggle = document.getElementById('theme-toggle');
        
        if (savedTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (toggle) toggle.checked = true;
        } else {
            document.documentElement.removeAttribute('data-theme');
            if (toggle) toggle.checked = false;
        }
    }

    toggleTheme() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
    }

    // Método para inicializar prioridades predeterminadas si no existen
    initializeDefaultPriorities() {
        // Si no hay prioridades guardadas, crear las predeterminadas
        if (this.priorities.length === 0) {
            const defaultPriorities = [
                new Priority('p1', 'Urgente'),
                new Priority('p2', 'Importante'),
                new Priority('p3', 'Deseable'),
                new Priority('p4', 'Puede Esperar')
            ];
            this.priorities = defaultPriorities;
            StorageManager.savePriorities(this.priorities);
        }
    }
    
    bindEvents() {
        // Eventos para tema
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('change', () => this.toggleTheme());
        }
        
        // Eventos para categorías
        document.getElementById('add-category-btn').addEventListener('click', () => this.openCategoryModal());
        document.getElementById('category-form').addEventListener('submit', (e) => this.saveCategory(e));
        
        // Eventos para tareas
        document.getElementById('add-task-btn').addEventListener('click', () => this.openTaskModal());
        document.getElementById('task-form').addEventListener('submit', (e) => this.saveTask(e));
        
        // Eventos para filtros (panel de filtros avanzados)
        const addFilterBtn = document.getElementById('add-filter-btn');
        const applyFiltersBtn = document.getElementById('apply-filters-btn');
        const toggleFiltersBtn = document.getElementById('toggle-filters-btn');
        
        if (addFilterBtn) addFilterBtn.addEventListener('click', () => this.addFilterRow());
        if (applyFiltersBtn) applyFiltersBtn.addEventListener('click', () => {
            this.applyFilters();
            this.renderTasks();
        });
        if (toggleFiltersBtn) toggleFiltersBtn.addEventListener('click', () => {
            const filtersPanel = document.getElementById('filters-panel');
            filtersPanel.classList.toggle('show');
            
            if (filtersPanel.classList.contains('show') && !this.filtersPanelOpenedOnce) {
                this.filtersPanelOpenedOnce = true;
                this.addFilterRow();
            }
        });
        
        // Eventos para modales (cerrar al hacer clic en la X)
        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.addEventListener('click', () => this.closeModals());
        });
        
        // Cerrar modal al hacer clic fuera de él
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModals();
            }
        });
    }
    
    // Métodos para categorías
    openCategoryModal(categoryId = null) {
        this.currentEditingCategoryId = categoryId;
        const modalTitle = document.getElementById('category-modal-title');
        const categoryForm = document.getElementById('category-form');
        const categoryNameInput = document.getElementById('category-name');
        
        if (categoryId) {
            // Modo edición
            modalTitle.textContent = 'Editar Categoría';
            const category = this.categories.find(cat => cat.id === categoryId);
            if (category) {
                categoryNameInput.value = category.name;
            }
        } else {
            // Modo creación
            modalTitle.textContent = 'Agregar Categoría';
            categoryNameInput.value = '';
        }
        
        document.getElementById('category-modal').style.display = 'block';
    }
    
    saveCategory(event) {
        event.preventDefault();
        const categoryNameInput = document.getElementById('category-name');
        const name = categoryNameInput.value.trim();
        
        if (!name) {
            this.showAlert('El nombre de la categoría es obligatorio');
            return;
        }
        
        if (this.currentEditingCategoryId) {
            // Actualizar categoría existente
            const categoryIndex = this.categories.findIndex(cat => cat.id === this.currentEditingCategoryId);
            if (categoryIndex !== -1) {
                this.categories[categoryIndex].name = name;
            }
        } else {
            // Crear nueva categoría
            const newCategory = new Category(null, name);
            this.categories.push(newCategory);
        }
        
        StorageManager.saveCategories(this.categories);
        this.renderCategories();
        this.updateCategoryFilters();
        this.closeModals();
    }
    
    deleteCategory(categoryId) {
        this.showConfirm(
            '¿Estás seguro de que quieres eliminar esta categoría? Todas las tareas asociadas también se eliminarán.',
            () => {
                this.tasks = this.tasks.filter(task => task.categoryId !== categoryId);
                StorageManager.saveTasks(this.tasks);
                
                this.categories = this.categories.filter(cat => cat.id !== categoryId);
                StorageManager.saveCategories(this.categories);
                
                this.renderCategories();
                this.renderTasks();
                this.updateCategoryFilters();
            },
            'Eliminar'
        );
    }
    
    // Métodos para tareas
    openTaskModal(taskId = null) {
        this.currentEditingTaskId = taskId;
        const modalTitle = document.getElementById('task-modal-title');
        const taskForm = document.getElementById('task-form');
        const taskNameInput = document.getElementById('task-name');
        const taskDescriptionInput = document.getElementById('task-description');
        const taskStatusSelect = document.getElementById('task-status');
        const taskDueDateInput = document.getElementById('task-due-date');
        const taskCategorySelect = document.getElementById('task-category');
        const taskPrioritySelect = document.getElementById('task-priority');

        // Poblar el dropdown de categorías
        this.populateCategoryDropdown(taskCategorySelect);
        
        // Poblar el dropdown de prioridades
        this.populatePriorityDropdown(taskPrioritySelect);

        if (taskId) {
            // Modo edición
            modalTitle.textContent = 'Editar Tarea';
            const task = this.tasks.find(t => t.id === taskId);
            if (task) {
                taskNameInput.value = task.name;
                taskDescriptionInput.value = task.description;
                taskStatusSelect.value = task.status;
                taskDueDateInput.value = task.dueDate;
                taskCategorySelect.value = task.categoryId;
                taskPrioritySelect.value = task.priorityId;
            }
        } else {
            // Modo creación
            modalTitle.textContent = 'Agregar Tarea';
            taskNameInput.value = '';
            taskDescriptionInput.value = '';
            taskStatusSelect.value = 'todo';
            taskDueDateInput.value = '';
            taskCategorySelect.value = '';
            taskPrioritySelect.value = '';
        }

        document.getElementById('task-modal').style.display = 'block';
    }
    
    saveTask(event) {
        event.preventDefault();
        const taskNameInput = document.getElementById('task-name');
        const taskDescriptionInput = document.getElementById('task-description');
        const taskStatusSelect = document.getElementById('task-status');
        const taskDueDateInput = document.getElementById('task-due-date');
        const taskCategorySelect = document.getElementById('task-category');
        const taskPrioritySelect = document.getElementById('task-priority');
        
        const name = taskNameInput.value.trim();
        const description = taskDescriptionInput.value.trim();
        const status = taskStatusSelect.value;
        const dueDate = taskDueDateInput.value;
        const categoryId = taskCategorySelect.value;
        const priorityId = taskPrioritySelect.value;
        
        if (!name) {
            this.showAlert('El nombre de la tarea es obligatorio');
            return;
        }
        
        if (this.currentEditingTaskId) {
            // Actualizar tarea existente
            const taskIndex = this.tasks.findIndex(task => task.id === this.currentEditingTaskId);
            if (taskIndex !== -1) {
                this.tasks[taskIndex] = new Task(
                    this.currentEditingTaskId,
                    name,
                    description,
                    status,
                    dueDate,
                    categoryId,
                    priorityId
                );
            }
        } else {
            // Crear nueva tarea
            const newTask = new Task(null, name, description, status, dueDate, categoryId, priorityId);
            this.tasks.push(newTask);
        }
        
        StorageManager.saveTasks(this.tasks);
        this.applyFilters();
        this.renderTasks();
        this.closeModals();
    }
    
    deleteTask(taskId) {
        this.showConfirm(
            '¿Estás seguro de que quieres eliminar esta tarea?',
            () => {
                this.tasks = this.tasks.filter(task => task.id !== taskId);
                StorageManager.saveTasks(this.tasks);
                this.renderTasks();
            },
            'Eliminar'
        );
    }
    
    // Métodos para renderizado
    renderCategories() {
        const categoriesList = document.getElementById('categories-list');
        if (!categoriesList) return;
        
        if (this.categories.length === 0) {
            categoriesList.innerHTML = '<p>No hay categorías. Agrega una categoría para comenzar.</p>';
            return;
        }
        
        categoriesList.innerHTML = this.categories.map(category => `
            <div class="category-card">
                <h3>${category.name}</h3>
                <p>ID: ${category.id}</p>
                <div>
                    <button onclick="app.openCategoryModal('${category.id}')">Editar</button>
                    <button onclick="app.deleteCategory('${category.id}')" style="background-color: #e74c3c;">Eliminar</button>
                </div>
            </div>
        `).join('');
    }
    
    renderTasks() {
        const tasksList = document.getElementById('tasks-list');
        if (!tasksList) return;
        
        const filteredTasks = this.getFilteredTasks();
        
        if (filteredTasks.length === 0) {
            tasksList.innerHTML = '<p>No hay tareas que coincidan con los filtros aplicados.</p>';
            return;
        }
        
        tasksList.innerHTML = filteredTasks.map(task => {
            // Encontrar el nombre de la categoría
            const category = this.categories.find(cat => cat.id === task.categoryId);
            const categoryName = category ? category.name : 'Sin categoría';
            
            // Encontrar el valor de la prioridad
            const priority = this.priorities.find(p => p.id === task.priorityId);
            const priorityValue = priority ? priority.value : 'Sin asignar';
            
            // Formatear la fecha límite
            let dueDateDisplay = '';
            if (task.dueDate) {
                const dueDate = new Date(task.dueDate);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                
                const options = { year: 'numeric', month: 'short', day: 'numeric' };
                dueDateDisplay = dueDate.toLocaleDateString(undefined, options);
                
                // Marcar tareas vencidas
                if (dueDate < today && task.status !== 'done') {
                    dueDateDisplay = `<span style="color: red; font-weight: bold;">${dueDateDisplay} (Vencida)</span>`;
                }
            }
            
            // Clase CSS según el estado
            let statusClass = '';
            switch (task.status) {
                case 'todo':
                    statusClass = 'status-todo';
                    break;
                case 'in-progress':
                    statusClass = 'status-in-progress';
                    break;
                case 'done':
                    statusClass = 'status-done';
                    break;
            }
            
            // Clase para el badge de prioridad
            let priorityClass = '';
            if (priority) {
                switch (priority.value) {
                    case 'Urgente':
                        priorityClass = 'priority-urgente';
                        break;
                    case 'Importante':
                        priorityClass = 'priority-importante';
                        break;
                    case 'Deseable':
                        priorityClass = 'priority-deseable';
                        break;
                    case 'Puede Esperar':
                        priorityClass = 'priority-puede-esperar';
                        break;
                }
            }
            
            return `
                <div class="task-card ${statusClass}">
                    <h3>${task.name}</h3>
                    <p>${task.description}</p>
                    <div class="task-meta">
                        <span>Estado: ${this.getStatusText(task.status)}</span>
                        <span>Categoría: ${categoryName}</span>
                        <span>Prioridad: <span class="priority-badge ${priorityClass}">${priorityValue}</span></span>
                        <span>Fecha límite: ${dueDateDisplay || 'No especificada'}</span>
                        <div>
                            <button onclick="app.openTaskModal('${task.id}')">Editar</button>
                            <button onclick="app.deleteTask('${task.id}')" style="background-color: #e74c3c;">Eliminar</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        this.updateFilterButtonState();
    }
    
    updateCategoryFilters() {
        const categoryFilter = document.getElementById('category-filter');
        if (!categoryFilter) return;
        
        // Guardar el valor actualmente seleccionado
        const selectedValue = categoryFilter.value;
        
        // Reiniciar opciones excepto la primera ("Todas")
        categoryFilter.innerHTML = '<option value="all">Todas</option>';
        
        // Añadir todas las categorías
        this.categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category.id;
            option.textContent = category.name;
            categoryFilter.appendChild(option);
        });
        
        // Restaurar el valor seleccionado si aún existe, o usar "Todas" si no
        if (this.categories.some(cat => cat.id === selectedValue)) {
            categoryFilter.value = selectedValue;
        } else {
            categoryFilter.value = 'all';
        }
    }

    // Método auxiliar para poblar un dropdown con categorías
    populateCategoryDropdown(dropdownElement) {
        if (!dropdownElement) return;
        
        // Guardar el valor actualmente seleccionado
        const selectedValue = dropdownElement.value;
        
        // Reiniciar opciones
        dropdownElement.innerHTML = '<option value="">Seleccione una categoría</option>';
        
        // Añadir todas las categorías
        this.categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category.id;
            option.textContent = category.name;
            dropdownElement.appendChild(option);
        });
        
        // Restaurar el valor seleccionado si aún existe
        if (this.categories.some(cat => cat.id === selectedValue)) {
            dropdownElement.value = selectedValue;
        }
    }

    // Método auxiliar para poblar un dropdown con prioridades
    populatePriorityDropdown(dropdownElement) {
        if (!dropdownElement) return;
        
        // Guardar el valor actualmente seleccionado
        const selectedValue = dropdownElement.value;
        
        // Reiniciar opciones
        dropdownElement.innerHTML = '<option value="">Seleccione una prioridad</option>';
        
        // Añadir todas las prioridades
        this.priorities.forEach(priority => {
            const option = document.createElement('option');
            option.value = priority.id;
            option.textContent = priority.value;
            dropdownElement.appendChild(option);
        });
        
        // Restaurar el valor seleccionado si aún existe
        if (this.priorities.some(p => p.id === selectedValue)) {
            dropdownElement.value = selectedValue;
        }
    }
    
    getStatusText(status) {
        switch (status) {
            case 'todo':
                return 'Sin hacer';
            case 'in-progress':
                return 'En progreso';
            case 'done':
                return 'Terminada';
            default:
                return status;
        }
    }
    
    closeModals() {
        document.getElementById('category-modal').style.display = 'none';
        document.getElementById('task-modal').style.display = 'none';
    }

    // Helper methods for filters
    getFilterOptionsForProperty(property) {
        switch (property) {
            case 'category':
                return this.categories.map(cat => ({ id: cat.id, label: cat.name }));
            case 'status':
                return [
                    { id: 'todo', label: 'Sin hacer' },
                    { id: 'in-progress', label: 'En progreso' },
                    { id: 'done', label: 'Terminada' }
                ];
            case 'priority':
                return this.priorities.map(pri => ({ id: pri.id, label: pri.value }));
            default:
                return [];
        }
    }

    getFilterLabel(property) {
        switch (property) {
            case 'category':
                return 'Categoría';
            case 'status':
                return 'Estado';
            case 'priority':
                return 'Prioridad';
            default:
                return property;
        }
    }

    getFilterValueLabel(property, valueId) {
        const options = this.getFilterOptionsForProperty(property);
        const option = options.find(opt => opt.id === valueId);
        return option ? option.label : '';
    }

    // Add a new filter row
    addFilterRow() {
        const container = document.getElementById('filter-rows-container');
        if (!container) return;

        const isFirstFilter = container.querySelectorAll('.filter-row').length === 0;
        
        const row = document.createElement('div');
        row.className = 'filter-row';
        
        const operatorHTML = isFirstFilter ? '' : `
            <select class="operator-select">
                <option value="AND">AND</option>
                <option value="OR">OR</option>
                <option value="NOT">NOT</option>
            </select>
        `;
        
        // Create the HTML content for the filter row
        row.innerHTML = 
            operatorHTML +
            '<label>Filtrar por:</label>' +
            '<select class="property-select">' +
                '<option value="category">Categoría</option>' +
                '<option value="status">Estado</option>' +
                '<option value="priority">Prioridad</option>' +
            '</select>' +
            '<label>Con valor:</label>' +
            '<select class="value-select">' +
                '<option value="">Seleccione un valor</option>' +
            '</select>' +
            '<button class="remove-filter-btn">×</button>';

        container.appendChild(row);

        const propertySelect = row.querySelector('.property-select');
        const valueSelect = row.querySelector('.value-select');
        const operatorSelect = row.querySelector('.operator-select');
        const removeBtn = row.querySelector('.remove-filter-btn');

        if (propertySelect) {
            propertySelect.addEventListener('change', () => {
                this.updateFilterValueSelect(propertySelect.value, valueSelect);
                this.updateFilterButtonState();
            });
            this.updateFilterValueSelect(propertySelect.value, valueSelect);
        }

        if (valueSelect) {
            valueSelect.addEventListener('change', () => {
                this.updateFilterButtonState();
            });
        }

        if (operatorSelect) {
            operatorSelect.addEventListener('change', () => {
                this.updateFilterButtonState();
            });
        }

        if (removeBtn) {
            removeBtn.addEventListener('click', () => {
                row.remove();
                
                if (container.querySelectorAll('.filter-row').length === 0) {
                    this.addFilterRow();
                }
                
                this.applyFilters();
                this.renderTasks();
            });
        }
        
        this.updateFilterButtonState();
    }

    // Update the value select options based on the selected property
    updateFilterValueSelect(property, valueSelect) {
        if (!valueSelect) return;

        // Get the options for the property
        const options = this.getFilterOptionsForProperty(property);

        // Clear and rebuild options
        valueSelect.innerHTML = '<option value="">Seleccione un valor</option>';

        options.forEach(option => {
            const optionElement = document.createElement('option');
            optionElement.value = option.id;
            optionElement.textContent = option.label;
            valueSelect.appendChild(optionElement);
        });
    }

    // Apply the current filters from the UI
    applyFilters() {
        const container = document.getElementById('filter-rows-container');
        if (!container) return;

        // Clear current active filters
        this.activeFilters = [];

        // Get all filter rows
        const rows = container.querySelectorAll('.filter-row');
        rows.forEach(row => {
            const propertySelect = row.querySelector('.property-select');
            const valueSelect = row.querySelector('.value-select');

            if (propertySelect && valueSelect) {
                const property = propertySelect.value;
                const value = valueSelect.value;

                if (property && value) {
                    const operatorSelect = row.querySelector('.operator-select');
                    const operator = operatorSelect ? operatorSelect.value : 'AND';
                    this.activeFilters.push({ property, value, operator });

                }
            }
        });
    }

    // Get filtered tasks based on current filter configuration
    getFilteredTasks() {
        const container = document.getElementById('filter-rows-container');
        if (!container) return [...this.tasks];

        const rows = container.querySelectorAll('.filter-row');
        if (rows.length === 0) return [...this.tasks];

        let result = [...this.tasks];
        let isFirstFilter = true;

        rows.forEach(row => {
            const propertySelect = row.querySelector('.property-select');
            const valueSelect = row.querySelector('.value-select');
            const operatorSelect = row.querySelector('.operator-select');

            if (!propertySelect || !valueSelect || !propertySelect.value || !valueSelect.value) {
                return;
            }

            const operator = isFirstFilter ? 'AND' : (operatorSelect ? operatorSelect.value : 'AND');
            const property = propertySelect.value;
            const value = valueSelect.value;

            // Get matching tasks for this filter
            let filterMatches;
            switch (property) {
                case 'category':
                    filterMatches = this.tasks.filter(t => t.categoryId === value);
                    break;
                case 'status':
                    filterMatches = this.tasks.filter(t => t.status === value);
                    break;
                case 'priority':
                    filterMatches = this.tasks.filter(t => t.priorityId === value);
                    break;
                default:
                    filterMatches = [];
            }

            // Apply operator
            switch (operator) {
                case 'AND':
                    result = result.filter(task => filterMatches.some(m => m.id === task.id));
                    break;
                case 'OR':
                    filterMatches.forEach(task => {
                        if (!result.some(r => r.id === task.id)) {
                            result.push(task);
                        }
                    });
                    break;
                case 'NOT':
                    result = result.filter(task => !filterMatches.some(m => m.id === task.id));
                    break;
            }

            isFirstFilter = false;
        });

        return result;
    }

    // Update the filter button state based on configured filters and results
    updateFilterButtonState() {
        const container = document.getElementById('filter-rows-container');
        const applyBtn = document.getElementById('apply-filters-btn');
        if (!container || !applyBtn) return;

        const rows = container.querySelectorAll('.filter-row');
        
        // Count valid filters (filters with property AND value selected)
        let validFiltersCount = 0;
        rows.forEach(row => {
            const propertySelect = row.querySelector('.property-select');
            const valueSelect = row.querySelector('.value-select');

            if (propertySelect && valueSelect && propertySelect.value && valueSelect.value) {
                validFiltersCount++;
            }
        });

        // Get filtered tasks using getFilteredTasks()
        const filteredTasks = this.getFilteredTasks();
        const resultCount = filteredTasks.length;

        if (validFiltersCount > 0) {
            if (resultCount === 0) {
                applyBtn.textContent = 'Sin Resultados';
                applyBtn.disabled = true;
            } else {
                applyBtn.textContent = `Filtrar (${resultCount})`;
                applyBtn.disabled = false;
            }
        } else {
            applyBtn.disabled = true;
            applyBtn.textContent = 'Filtrar';
        }
    }

    // === GENERIC MODAL METHODS ===

    showAlert(message) {
        const modal = document.getElementById('generic-modal');
        const messageEl = document.getElementById('generic-modal-message');
        const buttonsEl = document.getElementById('generic-modal-buttons');
        const iconEl = document.getElementById('generic-modal-icon');
        
        if (iconEl) iconEl.innerHTML = '<i class="fa-solid fa-circle-exclamation" style="color: #f39c12;"></i>';
        if (messageEl) messageEl.textContent = message;
        if (buttonsEl) {
            buttonsEl.innerHTML = '<button onclick="app.closeGenericModal()">OK</button>';
        }
        
        if (modal) modal.style.display = 'block';
    }

    showConfirm(message, onConfirm, confirmText = 'Aceptar', cancelText = 'Cancelar') {
        const modal = document.getElementById('generic-modal');
        const messageEl = document.getElementById('generic-modal-message');
        const buttonsEl = document.getElementById('generic-modal-buttons');
        const iconEl = document.getElementById('generic-modal-icon');
        
        if (iconEl) iconEl.innerHTML = '<i class="fa-solid fa-circle-question" style="color: #3498db;"></i>';
        if (messageEl) messageEl.textContent = message;
        if (buttonsEl) {
            buttonsEl.innerHTML = `
                <button onclick="app.closeGenericModal()" style="background-color: var(--text-secondary);">${cancelText}</button>
                <button onclick="app.confirmAction()">${confirmText}</button>
            `;
        }
        
        this.pendingConfirmCallback = onConfirm;
        if (modal) modal.style.display = 'block';
    }

    closeGenericModal() {
        const modal = document.getElementById('generic-modal');
        if (modal) modal.style.display = 'none';
        this.pendingConfirmCallback = null;
    }

    confirmAction() {
        const callback = this.pendingConfirmCallback;
        this.closeGenericModal();
        if (callback) callback();
    }
}

// Inicializar la aplicación inmediatamente (script is at bottom of body)
window.app = new TaskManagerApp();
