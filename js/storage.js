// =============================================
// storage.js — localStorage Read / Write
// All browser storage operations live here
// Built fully in Phase 8
// =============================================

// --- FAVOURITES ---
function getFavourites() {
  return JSON.parse(localStorage.getItem('weatherapp_favourites') || '[]');
}
function saveFavourite(city) {
  // Phase 8: check duplicates, max 10, then save
}
function removeFavourite(city) {
  // Phase 8: remove city from favourites array
}

// --- HISTORY ---
function getHistory() {
  return JSON.parse(localStorage.getItem('weatherapp_history') || '[]');
}
function saveHistory(city) {
  let history = getHistory();
  history = history.filter(c => c !== city); // remove duplicate
  history.unshift(city);                      // add to front
  if (history.length > 5) history.pop();      // keep max 5
  localStorage.setItem('weatherapp_history', JSON.stringify(history));
}

// --- THEME ---
function getTheme() {
  return localStorage.getItem('weatherapp_theme') || 'light';
}
function saveTheme(theme) {
  if (theme === 'light' || theme === 'dark') {
    localStorage.setItem('weatherapp_theme', theme);
  }
}

// --- LANGUAGE ---
function getLanguage() {
  return localStorage.getItem('weatherapp_language') || 'en';
}
function saveLanguage(code) {
  const valid = ['en','zu','xh','af','nso','tn','st','ts','ss','ve','nr'];
  if (valid.includes(code)) {
    localStorage.setItem('weatherapp_language', code);
  }
}
