# Dashboard de Calidad del Aire - OpenAQ

Este proyecto es una aplicación web responsiva desarrollada con React y Vite que consume la API v3 de OpenAQ para mostrar datos en tiempo real sobre estaciones de monitoreo ambiental, sus sensores y mediciones.

## 🚀 Tecnologías Utilizadas

* **React (Vite):** Librería principal para la construcción de la interfaz.
* **React Router DOM (v6):** Para la navegación dinámica entre las distintas vistas.
* **CSS3:** Diseño personalizado y responsivo (adaptable a dispositivos móviles).
* **OpenAQ API v3:** Fuente de datos ambientales en tiempo real.

## 📂 Estructura de Navegación

El proyecto consta de tres niveles de profundidad:
1. **Ubicaciones (Estaciones):** Lista principal de estaciones registradas en la plataforma.
2. **Sensores:** Detalle de los parámetros de medición (PM2.5, Temperatura, etc.) disponibles en una estación específica.
3. **Mediciones:** Historial de valores registrados por un sensor en particular.

## ⚙️ Instrucciones de Instalación

Para ejecutar este proyecto en tu entorno local, sigue estos pasos:

1. Clona este repositorio.
2. Abre la terminal en la carpeta del proyecto.
3. Instala las dependencias necesarias ejecutando:
   ```bash
   npm install
Inicia el servidor de desarrollo ejecutando:

Bash
npm run dev
Abre el enlace local proporcionado en la terminal (por defecto http://localhost:5173/).

Autor: [Howard.F]
Materia: Aplicaciones Telemáticas Basadas en web
Institución: UTEQ