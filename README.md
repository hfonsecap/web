# Plataforma de Gestión y Monitoreo Ambiental OpenAQ

## Descripción general
Este proyecto corresponde a una interfaz web estática diseñada para representar una plataforma de monitoreo ambiental basada en datos de OpenAQ y dispositivos IoT simulados con Wokwi. La vista está organizada como un panel de control tipo dashboard, con una estructura clara para mostrar métricas, ubicaciones, dispositivos, alertas y gráficos resumidos.

La implementación actual se centra en la experiencia visual y la organización de contenido, sin integración con backend ni bases de datos en tiempo real.

## Objetivo del proyecto
El objetivo principal de este proyecto es mostrar una propuesta visual de una plataforma para:
- monitorear estaciones y dispositivos ambientales,
- visualizar indicadores clave de calidad del aire,
- representar dispositivos IoT simulados,
- exponer información de ubicación, sensores y estados de operación,
- presentar una experiencia de dashboard moderna y organizada.

## Funcionalidades implementadas
### 1. Diseño de dashboard completo
Se construyó una interfaz tipo panel administrativo con:
- barra lateral de navegación,
- cabecera superior,
- área principal de contenido,
- panel lateral de detalles,
- sección de footer informativo.

### 2. Sidebar de navegación
Se incluyó una barra lateral izquierda con enlaces de navegación agrupados por tipo de funcionalidad, como:
- Dashboard,
- Gráfico en línea,
- Tarjetas de red,
- Valores actuales,
- Tablas de datos,
- Alertas activas.

Esta sección cuenta con estilos visuales diferenciados para resaltar la opción activa.

### 3. Encabezado superior (topbar)
La cabecera superior incluye:
- un botón de menú visual,
- un título principal del sistema,
- un icono de notificaciones con contador,
- un avatar o ícono de usuario.

### 4. Tarjetas de métricas
Se diseñaron tres tarjetas principales para resumir información clave:
- Total de dispositivos simulados,
- Promedio global del aire,
- Alertas activas.

Cada tarjeta utiliza un color de acento distinto para facilitar la lectura visual y distinguir su finalidad.

### 5. Mapa visual de referencia
Se incorporó una sección simulada de mapa como elemento principal del dashboard. Este bloque está representado con un fondo visual y un estilo de “mockup” para dar la sensación de una vista geográfica o de monitoreo distribuido.

### 6. Tabla de dispositivos IoT
Se creó una tabla que muestra información de dispositivos simulados, incluyendo:
- Device ID,
- ubicación,
- sensor,
- última transmisión,
- estado.

Además, la tabla incorpora un campo de filtro visual para representar una futura capacidad de búsqueda o filtrado.

### 7. Panel lateral de detalles
En el lado derecho del diseño aparece un panel con información detallada de la ubicación seleccionada, incluyendo:
- ubicación geográfica,
- proveedor de datos,
- tipo de estación,
- sensores disponibles,
- gráficos resumidos históricos.

### 8. Gráficos simulados
Se añadieron gráficos de ejemplo para representar comportamiento histórico de:
- temperatura,
- humedad,
- calidad del aire.

Estos gráficos son visuales de referencia y no están conectados a datos en tiempo real.

### 9. Diseño responsive
El layout principal está preparado para adaptarse a pantallas más pequeñas mediante una regla responsive que cambia la distribución del contenido a una sola columna cuando el ancho de pantalla disminuye.

## Estructura del proyecto
El proyecto está compuesto por los siguientes archivos:

- index.html: estructura del contenido del dashboard.
- css/styles.css: estilos visuales, layout, colores, tipografías y componentes.
- README.md: documentación del proyecto.

## Tecnologías utilizadas
El proyecto está desarrollado con tecnologías básicas de front-end:
- HTML5 para la estructura semántica.
- CSS3 para el diseño, colores, layout y estilos visuales.
- Diseño responsivo con CSS Grid y Flexbox.

## Aspectos visuales trabajados
### Paleta de colores
Se definió una paleta clara y profesional con colores para:
- fondos generales,
- tarjetas,
- bordes,
- textos principales y secundarios,
- acentos de estado como verde, azul y rojo.

### Tipografía
Se usó una tipografía moderna basada en Inter y fuentes del sistema, con buen contraste y legibilidad para interfaces de administración.

### Espaciado y componentes
Se aplicaron estilos consistentes para:
- tarjetas,
- botones de navegación,
- tablas,
- paneles laterales,
- gráficos placeholder,
- sombras y bordes suaves.

## Cómo ejecutar el proyecto
No requiere instalación de dependencias ni compilación.

### Opción 1: abrir directamente en el navegador
1. Ubica el archivo index.html en la carpeta del proyecto.
2. Haz doble clic sobre él o ábrelo con tu navegador preferido.

### Opción 2: usar un servidor local simple
Si prefieres visualizarlo desde un servidor local, puedes ejecutar un servidor estático en la carpeta del proyecto, por ejemplo con Python:

```bash
python -m http.server 8000
```

Luego abre en el navegador:

```text
http://localhost:8000
```

## Consideraciones del proyecto
- El proyecto es de tipo frontend estático.
- Actualmente no posee integración con APIs externas.
- Los datos mostrados son simulados o de ejemplo.
- La interfaz está pensada como maqueta funcional y visual, no como una aplicación completamente dinámica.

## Posibles mejoras futuras
Entre las mejoras que podrían añadirse están:
- integración con OpenAQ API real,
- conexión con datos en tiempo real de sensores,
- filtros interactivos en la tabla,
- gráficos dinámicos con librerías como Chart.js,
- navegación activa real entre secciones,
- modo oscuro,
- soporte para vistas móviles más refinadas,
- implementación en React o Vue.js.

## Resumen
Este proyecto representa una propuesta visual completa de un dashboard de monitoreo ambiental con enfoque en:
- experiencia de usuario,
- presentación de métricas,
- organización visual,
- diseño moderno,
- estructura modular y escalable.

Es una base sólida para evolucionar hacia una aplicación web más interactiva y funcional.
