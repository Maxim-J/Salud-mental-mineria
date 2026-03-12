# Documentación del Proyecto: Bienestar Laboral y Salud Mental

Este documento resume las soluciones técnicas y de estilo aplicadas al sitio web para lograr el diseño y funcionalidad actuales.

## 🎨 Diseño y Estilos (CSS)

### 1. Estructura General y Fondo
*   **Imagen de Fondo:** Se configuró en el `body` para cubrir toda la pantalla (`cover`), sin repetirse y quedando fija al hacer scroll.
*   **Modelo de Cajas:** Se ajustaron los anchos de los elementos principales (`h1`, `h2`, `p`, `nav`) usando `width: fit-content` para que el fondo se adapte exactamente al largo del texto.
*   **Centrado:** Se utilizó `margin-left: auto` y `margin-right: auto` para centrar los bloques horizontalmente.

### 2. Barra de Navegación (`nav`)
*   **Limpieza:** Se simplificó el HTML eliminando clases de librerías externas (Bootstrap) para tener control total con CSS nativo.
*   **Alineación:** Se centró el contenedor del menú. Los enlaces internos usan `float: left` para alinearse horizontalmente.
*   **Interacción:** Se añadieron cambios de color de fondo y texto al pasar el mouse (`:hover`).

### 3. Encabezados (`h1` y `h2`)
*   **H1 (Título Principal):** Centrado, con bordes redondeados (`border-radius: 20%`) y color de fondo distintivo.
*   **H2 (Subtítulo con Imagen):**
    *   **Integración de Imagen:** La etiqueta `<img>` se colocó dentro del `<h2>` para compartir el contenedor.
    *   **Flexbox:** Se aplicó `display: flex` y `align-items: center` al `h2` para alinear la imagen y el texto verticalmente de forma ordenada.
    *   **Posicionamiento:** Se usó `clear: both` para asegurar que el título aparezca debajo de los elementos flotantes (como el menú) y no se superponga.

### 4. Imágenes
*   **Clase `.img-info`:** Se creó para controlar el tamaño máximo de la imagen dentro del título y añadir un margen derecho para separarla del texto.

### 5. Párrafo Destacado (`#parrafo`)
*   **Tamaño:** Se igualó el tamaño de fuente al del `h2` (`1.5em`) para mantener consistencia visual.
*   **Estilo:** Se aplicó negrita (`font-weight: bold`) para resaltarlo.

### 6. Sección de Talleres (`#parrafo2`)
*   **Estructura:** Se utilizó un `<div>` en lugar de `<p>` para contener válidamente la lista de talleres y la imagen.
*   **Imagen Flotante:** La imagen se alineó a la derecha del texto usando `float: right` y `margin-left: 20px`.
*   **Control de Flujo:** Se aplicó `overflow: hidden` al contenedor para que el fondo se ajuste correctamente a la altura de la imagen flotante.
*   **Botón de Acción:** Se integró un botón que redirige a la encuesta de nuevos talleres.

---

## ⚙️ Funcionalidad (JavaScript)

### 1. Botón "Ir Arriba"
*   **Alineación:** Se centró el botón dinámicamente desde JS inyectando los estilos `display: block` y `margin: 0 auto`.
*   **Scroll Suave:** Se agregó un `EventListener` para que, al hacer clic, la ventana suba suavemente (`behavior: "smooth"`) a la posición `top: 0`.

### 2. Mensajes de Estado
*   **Texto Dinámico:** Se inserta un mensaje de agradecimiento en el elemento con ID `estadoJs` al cargar el script correctamente.

---
*Última actualización: Implementación de imagen flotante a la derecha y botón de encuesta en sección de talleres.*