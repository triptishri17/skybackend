const express = require('express');
const router = express.Router();

const {
  getCurrentWeather,
  getForecast,
  findNearby,
} = require('../controllers/weatherController');

// GET /api/weather/current?city=London
router.get('/current', getCurrentWeather);

// GET /api/weather/forecast?city=London
router.get('/forecast', getForecast);

// GET /api/weather/find?lat=..&lon=..&cnt=5
router.get('/find', findNearby);

module.exports = router;