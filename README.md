# Aplicación de Clima (Weather App) 🌦️

Esta es una aplicación web intuitiva para consultar el clima de diferentes ciudades, construida con React y Vite.

> **Nota:** Este proyecto ha sido desarrollado como parte de un curso de programación que estoy realizando para profundizar en el desarrollo frontend con React.

## Características ✨
- Búsqueda de clima por nombre de ciudad.
- Interfaz completamente **Responsive**, adaptada para móviles y escritorio.
- Integración con la API de OpenWeatherMap.

## Tecnologías Utilizadas 🛠️
- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- CSS Moderno (Flexbox, variables, clamp, etc)

## Tutorial de Instalación 🚀

Sigue estos pasos para correr el proyecto en tu entorno local.

### Prerrequisitos
- Tener instalado [Node.js](https://nodejs.org/) (versión 18+ recomendada).
- Una API Key gratuita de [OpenWeatherMap](https://openweathermap.org/api).

### Pasos a seguir

1. **Clona este repositorio o entra al directorio del proyecto:**
   ```bash
   cd app-clima
   ```

2. **Instala las dependencias necesarias:**
   Ejecuta el siguiente comando en la terminal para instalar todo lo que requiere el proyecto.
   ```bash
   npm install
   ```

3. **Configura tus variables de entorno:**
   Renombra o copia el archivo `.env.example` para crear un nuevo archivo `.env`:
   ```bash
   cp .env.example .env
   ```
   Luego abre el archivo `.env` e ingresa tu propia API Key brindada por OpenWeatherMap:
   ```env
   VITE_API_KEY=TU_API_KEY_AQUI
   ```

4. **Inicia el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

5. **Visualiza la aplicación:**
   Abre tu navegador y dirígete al enlace que apareció en la terminal (usualmente `http://localhost:5173/`).
