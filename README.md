# Gestor de Tareas Categóricas

Una aplicación web para gestionar tareas organizadas por categorías, construida con Python Flask y almacenamiento local del navegador (localStorage).

## Características

- Gestión de categorías (crear, editar, eliminar)
- Gestión de tareas con:
  - Nombre y descripción
  - Estado (sin hacer, en progreso, terminada)
  - Fecha límite
  - Asociación con categoría
- Filtrado de tareas por categoría y estado
- Almacenamiento persistente usando localStorage del navegador
- Interfaz responsive

## Requisitos

- Python 3.6 o superior
- pip (gestor de paquetes de Python)

## Instalación

1. Clona este repositorio o descarga los archivos
2. Navega al directorio del proyecto:
   ```
   cd task_manager
   ```
3. Instala las dependencias:
   ```
   pip install -r requirements.txt
   ```

## Ejecución

Para iniciar la aplicación:
```
python app.py
```

Luego abre tu navegador y visita: http://localhost:5000

## Uso

### Categorías

1. Haz clic en "Agregar Categoría" para crear una nueva categoría
2. Para editar una categoría existente, haz clic en el botón "Editar" de la categoría
3. Para eliminar una categoría, haz clic en el botón "Eliminar" de la categoría
   - **Nota**: Eliminar una categoría también eliminará todas las tareas asociadas a ella

### Tareas

1. Haz clic en "Agregar Tarea" para crear una nueva tarea
2. Completa los campos:
   - Nombre (obligatorio)
   - Descripción (opcional)
   - Estado (sin hacer, en progreso, terminada)
   - Fecha límite (opcional)
   - Categoría (opcional)
3. Para editar una tarea existente, haz clic en el botón "Editar" de la tarea
4. Para eliminar una tarea, haz clic en el botón "Eliminar" de la tarea

### Filtrado

Utiliza los filtros en la sección de tareas para:
- Filtrar por categoría (todas las categorías o una específica)
- Filtrar por estado (todos, sin hacer, en progreso, terminada)

## Estructura del proyecto

```
task_manager/
├── app.py                 # Aplicación Flask principal
├── requirements.txt       # Dependencias de Python
├── README.md              # Este archivo
├── static/
│   ├── css/
│   │   └── style.css      # Estilos CSS
│   └── js/
│       └── app.js         # Lógica de la aplicación en JavaScript
└── templates/
    └── index.html         # Plantilla HTML principal
```

## Tecnologías utilizadas

- **Backend**: Python con Flask
- **Frontend**: HTML5, CSS3, JavaScript vanilla
- **Almacenamiento**: localStorage del navegador
- **Diseño**: Responsivo, compatible con móviles y escritorio

## Personalización

Puedes modificar la aplicación editando los siguientes archivos:

- `app.py`: Para cambiar la lógica del servidor (aunque actualmente es mínima ya que usamos localStorage)
- `static/css/style.css`: Para cambiar los estilos visuales
- `static/js/app.js`: Para modificar la lógica de la aplicación en el cliente
- `templates/index.html`: Para cambiar la estructura HTML

## Notas importantes

- Todos los datos se almacenan en el localStorage del navegador, lo que significa que:
  - Los datos son específicos de cada navegador y dispositivo
  - Al borrar los datos del navegador o usar el modo incógnito, se perderán los datos
  - No hay sincronización entre diferentes navegadores o dispositivos

- La aplicación Flask sirve principalmente como servidor estático para entregar los archivos HTML, CSS y JS.
  El manejo real de datos ocurre completamente en el cliente mediante JavaScript y localStorage.

## Licencia

Este proyecto está bajo la licencia MIT - siéntete libre de usarlo, modificarlo y distribuirlo.
