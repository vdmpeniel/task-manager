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
13. [Unit Testing con Vitest](#unit-testing-con-vitest)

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
├── vitest.config.js          # Configuración de Vitest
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
├── tests/                   # Tests unitarios
│   ├── setup.js            # Setup global de tests
│   ├── mocks/
│   │   ├── localStorage.js # Mock de localStorage
│   │   └── materialize.js # Mock de Materialize
│   ├── storage.test.js     # Tests de storage.js
│   ├── filters.test.js     # Tests de filters.js
│   ├── app.test.js         # Tests de app.js
│   ├── theme.test.js       # Tests de theme.js
│   └── ui.test.js          # Tests de ui.js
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

## Unit Testing con Vitest

### Introducción

El proyecto incluye un sistema completo de unit testing utilizando **Vitest**, un framework de testing moderno y rápido compatible con Vite.

### Stack Tecnológico de Testing

| Tecnología | Propósito |
|------------|-----------|
| **Vitest** | Framework de testing (similar a Jest pero optimizado para Vite) |
| **jsdom** | Simulación del DOM del navegador para tests |
| **@vitest/coverage-v8** | Generación de reportes de cobertura de código |

### Scripts Disponibles

```bash
# Ejecutar tests una vez
npm test

# Modo watch (re-ejecuta tests automáticamente al guardar)
npm run test:watch

# Generar reporte de cobertura de código
npm run test:coverage
```

#### Descripción Detallada de Scripts

| Script | Descripción | Uso |
|--------|-------------|-----|
| `npm test` | Ejecuta todos los tests una sola vez y muestra los resultados | Para CI/CD o verificación rápida |
| `npm run test:watch` | Ejecuta tests en modo interactivo, re-ejecuta al detectar cambios | Durante desarrollo activo |
| `npm run test:coverage` | Genera reporte de cobertura en HTML y texto | Para ver qué código está testeado |

### Estructura de Archivos de Tests

```
tests/
├── setup.js                  # Configuración global (se ejecuta antes de cada test)
├── mocks/
│   ├── localStorage.js     # Mock de localStorage para entorno Node.js
│   └── materialize.js     # Mock del objeto global M de Materialize
├── storage.test.js         # Tests para storage.js (17 tests)
├── filters.test.js         # Tests para filters.js (12 tests)
├── app.test.js            # Tests para app.js - helpers puros (17 tests)
├── theme.test.js          # Tests para theme.js (8 tests)
└── ui.test.js             # Tests para ui.js (9 tests)
```

### Configuración de Vitest (vitest.config.js)

```javascript
import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        environment: 'jsdom',           // Usa jsdom para simular el DOM
        globals: true,                 // Funciones globales como describe, test, expect
        setupFiles: ['./tests/setup.js'],  // Archivo de setup global
        include: ['tests/**/*.test.js'],    // Patrón para encontrar tests
        coverage: {
            provider: 'v8',            // Provider de coverage
            reporter: ['text', 'html'], // Formato del reporte
            include: ['src/**/*.js'],   // Archivos a incluir en coverage
            exclude: ['src/main.js']    // Archivos a excluir
        }
    }
});
```

### Mocks Implementados

#### Mock de localStorage

El mock de localStorage permite ejecutar tests en Node.js sin necesidad del navegador:

```javascript
// tests/mocks/localStorage.js
let store = {};

export const localStorageMock = {
    getItem: (key) => store[key] !== undefined ? store[key] : null,
    setItem: (key, value) => { store[key] = String(value); },
    removeItem: (key) => { delete store[key]; },
    clear: () => { store = {}; }
};
```

#### Mock de Materialize

Simula el objeto global `M` de Materialize CSS:

```javascript
// tests/mocks/materialize.js
export const materializeMock = {
    Tabs: {
        init: () => ({ destroy: () => {} })
    },
    Sidenav: {
        init: () => ({ destroy: () => {} })
    },
    Modal: {
        init: () => ({ open: () => {}, close: () => {}, destroy: () => {} })
    },
    FormSelect: {
        init: () => ({ destroy: () => {} })
    }
};
```

### Setup Global (tests/setup.js)

El archivo `setup.js` se ejecuta antes de cada test para configurar el entorno:

```javascript
import { localStorageMock, resetLocalStorage } from './mocks/localStorage.js';
import { materializeMock, createModalMock } from './mocks/materialize.js';

beforeEach(() => {
    resetLocalStorage();           // Limpia localStorage
    global.localStorage = localStorageMock;  // Asigna mock
    global.M = materializeMock;    // Asigna mock de Materialize
    
    document.body.innerHTML = '';  // Limpia el DOM
    document.body.className = '';  // Limpia clases
    
    // Mock del modal
    global.M.Modal.getInstance = () => createModalMock();
});
```

### Tipos de Tests Implementados

#### 1. Tests de Storage (storage.test.js)

Prueban los modelos de datos y la persistencia en localStorage:

```javascript
describe('storage.js', () => {
    describe('Category', () => {
        test('crea instancia con id y name', () => {
            const category = new Category('cat-1', 'Trabajo');
            expect(category.id).toBe('cat-1');
            expect(category.name).toBe('Trabajo');
        });
    });

    describe('StorageManager', () => {
        test('getCategories devuelve array vacío inicialmente', () => {
            const categories = StorageManager.getCategories();
            expect(Array.isArray(categories)).toBe(true);
        });
    });
});
```

#### 2. Tests de Filters (filters.test.js)

Prueban la lógica de filtrado avanzado:

```javascript
describe('filters.js', () => {
    describe('getFilterOptionsForProperty', () => {
        test('devuelve opciones de categorías correctamente', () => {
            const options = filtersManager.getFilterOptionsForProperty('category');
            expect(options[0].id).toBe('1');
        });
    });
});
```

#### 3. Tests de App (app.test.js)

Prueban funciones puras del componente principal:

```javascript
describe('app.js - getStatusBadgeClass', () => {
    test('devuelve "grey" para backlog', () => {
        expect(getStatusBadgeClass('backlog')).toBe('grey');
    });

    test('devuelve "green" para done', () => {
        expect(getStatusBadgeClass('done')).toBe('green');
    });
});
```

#### 4. Tests de Theme (theme.test.js)

Prueban el sistema de cambio de tema:

```javascript
describe('theme.js', () => {
    test('carga tema oscuro desde localStorage', () => {
        localStorage.setItem('theme', 'dark');
        loadTheme();
        expect(document.body.classList.contains('dark-theme')).toBe(true);
    });

    test('toggle de light a dark', () => {
        toggleTheme();
        expect(localStorage.getItem('theme')).toBe('dark');
    });
});
```

#### 5. Tests de UI (ui.test.js)

Prueban las funciones de modales:

```javascript
describe('ui.js', () => {
    test('showAlert existe y no lanza errores', () => {
        expect(() => showAlert('Test')).not.toThrow();
    });
});
```

### Cobertura de Tests Actual

| Archivo | Tests | Estado |
|---------|-------|--------|
| `storage.js` | 17 tests | ✅ Pasando |
| `filters.js` | 12 tests | ✅ Pasando |
| `app.js` | 17 tests | ✅ Pasando |
| `theme.js` | 8 tests | ✅ Pasando |
| `ui.js` | 9 tests | ✅ Pasando |
| **Total** | **63 tests** | **✅ Todos pasando** |

### Cómo Escribir Nuevos Tests

1. **Crear archivo de test**: `tests/nuevo.test.js`

2. **Importar dependencias**:
```javascript
import { describe, test, expect, beforeEach } from 'vitest';
```

3. **Escribir tests**:
```javascript
describe('Mi Modulo', () => {
    beforeEach(() => {
        // Setup antes de cada test
    });

    test('descripción del test', () => {
        const resultado = miFuncion(parametros);
        expect(resultado).toBe(valorEsperado);
    });
});
```

4. **Ejecutar tests**:
```bash
npm test
```

### Comandos Útiles

```bash
# Ejecutar un archivo específico
npx vitest run tests/storage.test.js

# Ejecutar con coverage detallado
npx vitest run --coverage

# Ver ayuda de CLI
npx vitest --help
```

### Mejores Prácticas

1. **Tests independientes**: Cada test debe poder ejecutarse solo
2. **Nombres descriptivos**: Usar nombres que expliquen qué se prueba
3. **AAA Pattern**: Arrange (preparar), Act (ejecutar), Assert (verificar)
4. **Un solo assertion por test**: Facilita el diagnóstico de fallos
5. **Mocks necesarios**: No probar dependencias externas

### Integración con CI/CD (Futuro)

Para agregar tests automáticos en GitHub Actions:

```yaml
# .github/workflows/test.yml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm test
```

---

*Documentación creada: Marzo 2026*  
*Versión del proyecto: 1.1.0*  
*Última actualización: Unit Testing con Vitest (63 tests)*
