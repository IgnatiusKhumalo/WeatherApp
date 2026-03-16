// =============================================
// api.js — OpenWeatherMap API Calls
// All fetch requests to OWM live here
// Built fully in Phase 8
// =============================================

// Get current weather by city name
async function getWeatherByCity(city) {
  const url = `${CONFIG.BASE_URL}/weather?q=${city},ZA&appid=${CONFIG.API_KEY}&units=metric`;
  // Phase 8: fetch and return data
}

// Get current weather by GPS coordinates
async function getWeatherByCoords(lat, lon) {
  const url = `${CONFIG.BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${CONFIG.API_KEY}&units=metric`;
  // Phase 8: fetch and return data
}

// Get 5-day forecast by city name
async function getForecastByCity(city) {
  const url = `${CONFIG.BASE_URL}/forecast?q=${city},ZA&appid=${CONFIG.API_KEY}&units=metric`;
  // Phase 8: fetch and return data
}
