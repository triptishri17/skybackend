const axios = require('axios');

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// 🔹 helper function
const buildLocationParams = (req) => {
  const { city, lat, lon } = req.query;

  if (city) return { q: city };
  if (lat && lon) return { lat, lon };

  return null;
};

// 🔥 CURRENT WEATHER
const getCurrentWeather = async (req, res) => {
  const locationParams = buildLocationParams(req);

  if (!locationParams) {
    return res.status(400).json({
      message: 'City or latitude/longitude is required',
    });
  }

  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        ...locationParams,
        appid: process.env.OPENWEATHER_API_KEY,
        units: 'metric',
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);

    res.status(error.response?.status || 500).json({
      message:
        error.response?.data?.message || 'Error fetching weather data',
    });
  }
};

// 🔥 FORECAST
const getForecast = async (req, res) => {
  const locationParams = buildLocationParams(req);

  if (!locationParams) {
    return res.status(400).json({
      message: 'City or latitude/longitude is required',
    });
  }

  try {
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        ...locationParams,
        appid: process.env.OPENWEATHER_API_KEY,
        units: 'metric',
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);

    res.status(error.response?.status || 500).json({
      message:
        error.response?.data?.message || 'Error fetching forecast data',
    });
  }
};

// 🔥 FIXED: FIND NEARBY (OpenWeather "find" API)
const findNearby = async (req, res) => {
  const { lat, lon, cnt = 5 } = req.query;

  if (!lat || !lon) {
    return res.status(400).json({
      message: 'Latitude and longitude are required',
    });
  }

  try {
    const response = await axios.get(`${BASE_URL}/find`, {
      params: {
        lat,
        lon,
        cnt,
        appid: process.env.OPENWEATHER_API_KEY,
        units: 'metric',
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);

    res.status(error.response?.status || 500).json({
      message:
        error.response?.data?.message || 'Error fetching nearby data',
    });
  }
};

module.exports = {
  getCurrentWeather,
  getForecast,
  findNearby,
};