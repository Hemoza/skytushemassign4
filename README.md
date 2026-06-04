# Weather App

A responsive weather app built with Vite, React, and Axios. It searches real-time weather by city name using the OpenWeatherMap API.

## Features

- Search weather by city name
- Loads a default city on startup
- Uses async/await with Axios
- Loading state while weather data is fetched
- Friendly errors for invalid cities and API failures
- Displays city name, temperature, condition, humidity, wind speed, and icon
- Search by button click or Enter key
- Reusable React components

## Project Structure

```text
weather-app/
  index.html
  package.json
  vite.config.js
  .env
  .env.example
  README.md
  src/
    App.jsx
    main.jsx
    styles.css
    components/
      ErrorMessage.jsx
      Loading.jsx
      SearchBar.jsx
      WeatherCard.jsx
    services/
      weatherService.js
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file from `.env.example` and add your OpenWeatherMap API key:

```env
VITE_OPENWEATHER_API_KEY=your_openweathermap_api_key_here
VITE_DEFAULT_CITY=London
```

3. Run the app:

```bash
npm run dev
```

4. Open the local Vite URL shown in the terminal.

## Build

```bash
npm run build
```

## Notes

This app uses the OpenWeatherMap Current Weather Data API:

```text
https://api.openweathermap.org/data/2.5/weather
```

Vite exposes client-side environment variables only when they start with `VITE_`.
