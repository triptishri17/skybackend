const axios = require('axios');

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const buildLocationParams = (req) => {
  const { city, lat, lon } = req.query;
  if (city) return { q: city };
  if (lat && lon) return { lat, lon };
  return null;
};

const getCurrentWeather = async (req, res) => {
  const locationParams = buildLocationParams(req);
  if (!locationParams) {
    return res.status(400).json({ message: 'City or latitude/longitude is required' });
  }

  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        ...locationParams,
        appid: process.env.OPENWEATHER_API_KEY,
        units: 'metric', // Use metric for Celsius
      },
    });
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching current weather:', error.response?.data || error.message);
    if (error.response) {
      return res.status(error.response.status).json({ 
        message: error.response.data.message || 'Error fetching weather data' 
      });
    }
    res.status(500).json({ message: 'Server error fetching weather data' });
  }
};

const getForecast = async (req, res) => {
  const locationParams = buildLocationParams(req);
  if (!locationParams) {
    return res.status(400).json({ message: 'City or latitude/longitude is required' });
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
    console.error('Error fetching forecast:', error.response?.data || error.message);
    if (error.response) {
      return res.status(error.response.status).json({ 
        message: error.response.data.message || 'Error fetching forecast data' 
      });
    }
    res.status(500).json({ message: 'Server error fetching forecast data' });
  }
};

module.exports = {
  getCurrentWeather,
  getForecast,
};
