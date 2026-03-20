# Informe de Práctica: Sabores de Castilla-La Mancha

## 1. Descripción General
El proyecto consiste en el desarrollo de una aplicación web moderna y dinámica para "Sabores de Castilla-La Mancha", una plataforma dedicada a la promoción y venta de productos gastronómicos regionales. La aplicación combina un diseño visual atractivo con funcionalidades de gestión de contenido.

## 2. Tecnologías Utilizadas
El desarrollo se ha realizado utilizando el siguiente stack tecnológico:

*   **Backend**: Node.js con Express.js para el servidor y manejo de rutas.
*   **Frontend**: HTML5 con motor de plantillas EJS (Embedded JavaScript) para renderizado dinámico.
*   **Estilos**: Tailwind CSS (integrado vía CDN) para un diseño responsivo y moderno.
*   **Base de Datos**: SQLite (`data/database.sqlite`) para almacenamiento ligero y persistente de datos.
*   **Control de Versiones**: Git (implícito en la gestión de cambios).

## 3. Estructura del Proyecto
La arquitectura del proyecto sigue el patrón MVC (Modelo-Vista-Controlador) adaptado:

*   **`server.js`**: Punto de entrada de la aplicación. Configura el servidor Express, la conexión a la base de datos y define las rutas principales.
*   **`views/`**: Contiene las plantillas EJS para las diferentes páginas (`index`, `productos`, `blog`, `recetas`, `eventos`, `contacto`).
    *   **`partials/`**: Componentes reutilizables como `header.ejs` (barra de navegación) y `footer.ejs` (pie de página).
*   **`public/`**: Archivos estáticos accesibles públicamente (imágenes, scripts del lado del cliente).
*   **`data/`**: Almacena la base de datos SQLite.

## 4. Funcionalidades Implementadas

### 4.1. Navegación y Rutas
Se han implementado rutas para las secciones principales:
*   **Inicio**: Presentación visual con banner inmersivo.
*   **Productos**: Catálogo de productos destacados (Azafrán, Queso Manchego, Vinos, etc.).
*   **Blog**: Artículos sobre gastronomía y cultura.
*   **Recetas**: Guías culinarias paso a paso.
*   **Eventos**: Calendario de actividades y ferias.
*   **Contacto**: Formulario de comunicación.

### 4.2. Diseño y Experiencia de Usuario (UX/UI)
*   **Paleta de Colores Personalizada**: Se ha definido una configuración de Tailwind en `header.ejs` con colores representativos de la región:
    *   `tierra` (#E04F16)
    *   `vino` (#D11141)
    *   `dorado` (#FFB300)
    *   `crema` (#FFF5E1)
*   **Glassmorphism**: Implementación de efectos de vidrio esmerilado (`backdrop-blur`) en la barra de navegación para un acabado profesional.
*   **Interactividad**: Animaciones suaves (`transition`, `hover:scale`) en botones y tarjetas de productos para mejorar el feedback visual.
*   **Tipografía**: Uso de fuentes con serifa (`font-serif`) para títulos, evocando tradición y elegancia.

### 4.3. Gestión de Datos
Integración con SQLite para manejar dinámicamente el contenido, permitiendo futuras expansiones para un panel de administración (CRUD).

## 5. Mejoras Recientes y Solución de Problemas
*   **Optimización Visual**: Se eliminó el desenfoque excesivo en el banner principal para mejorar la visibilidad de la imagen de fondo, compensando la legibilidad del texto con sombras (`drop-shadow`).
*   **Manejo de Imágenes**: Solución de problemas de carga (CORS/404) mediante la implementación de almacenamiento local en `public/images/` para activos críticos como la imagen del Azafrán.
*   **Consistencia de Marca**: Extensión de la paleta de colores vibrante a todos los componentes de la web, incluyendo el pie de página y las secciones de contenido.

## 6. Instrucciones de Ejecución
Para iniciar el proyecto en un entorno local:

1.  Asegurarse de tener Node.js instalado.
2.  Instalar dependencias:
    ```bash
    npm install
    ```
3.  Iniciar el servidor:
    ```bash
    node server.js
    ```
4.  Acceder a `http://localhost:3000` en el navegador.
