# Documentación del Proyecto: Gestor de Tareas Categóricas

## Tabla de Contenidos

1. [Descripción General](#descripción-general)
2. [Stack Tecnológico](#stack-tecnológico)
3. [Arquitectura del Proyecto](#arquitectura-del-proyecto)
4. [Diseño de UI/UX](#diseño-de-uiux)
5. [Sistema de Temas (Dark/Light Mode)](#sistema-de-temas-darklight-mode)
6. [Componentes Personalizados](#componentes-personalizados)
7. [Funcionalidades Implementadas](#funcionalidades-implementadas)
8. [Problemas y Soluciones](#problemas-y-soluciones)
9. [Técnicas de CSS](#técnicas-de-css)
10. [Decisiones de Diseño](#decisiones-de-diseño)
11. [Estructura de Datos](#estructura-de-datos)
12. [Notas de Desarrollo](#notas-de-desarrollo)

---

## Descripción General

**Nombre del Proyecto:** Gestor de Tareas Categóricas  
**Tipo:** Aplicación Web de Gestión de Tareas  
**Idioma de la Interfaz:** Español  
**Almacenamiento:** localStorage (persistencia en el navegador)

### Características Principales

- Gestión de tareas con 5 estados: Backlog, Por hacer, En progreso, En revisión, Terminado
- Sistema de categorías personalizables
- 4 niveles de prioridad: Urgente, Importante, Deseable, Puede Esperar
- Vista de lista y vista Kanban con drag & drop
- Sistema de filtrado avanzado con operadores AND/OR/NOT
- Tema claro y oscuro conmutables
- Interfaz de usuario reducida al 75% (25% más pequeña)

---

## Stack Tecnológico

### Frontend

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **Materialize CSS** | 1.0.0 | Framework CSS responsive (migrado desde Bootstrap) |
| **Font Awesome** | 6.5.1 | Biblioteca de iconos |
| **Google Material Icons** | - | Iconos adicionales |
| **Vite** | 8.0.1 | Bundler y servidor de desarrollo |
| **JavaScript ES6** | - | Lenguaje de programación (modular) |

### Backend

| Tecnología | Propósito |
|------------|-----------|
| **Python Flask** | Servidor web ligero |
| **Flask-CORS** | Manejo de CORS |

### Herramientas de Desarrollo

- Git (control de versiones)
- GitHub (repositorio remoto)
- npm (gestor de paquetes)

---

## Arquitectura del Proyecto

```
task_manager/
├── index.html                  # HTML principal
├── package.json               # Configuración npm
├── vite.config.js            # Configuración de Vite
├── app.py                    # Servidor Flask
├── requirements.txt          # Dependencias Python
├── src/
│   ├── main.js              # Punto de entrada
│   ├── app.js               # Clase principal TaskManagerApp
│   ├── storage.js           # StorageManager y Modelos
│   ├── ui.js               # Funciones de modales (Alert/Confirm)
│   ├── filters.js           # FiltersManager con lógica AND/OR/NOT
│   ├── theme.js            # Funciones de cambio de tema
│   └── styles.css         # Estilos personalizados
├── venv/                    # Entorno virtual Python
└── node_modules/           # Paquetes npm
```

### Ramas Git

- `master` - Versión original single-file
- `using-vite-bundler` - Código modular con Vite
- `using-bootstrap-ui` - Versión con Bootstrap
- `using-materialize-ui` - **Rama actual** con Materialize CSS

---

## Diseño de UI/UX

### Sistema de Reducción de UI (25% más pequeña)

Implementamos un sistema de variables CSS para reducir uniformemente todos los elementos de la interfaz:

```css
:root {
    --font-base: 12px;      /* Base de fuentes */
    --font-sm: 10px;        /* Fuentes pequeñas */
    --font-xs: 9px;         /* Fuentes extra pequeñas */
    --sp-sm: 4px;           /* Espaciado pequeño */
    --sp-md: 9px;           /* Espaciado medio */
    --sp-lg: 12px;          /* Espaciado grande */
    --navbar-h: 42px;       /* Altura navbar */
    --kanban-w: 188px;      /* Ancho columnas Kanban */
    --kanban-gap: 8px;     /* Gap Kanban */
    --icon-size: 14px;      /* Tamaño iconos */
    --btn-pad: 6px 12px;    /* Padding botones */
}
```

### Beneficios del Sistema

1. **Cambio global fácil**: Modificando una variable se afecta toda la UI
2. **Consistencia**: Todos los elementos siguen las mismas proporciones
3. **Mantenibilidad**: Un solo lugar para ajustar tamaños

---

## Sistema de Temas (Dark/Light Mode)

### Implementación

El tema se maneja completamente con CSS Custom Properties (Variables CSS):

```css
:root {
    /* Tema claro (por defecto) */
    --bg-primary: #ffffff;
    --bg-secondary: #f5f5f5;
    --text-primary: #212121;
    --navbar-bg: #26a69a;
    /* ... más variables */
}

body.dark-theme {
    /* Tema oscuro */
    --bg-primary: #1a1a1a;
    --bg-secondary: #2d2d2d;
    --text-primary: #e0e0e0;
    --navbar-bg: #00695c;
    /* ... más variables */
}
```

### Transiciones Suaves

```css
body {
    transition: background-color 0.3s, color 0.3s;
}

.nav-wrapper {
    transition: background-color 0.3s;
}

.card {
    transition: background-color 0.3s, border-color 0.3s;
}
```

### Iconos de Tema

- **Tema claro**: Luna (fa-moon)
- **Tema oscuro**: Sol (fa-sun)

### Toggle de Tema

```html
<div class="theme-switch-wrapper">
    <div class="switch">
        <label>
            <input type="checkbox" id="theme-toggle">
            <span class="lever"></span>
        </label>
    </div>
    <i class="fa-solid fa-moon theme-icon"></i>
</div>
```

---

## Componentes Personalizados

### Botón Tiny (btn-tiny)

Para elementos muy pequeños como el botón de eliminar filtro:

```css
.btn-tiny {
    height: 18px !important;
    width: 18px !important;
    line-height: 18px !important;
}

.btn-tiny i {
    font-size: 10px !important;
    line-height: 18px !important;
}
```

### Contenedor de Filtros

Implementamos un sistema de columnas de Materialize para alinear los selectores:

```html
<div class="filter-row row">
    <div class="col s3">
        <!-- Selector de operador (AND/OR/NOT) -->
    </div>
    <div class="col s3">
        <!-- Selector de propiedad -->
    </div>
    <div class="col s4">
        <!-- Selector de valor -->
    </div>
    <div class="col s2">
        <!-- Botón eliminar -->
    </div>
</div>
```

### Prioridades como Píldoras

```css
.kanban-card .badge {
    border-radius: 9999px !important;  /* Extremos completamente redondeados */
    display: inline-flex !important;
    align-items: center !important;
}
```

---

## Funcionalidades Implementadas

### 1. Vista Kanban

- 5 columnas: Backlog, Por hacer, En progreso, En revisión, Terminado
- Drag & drop nativo con HTML5 API
- Centrado horizontal de columnas
- Indicadores de cantidad por columna

### 2. Sistema de Filtrado Avanzado

**Operadores lógicos:**
- AND: Filtros que deben cumplirse todos
- OR: Al menos uno debe cumplirse
- NOT: Excluir los que cumplen el filtro

**Propiedades filtrables:**
- Categoría
- Estado
- Prioridad

**Implementación:**

```javascript
class FiltersManager {
    applyFilters() {
        // Lógica para combinar filtros con operadores
    }
    
    addFilterRow() {
        // Agrega una nueva fila de filtro
    }
    
    removeFilterRow(row) {
        // Elimina una fila de filtro
    }
}
```

### 3. Modal de Detalles de Tarea

- Muestra todos los campos de la tarea
- Botón de edición integrado
- Estilo consistente con el tema

### 4. Configuración y Factory Reset

- Modal de configuración
- Opción de resetear todos los datos
- Confirmación antes de borrar

---

## Problemas y Soluciones

### 1. Materialize Select en Dark Mode

**Problema:** El caret (triángulo) del select usa SVG que responde a `fill`, no a `color`.

**Solución:**

```css
.input-field .select-wrapper .caret {
    fill: var(--caret-color) !important;
}

body.dark-theme .input-field .select-wrapper .caret {
    fill: #ffffff !important;
}
```

### 2. Date Picker en Dark Mode

**Problema:** El calendario nativo no heredaba los colores del tema.

**Solución:**

```css
.input-field input[type="date"] {
    color: var(--date-input-text) !important;
}

.input-field input[type="date"]::-webkit-calendar-picker-indicator {
    filter: invert(0.5);  /* Light mode */
}

body.dark-theme .input-field input[type="date"]::-webkit-calendar-picker-indicator {
    filter: invert(1);    /* Dark mode */
}
```

### 3. Modales con Footer Absoluto

**Problema:** Modal con `position: absolute` en el footer causaba overflow.

**Solución:**

```css
.modal {
    overflow: visible !important;
}

.modal .modal-content {
    overflow: visible !important;
}
```

### 4. Selectores Pegados en Filtros

**Problema:** Los selectores aparecían sin espacio entre ellos.

**Solución:** Usar sistema de columnas de Materialize (`col s3`, `col s4`, etc.) en lugar de flexbox simple.

### 5. Primer Filtro sin Operador

**Problema:** El selector de operador (AND/OR/NOT) debe ocultarse en el primer filtro.

**Solución:**

```css
#filter-rows-container .filter-row:first-child .col:first-child {
    display: none !important;
}
```

### 6. Navbar con Iconos Desalineados

**Problema:** El icono de settings y el toggle de tema no estaban centrados verticalmente.

**Solución:**

```css
.nav-wrapper ul.right li {
    display: flex;
    align-items: center;
    height: var(--navbar-h);
}

.theme-toggle-container {
    display: flex;
    align-items: center;
    height: 100%;
}
```

---

## Técnicas de CSS

### Variables CSS Custom Properties

```css
:root {
    --variable-name: value;
}

element {
    property: var(--variable-name);
}
```

### Clases de Utilidad

```css
.d-flex { display: flex !important; }
.align-items-center { align-items: center !important; }
.justify-content-between { justify-content: space-between !important; }
.text-center { text-align: center !important; }
.w-100 { width: 100%; }
.mt-3 { margin-top: var(--sp-lg) !important; }
.mb-3 { margin-bottom: var(--sp-lg) !important; }
```

### Flexbox para Centrado

```css
.container {
    display: flex;
    justify-content: center;  /* Horizontal */
    align-items: center;       /* Vertical */
}
```

### Selectores Específicos

```css
/* Elementos dentro de kanban-card */
.kanban-card .badge { }

/* Primera fila de filtros */
.filter-row:first-child { }

/* Columnas dentro de filter-row */
.filter-row .col { }
```

### Overrides de Materialize

```css
/* Tabs reducidas */
.tabs {
    height: 36px !important;
}

.tabs .tab {
    height: 36px !important;
    line-height: 36px !important;
}

/* Navbar reducida */
.nav-wrapper {
    height: var(--navbar-h) !important;
    line-height: var(--navbar-h) !important;
}
```

---

## Decisiones de Diseño

### 1. Migración de Bootstrap a Materialize

**Razón:** Mejor integración con modales y componentes de formulario para aplicaciones web modernas.

### 2. Almacenamiento en localStorage

**Razón:** Simplicidad para una aplicación de demostración sin necesidad de backend complejo.

### 3. Código Modular con ES6 Modules

**Razón:** Mejor organización, mantenimiento y posibilidad de usar bundler (Vite).

### 4. Tema Oscuro como Segunda Opción

**Razón:** El tema claro es el predeterminado, el oscuro es una alternativa accesible.

### 5. UI Reducida al 75%

**Razón:** Preferencia del usuario por interfaces más compactas y eficientes en espacio.

---

## Estructura de Datos

### Tarea (Task)

```javascript
{
    id: string,           // UUID único
    name: string,         // Nombre de la tarea
    description: string,  // Descripción (opcional)
    status: string,       // backlog | todo | in-progress | review | done
    category: string,     // ID de categoría
    priority: string,     // urgente | importante | deseable | puede-esperar
    dueDate: string,      // ISO date string (opcional)
    createdAt: string     // Timestamp de creación
}
```

### Categoría (Category)

```javascript
{
    id: string,           // UUID único
    name: string,         // Nombre de la categoría
    createdAt: string     // Timestamp de creación
}
```

### Filtro (Filter)

```javascript
{
    property: string,     // category | status | priority
    operator: string,     // AND | OR | NOT
    value: string         // Valor a filtrar
}
```

---

## Notas de Desarrollo

### Inicialización de Materialize

```javascript
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar tabs
    const tabs = M.Tabs.init(document.querySelectorAll('.tabs'));
    
    // Inicializar modales
    const modals = M.Modal.init(document.querySelectorAll('.modal'));
    
    // Inicializar selects
    const selects = M.FormSelect.init(document.querySelectorAll('select'));
});
```

### Eventos de Drag & Drop

```javascript
ondragstart: app.onDragStart(event, taskId)
ondragend: app.onDragEnd(event)
ondragover: app.onDragOver(event)  // En columnas
ondrop: app.onDrop(event, newStatus)  // En columnas
```

### Persistencia de Tema

```javascript
// Guardar preferencia
localStorage.setItem('darkTheme', isDark);

// Cargar al iniciar
const savedTheme = localStorage.getItem('darkTheme');
if (savedTheme === 'true') {
    document.body.classList.add('dark-theme');
}
```

---

## Comandos de Desarrollo

### Instalación

```bash
# Python
python3 -m venv venv
source venv/bin/activate  # Mac/Linux
pip install -r requirements.txt

# npm
npm install
```

### Ejecución

```bash
# Servidor Flask (Backend)
python app.py

# Vite (Frontend)
npm run dev
```

### Commits Git

```bash
git add .
git commit -m "mensaje descriptivo"
git push origin using-materialize-ui
```

---

## Futuras Mejoras Posibles

1. **Exportar/Importar datos** en formato JSON
2. **Notificaciones** para tareas próximas a vencer
3. **Filtros guardados** como presets
4. **Edición inline** en vista Kanban
5. **Drag & drop** con confirmación de cambio de estado
6. **Animaciones** más suaves en transiciones
7. **Responsive** optimizado para tablets
8. **Accesibilidad** mejorada (ARIA labels)

---

*Documentación creada: Marzo 2026*  
*Versión del proyecto: 1.0.0*  
*Última actualización: Sistema de filtros y UI reducida*
