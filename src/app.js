// Gestor de Tareas Categóricas - TaskManagerApp (Materialize Version)

import { StorageManager, Category, Task, Priority } from './storage.js';
import { showAlert, showConfirm } from './ui.js';
import { loadTheme, toggleTheme } from './theme.js';
import { FiltersManager } from './filters.js';

export class TaskManagerApp {
    constructor() {
        this.categories = StorageManager.getCategories();
        this.tasks = StorageManager.getTasks();
        this.priorities = StorageManager.getPriorities();
        this.currentEditingCategoryId = null;
        this.currentEditingTaskId = null;
        this.activeFilters = [];
        this.filtersManager = new FiltersManager(this);
        
        this.init();
    }
    
    init() {
        loadTheme();
        this.initializeMaterialize();
        this.bindEvents();
        this.initializeDefaultCategories();
        this.renderCategories();
        this.renderTasks();
        this.initializeDefaultPriorities();
        this.updateFilterButtonState();
        this.renderKanbanBoard();
    }

    initializeMaterialize() {
        // Initialize Tabs
        const tabs = document.querySelectorAll('.tabs');
        M.Tabs.init(tabs);

        // Initialize Sidenav
        const sidenav = document.querySelectorAll('.sidenav');
        M.Sidenav.init(sidenav);

        // Initialize Modals
        const modals = document.querySelectorAll('.modal');
        M.Modal.init(modals);

        // Initialize Selects
        const selects = document.querySelectorAll('select');
        M.FormSelect.init(selects);
    }

    initializeDefaultCategories() {
        if (this.categories.length === 0) {
            const defaultCategories = [
                new Category('cat1', 'Domestica'),
                new Category('cat2', 'Tecnica'),
                new Category('cat3', 'Diligencia'),
                new Category('cat4', 'Legal'),
                new Category('cat5', 'Familiar'),
                new Category('cat6', 'Personal'),
                new Category('cat7', 'Trabajo')
            ];
            this.categories = defaultCategories;
            StorageManager.saveCategories(this.categories);
        }
    }

    initializeDefaultPriorities() {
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

    positionDropdowns() {
        const dropdowns = document.querySelectorAll('.dropdown-content.active');
        dropdowns.forEach(dropdown => {
            const select = dropdown.previousElementSibling;
            if (select && select.tagName === 'SELECT') {
                const rect = select.getBoundingClientRect();
                dropdown.style.top = `${rect.bottom + window.scrollY + 4}px`;
                dropdown.style.left = `${rect.left}px`;
                dropdown.style.width = `${rect.width}px`;
                dropdown.style.minWidth = `${rect.width}px`;
            }
        });
    }
    
    bindEvents() {
        // Theme toggles
        const themeToggle = document.getElementById('theme-toggle');
        const themeToggleMobile = document.getElementById('theme-toggle-mobile');
        
        if (themeToggle) {
            themeToggle.addEventListener('change', () => toggleTheme());
        }
        if (themeToggleMobile) {
            themeToggleMobile.addEventListener('change', () => toggleTheme());
        }
        
        // Settings buttons
        const settingsBtn = document.getElementById('settings-btn');
        const settingsBtnMobile = document.getElementById('settings-btn-mobile');
        
        if (settingsBtn) {
            settingsBtn.addEventListener('click', () => this.openSettingsModal());
        }
        if (settingsBtnMobile) {
            settingsBtnMobile.addEventListener('click', () => {
                const sidenav = M.Sidenav.getInstance(document.querySelector('.sidenav'));
                if (sidenav) sidenav.close();
                this.openSettingsModal();
            });
        }
        
        document.getElementById('factory-reset-confirm-btn').addEventListener('click', () => this.factoryReset());
        
        // Position dropdowns when shown
        document.addEventListener('DOMNodeInserted', (e) => {
            if (e.target.classList && e.target.classList.contains('dropdown-content')) {
                setTimeout(() => this.positionDropdowns(), 0);
            }
        });
        
        // Category buttons
        document.getElementById('add-category-btn').addEventListener('click', () => this.openCategoryModal());
        document.getElementById('category-form').addEventListener('submit', (e) => this.saveCategory(e));
        
        // Task buttons
        document.getElementById('add-task-btn').addEventListener('click', () => this.openTaskModal());
        document.getElementById('add-task-btn-kanban').addEventListener('click', () => this.openTaskModal());
        document.getElementById('task-form').addEventListener('submit', (e) => this.saveTask(e));
        
        // Filter buttons
        const addFilterBtn = document.getElementById('add-filter-btn');
        const applyFiltersBtn = document.getElementById('apply-filters-btn');
        const toggleFiltersBtn = document.getElementById('toggle-filters-btn');
        
        if (addFilterBtn) addFilterBtn.addEventListener('click', () => this.filtersManager.addFilterRow());
        if (applyFiltersBtn) applyFiltersBtn.addEventListener('click', () => {
            this.applyFilters();
            this.renderTasks();
        });
        if (toggleFiltersBtn) toggleFiltersBtn.addEventListener('click', () => {
            this.filtersManager.toggleFiltersPanel();
        });
    }

    openSettingsModal() {
        const modal = M.Modal.getInstance(document.getElementById('settings-modal'));
        if (modal) {
            modal.open();
        } else {
            const modalEl = document.getElementById('settings-modal');
            const instance = M.Modal.init(modalEl);
            instance.open();
        }
    }

    factoryReset() {
        const modalEl = document.getElementById('settings-modal');
        const modal = M.Modal.getInstance(modalEl);
        if (modal) modal.close();
        
        setTimeout(() => {
            showConfirm(
                '¿Estás seguro de que quieres borrar toda la información? Esta acción no se puede deshacer.',
                () => {
                    localStorage.removeItem('task_manager_tasks');
                    localStorage.removeItem('task_manager_categories');
                    localStorage.removeItem('task_manager_priorities');
                    location.reload();
                },
                'Borrar todo',
                () => {
                    this.openSettingsModal();
                }
            );
        }, 150);
    }
    
    openCategoryModal(categoryId = null) {
        this.currentEditingCategoryId = categoryId;
        const modalTitle = document.getElementById('category-modal-title');
        const categoryNameInput = document.getElementById('category-name');
        
        if (categoryId) {
            modalTitle.innerHTML = '<i class="fa-solid fa-folder-edit me-2"></i>Editar Categoría';
            const category = this.categories.find(cat => cat.id === categoryId);
            if (category) {
                categoryNameInput.value = category.name;
            }
        } else {
            modalTitle.innerHTML = '<i class="fa-solid fa-folder-plus me-2"></i>Agregar Categoría';
            categoryNameInput.value = '';
        }
        
        const modalEl = document.getElementById('category-modal');
        const modal = M.Modal.getInstance(modalEl);
        if (modal) {
            modal.open();
        } else {
            const instance = M.Modal.init(modalEl);
            instance.open();
        }
    }
    
    saveCategory(event) {
        event.preventDefault();
        const categoryNameInput = document.getElementById('category-name');
        const name = categoryNameInput.value.trim();
        
        if (!name) {
            showAlert('El nombre de la categoría es obligatorio');
            return;
        }
        
        if (this.currentEditingCategoryId) {
            const categoryIndex = this.categories.findIndex(cat => cat.id === this.currentEditingCategoryId);
            if (categoryIndex !== -1) {
                this.categories[categoryIndex].name = name;
            }
        } else {
            const newCategory = new Category(null, name);
            this.categories.push(newCategory);
        }
        
        StorageManager.saveCategories(this.categories);
        this.renderCategories();
        const modal = M.Modal.getInstance(document.getElementById('category-modal'));
        if (modal) modal.close();
    }
    
    deleteCategory(categoryId) {
        showConfirm(
            '¿Estás seguro de que quieres eliminar esta categoría? Todas las tareas asociadas también se eliminarán.',
            () => {
                this.tasks = this.tasks.filter(task => task.categoryId !== categoryId);
                StorageManager.saveTasks(this.tasks);
                
                this.categories = this.categories.filter(cat => cat.id !== categoryId);
                StorageManager.saveCategories(this.categories);
                
                this.renderCategories();
                this.renderTasks();
            },
            'Eliminar'
        );
    }
    
    openTaskModal(taskId = null) {
        this.currentEditingTaskId = taskId;
        const modalTitle = document.getElementById('task-modal-title');
        const taskNameInput = document.getElementById('task-name');
        const taskDescriptionInput = document.getElementById('task-description');
        const taskStatusSelect = document.getElementById('task-status');
        const taskDueDateInput = document.getElementById('task-due-date');
        const taskCategorySelect = document.getElementById('task-category');
        const taskPrioritySelect = document.getElementById('task-priority');

        this.populateCategoryDropdown(taskCategorySelect);
        this.populatePriorityDropdown(taskPrioritySelect);

        if (taskId) {
            modalTitle.innerHTML = '<i class="fa-solid fa-edit me-2"></i>Editar Tarea';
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
            modalTitle.innerHTML = '<i class="fa-solid fa-tasks me-2"></i>Agregar Tarea';
            taskNameInput.value = '';
            taskDescriptionInput.value = '';
            taskStatusSelect.value = 'backlog';
            taskDueDateInput.value = '';
            taskCategorySelect.value = '';
            taskPrioritySelect.value = '';
        }

        // Re-initialize selects after populating
        M.FormSelect.init(taskStatusSelect);
        M.FormSelect.init(taskCategorySelect);
        M.FormSelect.init(taskPrioritySelect);

        const modalEl = document.getElementById('task-modal');
        const modal = M.Modal.getInstance(modalEl);
        if (modal) {
            modal.open();
        } else {
            const instance = M.Modal.init(modalEl);
            instance.open();
        }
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
            showAlert('El nombre de la tarea es obligatorio');
            return;
        }
        
        if (this.currentEditingTaskId) {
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
            const newTask = new Task(null, name, description, status, dueDate, categoryId, priorityId);
            this.tasks.push(newTask);
        }
        
        StorageManager.saveTasks(this.tasks);
        this.applyFilters();
        this.renderTasks();
        this.renderKanbanBoard();
        const modal = M.Modal.getInstance(document.getElementById('task-modal'));
        if (modal) modal.close();
    }
    
    deleteTask(taskId) {
        showConfirm(
            '¿Estás seguro de que quieres eliminar esta tarea?',
            () => {
                this.tasks = this.tasks.filter(task => task.id !== taskId);
                StorageManager.saveTasks(this.tasks);
                this.renderTasks();
                this.renderKanbanBoard();
            },
            'Eliminar'
        );
    }
    
    renderCategories() {
        const categoriesList = document.getElementById('categories-list');
        if (!categoriesList) return;
        
        if (this.categories.length === 0) {
            categoriesList.innerHTML = '<p class="grey-text">No hay categorías. Agrega una para comenzar.</p>';
            return;
        }
        
        categoriesList.innerHTML = this.categories.map(category => `
            <div class="card mb-2">
                <div class="card-content" style="padding: 10px;">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <span class="card-title" style="font-size: 1rem; margin-bottom: 0;">${category.name}</span>
                            <p class="grey-text" style="font-size: 0.75rem; margin: 0;">ID: ${category.id.substring(0, 8)}...</p>
                        </div>
                        <div>
                            <a class="btn-flat waves-effect" onclick="app.openCategoryModal('${category.id}')" style="padding: 4px;">
                                <i class="fa-solid fa-pen blue-text"></i>
                            </a>
                            <a class="btn-flat waves-effect" onclick="app.deleteCategory('${category.id}')" style="padding: 4px;">
                                <i class="fa-solid fa-trash red-text"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    renderTasks() {
        const tasksList = document.getElementById('tasks-list');
        if (!tasksList) return;
        
        const filteredTasks = this.filtersManager.getFilteredTasks();
        
        if (filteredTasks.length === 0) {
            tasksList.innerHTML = '<p class="grey-text">No hay tareas que coincidan con los filtros aplicados.</p>';
            this.updateFilterButtonState();
            return;
        }
        
        tasksList.innerHTML = filteredTasks.map(task => {
            const category = this.categories.find(cat => cat.id === task.categoryId);
            const categoryName = category ? category.name : 'Sin categoría';
            
            const priority = this.priorities.find(p => p.id === task.priorityId);
            const priorityValue = priority ? priority.value : 'Sin asignar';
            
            const priorityBadgeClass = this.getPriorityBadgeClass(priorityValue);
            const statusBadgeClass = this.getStatusBadgeClass(task.status);
            const statusText = this.getStatusText(task.status);
            
            let dueDateDisplay = '';
            if (task.dueDate) {
                const dueDate = new Date(task.dueDate);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                
                const options = { year: 'numeric', month: 'short', day: 'numeric' };
                dueDateDisplay = dueDate.toLocaleDateString(undefined, options);
                
                if (dueDate < today && task.status !== 'done') {
                    dueDateDisplay = `<span class="chip red white-text" style="font-size: 0.75rem;">${dueDateDisplay} (Vencida)</span>`;
                } else {
                    dueDateDisplay = `<span class="chip grey lighten-1 white-text" style="font-size: 0.75rem;">${dueDateDisplay}</span>`;
                }
            }
            
            const completedClass = task.status === 'done' ? 'task-completed' : '';
            
            return `
                <div class="card mb-2 ${completedClass}">
                    <div class="card-content">
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <span class="card-title" style="margin-bottom: 0;">${task.name}</span>
                            <div>
                                <a class="btn-flat waves-effect" onclick="app.openTaskModal('${task.id}')" style="padding: 4px;">
                                    <i class="fa-solid fa-pen blue-text"></i>
                                </a>
                                <a class="btn-flat waves-effect" onclick="app.deleteTask('${task.id}')" style="padding: 4px;">
                                    <i class="fa-solid fa-trash red-text"></i>
                                </a>
                            </div>
                        </div>
                        ${task.description ? `<p class="grey-text" style="font-size: 0.9rem;">${task.description}</p>` : ''}
                        <div class="d-flex flex-wrap" style="gap: 8px; align-items: center;">
                            <span class="chip ${statusBadgeClass} white-text" style="font-size: 0.75rem;">${statusText}</span>
                            <span class="chip blue-grey white-text" style="font-size: 0.75rem;">${categoryName}</span>
                            <span class="chip ${priorityBadgeClass} white-text" style="font-size: 0.75rem;">${priorityValue}</span>
                            ${dueDateDisplay}
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        this.updateFilterButtonState();
    }

    getPriorityBadgeClass(priorityValue) {
        switch (priorityValue) {
            case 'Urgente': return 'red';
            case 'Importante': return 'orange';
            case 'Deseable': return 'blue';
            case 'Puede Esperar': return 'green';
            default: return 'grey';
        }
    }

    getStatusBadgeClass(status) {
        switch (status) {
            case 'backlog': return 'grey';
            case 'todo': return 'blue';
            case 'in-progress': return 'orange';
            case 'review': return 'purple';
            case 'done': return 'green';
            default: return 'grey';
        }
    }

    renderKanbanBoard() {
        const kanbanBoard = document.getElementById('kanban-board');
        if (!kanbanBoard) return;

        const columns = [
            { id: 'backlog', title: 'Backlog / Pendientes' },
            { id: 'todo', title: 'Por hacer' },
            { id: 'in-progress', title: 'En progreso' },
            { id: 'review', title: 'En revisión' },
            { id: 'done', title: 'Terminado' }
        ];

        kanbanBoard.innerHTML = columns.map(column => {
            const columnTasks = this.tasks.filter(task => task.status === column.id);
            const tasksHtml = columnTasks.map(task => this.renderKanbanCard(task)).join('');

            return `
                <div class="kanban-column" data-status="${column.id}">
                    <div class="kanban-column-header">
                        <h6 class="mb-0">${column.title}</h6>
                        <span class="chip grey lighten-2" style="font-size: 0.75rem;">${columnTasks.length}</span>
                    </div>
                    <div class="kanban-column-content"
                         ondragover="app.onDragOver(event)"
                         ondragleave="app.onDragLeave(event)"
                         ondrop="app.onDrop(event, '${column.id}')">
                        ${tasksHtml || '<p class="grey-text center-align" style="margin-top: 20px;">Sin tareas</p>'}
                    </div>
                </div>
            `;
        }).join('');
    }

    renderKanbanCard(task) {
        const priority = this.priorities.find(p => p.id === task.priorityId);
        const priorityValue = priority ? priority.value : 'Sin asignar';
        const priorityBadgeClass = this.getPriorityBadgeClass(priorityValue);

        let overdueClass = '';
        let dueDateHtml = '';
        if (task.dueDate) {
            const dueDate = new Date(task.dueDate);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const options = { month: 'short', day: 'numeric' };
            const formattedDate = dueDate.toLocaleDateString(undefined, options);

            if (dueDate < today && task.status !== 'done') {
                overdueClass = 'kanban-card-overdue';
                dueDateHtml = `<small class="red-text"><i class="fa-solid fa-clock me-1"></i>${formattedDate}</small>`;
            } else {
                dueDateHtml = `<small class="grey-text"><i class="fa-solid fa-clock me-1"></i>${formattedDate}</small>`;
            }
        }

        return `
            <div class="kanban-card ${overdueClass}"
                 draggable="true"
                 ondragstart="app.onDragStart(event, '${task.id}')"
                 ondragend="app.onDragEnd(event)"
                 onclick="app.openTaskDetailsModal('${task.id}')">
                <div class="kanban-card-title">${task.name}</div>
                ${task.description ? `<div class="kanban-card-desc">${task.description}</div>` : ''}
                <div class="kanban-card-footer">
                    <span class="chip ${priorityBadgeClass} white-text" style="font-size: 0.7rem;">${priorityValue}</span>
                    ${dueDateHtml}
                </div>
            </div>
        `;
    }

    onDragStart(event, taskId) {
        event.dataTransfer.setData('text/plain', taskId);
        event.target.classList.add('kanban-card-dragging');
    }

    onDragOver(event) {
        event.preventDefault();
        event.currentTarget.classList.add('kanban-column-dragover');
    }

    onDragLeave(event) {
        event.currentTarget.classList.remove('kanban-column-dragover');
    }

    onDrop(event, newStatus) {
        event.preventDefault();
        event.currentTarget.classList.remove('kanban-column-dragover');

        const taskId = event.dataTransfer.getData('text/plain');
        const task = this.tasks.find(t => t.id === taskId);

        if (task && task.status !== newStatus) {
            task.status = newStatus;
            StorageManager.saveTasks(this.tasks);
            this.renderKanbanBoard();
            this.renderTasks();
        }
    }

    onDragEnd(event) {
        event.target.classList.remove('kanban-card-dragging');
        document.querySelectorAll('.kanban-column-dragover').forEach(el => {
            el.classList.remove('kanban-column-dragover');
        });
    }

    openTaskDetailsModal(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) return;

        const category = this.categories.find(cat => cat.id === task.categoryId);
        const priority = this.priorities.find(p => p.id === task.priorityId);

        document.getElementById('task-details-name').textContent = task.name;
        document.getElementById('task-details-description').textContent = task.description || 'Sin descripción';
        document.getElementById('task-details-status').textContent = this.getStatusText(task.status);
        document.getElementById('task-details-category').textContent = category ? category.name : 'Sin categoría';
        document.getElementById('task-details-priority').textContent = priority ? priority.value : 'Sin asignar';

        const dueDateEl = document.getElementById('task-details-due-date');
        dueDateEl.classList.remove('red-text');
        
        let dueDateText = 'Sin fecha límite';
        if (task.dueDate) {
            const dueDate = new Date(task.dueDate);
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            dueDateText = dueDate.toLocaleDateString(undefined, options);

            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (dueDate < today && task.status !== 'done') {
                dueDateText += ' (Vencida)';
                dueDateEl.classList.add('red-text');
            }
        }
        dueDateEl.textContent = dueDateText;

        const editBtn = document.getElementById('task-details-edit-btn');
        editBtn.onclick = () => {
            const modal = M.Modal.getInstance(document.getElementById('task-details-modal'));
            if (modal) modal.close();
            setTimeout(() => this.openTaskModal(taskId), 150);
        };

        const modalEl = document.getElementById('task-details-modal');
        const modal = M.Modal.getInstance(modalEl);
        if (modal) {
            modal.open();
        } else {
            const instance = M.Modal.init(modalEl);
            instance.open();
        }
    }

    populateCategoryDropdown(dropdownElement) {
        if (!dropdownElement) return;
        
        const selectedValue = dropdownElement.value;
        dropdownElement.innerHTML = '<option value="">Seleccione una categoría</option>';
        
        this.categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category.id;
            option.textContent = category.name;
            dropdownElement.appendChild(option);
        });
        
        if (selectedValue && this.categories.some(cat => cat.id === selectedValue)) {
            dropdownElement.value = selectedValue;
        }
    }

    populatePriorityDropdown(dropdownElement) {
        if (!dropdownElement) return;
        
        const selectedValue = dropdownElement.value;
        dropdownElement.innerHTML = '<option value="">Seleccione una prioridad</option>';
        
        this.priorities.forEach(priority => {
            const option = document.createElement('option');
            option.value = priority.id;
            option.textContent = priority.value;
            dropdownElement.appendChild(option);
        });
        
        if (selectedValue && this.priorities.some(p => p.id === selectedValue)) {
            dropdownElement.value = selectedValue;
        }
    }
    
    getStatusText(status) {
        switch (status) {
            case 'backlog': return 'Backlog / Pendientes';
            case 'todo': return 'Por hacer';
            case 'in-progress': return 'En progreso';
            case 'review': return 'En revisión';
            case 'done': return 'Terminado';
            default: return status;
        }
    }

    applyFilters() {
        this.filtersManager.applyFilters();
    }

    updateFilterButtonState() {
        this.filtersManager.updateFilterButtonState();
    }
}

export { showAlert, showConfirm };
export { loadTheme, toggleTheme };
