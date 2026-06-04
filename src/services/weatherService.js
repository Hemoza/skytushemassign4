import axios from 'axios';

const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function getWeatherApiMessage(error) {
  const message = error.response?.data?.message;
  return typeof message === 'string' ? message : '';
}

export async function getWeatherByCity(city) {
  if (!API_KEY) {
    throw new Error('OpenWeatherMap API key is missing. Please add it to your .env file.');
  }

  try {
    const response = await axios.get(API_BASE_URL, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric',
      },
    });

    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      throw new Error('City not found. Please check the spelling and try again.');
    }

    if (error.response?.status === 401) {
      const apiMessage = getWeatherApiMessage(error);
      throw new Error(
        apiMessage
          ? `Weather service rejected the API key: ${apiMessage}`
          : 'Weather service rejected the API key. Please verify your OpenWeatherMap key.',
      );
    }

    if (error.response) {
      const apiMessage = getWeatherApiMessage(error);
      throw new Error(apiMessage || 'Weather service is unavailable right now. Please try again later.');
    }

    throw new Error('Unable to connect to the weather service. Please check your internet connection.');
  }
}
