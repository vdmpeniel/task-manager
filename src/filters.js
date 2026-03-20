// Filters Module

export class FiltersManager {
    constructor(app) {
        this.app = app;
        this.filtersPanelOpenedOnce = false;
    }

    getFilterOptionsForProperty(property) {
        switch (property) {
            case 'category':
                return this.app.categories.map(cat => ({ id: cat.id, label: cat.name }));
            case 'status':
                return [
                    { id: 'backlog', label: 'Backlog / Pendientes' },
                    { id: 'todo', label: 'Por hacer' },
                    { id: 'in-progress', label: 'En progreso' },
                    { id: 'review', label: 'En revisión' },
                    { id: 'done', label: 'Terminado' }
                ];
            case 'priority':
                return this.app.priorities.map(pri => ({ id: pri.id, label: pri.value }));
            default:
                return [];
        }
    }

    updateFilterValueSelect(property, valueSelect) {
        if (!valueSelect) return;

        const options = this.getFilterOptionsForProperty(property);
        const selectedValue = valueSelect.value;

        valueSelect.innerHTML = '<option value="">Seleccione un valor</option>';

        options.forEach(option => {
            const optionElement = document.createElement('option');
            optionElement.value = option.id;
            optionElement.textContent = option.label;
            valueSelect.appendChild(optionElement);
        });

        // Reinitialize Materialize select
        M.FormSelect.init(valueSelect);
    }

    addFilterRow() {
        const container = document.getElementById('filter-rows-container');
        if (!container) return;

        const isFirstFilter = container.querySelectorAll('.filter-row').length === 0;
        
        const row = document.createElement('div');
        row.className = 'filter-row row';
        
        const operatorHTML = isFirstFilter ? 
            '<div class="operator-select-wrapper"></div>' : 
            '<div class="operator-select-wrapper input-field" style="margin: 0; min-width: 80px;">' +
                '<select class="operator-select">' +
                    '<option value="AND">AND</option>' +
                    '<option value="OR">OR</option>' +
                    '<option value="NOT">NOT</option>' +
                '</select>' +
            '</div>';
        
        row.innerHTML = 
            '<div class="col s3">' +
                operatorHTML +
            '</div>' +
            '<div class="col s3">' +
                '<div class="input-field" style="margin: 0;">' +
                    '<select class="property-select">' +
                        '<option value="category">Categoría</option>' +
                        '<option value="status">Estado</option>' +
                        '<option value="priority">Prioridad</option>' +
                    '</select>' +
                '</div>' +
            '</div>' +
            '<div class="col s4">' +
                '<div class="input-field" style="margin: 0;">' +
                    '<select class="value-select">' +
                        '<option value="">Seleccione un valor</option>' +
                    '</select>' +
                '</div>' +
            '</div>' +
            '<div class="col s2" style="display: flex; justify-content: center;">' +
                '<a class="btn-floating btn-tiny waves-effect waves-light red remove-filter-btn">' +
                    '<i class="fa-solid fa-times"></i>' +
                '</a>' +
            '</div>';

        container.appendChild(row);

        const propertySelect = row.querySelector('.property-select');
        const valueSelect = row.querySelector('.value-select');
        const operatorSelect = row.querySelector('.operator-select');
        const removeBtn = row.querySelector('.remove-filter-btn');

        // Initialize Materialize select
        if (propertySelect) {
            M.FormSelect.init(propertySelect);
            propertySelect.addEventListener('change', () => {
                this.updateFilterValueSelect(propertySelect.value, valueSelect);
                this.app.updateFilterButtonState();
            });
            this.updateFilterValueSelect(propertySelect.value, valueSelect);
        }

        if (valueSelect) {
            M.FormSelect.init(valueSelect);
            valueSelect.addEventListener('change', () => {
                this.app.updateFilterButtonState();
            });
        }

        if (operatorSelect) {
            M.FormSelect.init(operatorSelect);
            operatorSelect.addEventListener('change', () => {
                this.app.updateFilterButtonState();
            });
        } else {
            // First filter - initialize with no operator
            row.dataset.firstFilter = 'true';
        }

        if (removeBtn) {
            removeBtn.addEventListener('click', () => {
                row.remove();
                
                if (container.querySelectorAll('.filter-row').length === 0) {
                    this.addFilterRow();
                }
                
                this.app.applyFilters();
                this.app.renderTasks();
            });
        }
        
        this.app.updateFilterButtonState();
    }

    getFilteredTasks() {
        const container = document.getElementById('filter-rows-container');
        if (!container) return [...this.app.tasks];

        const rows = container.querySelectorAll('.filter-row');
        if (rows.length === 0) return [...this.app.tasks];

        let result = [...this.app.tasks];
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

            let filterMatches;
            switch (property) {
                case 'category':
                    filterMatches = this.app.tasks.filter(t => t.categoryId === value);
                    break;
                case 'status':
                    filterMatches = this.app.tasks.filter(t => t.status === value);
                    break;
                case 'priority':
                    filterMatches = this.app.tasks.filter(t => t.priorityId === value);
                    break;
                default:
                    filterMatches = [];
            }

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

    applyFilters() {
        // This method is kept for compatibility but filtering is now done in getFilteredTasks
        // The actual filtering is done when rendering tasks
    }

    updateFilterButtonState() {
        const container = document.getElementById('filter-rows-container');
        const applyBtn = document.getElementById('apply-filters-btn');
        if (!container || !applyBtn) return;

        const rows = container.querySelectorAll('.filter-row');
        
        let validFiltersCount = 0;
        rows.forEach(row => {
            const propertySelect = row.querySelector('.property-select');
            const valueSelect = row.querySelector('.value-select');

            if (propertySelect && valueSelect && propertySelect.value && valueSelect.value) {
                validFiltersCount++;
            }
        });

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

    toggleFiltersPanel() {
        const filtersPanel = document.getElementById('filters-panel');
        const isHidden = filtersPanel.style.display === 'none' || filtersPanel.style.display === '';
        
        if (isHidden) {
            filtersPanel.style.display = 'block';
        } else {
            filtersPanel.style.display = 'none';
        }
        
        if (isHidden && !this.filtersPanelOpenedOnce) {
            this.filtersPanelOpenedOnce = true;
            this.addFilterRow();
        }
    }
}
