// =============================================
// app.js — Main Controller
// Initialises the app and handles user events
// Built fully in Phase 8 & 9
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  console.log('SA WeatherApp loaded ✅');
  console.log('API Key loaded:', CONFIG.API_KEY ? '✅ Yes' : '❌ Missing');

  // Initialise defaults on first load
  initDefaults();
});

function initDefaults() {
  // Apply saved theme
  const theme = getTheme();
  if (theme === 'dark') document.body.classList.add('dark-mode');

  // Apply saved language
  const lang = getLanguage();
  console.log('Language set to:', lang);
}
