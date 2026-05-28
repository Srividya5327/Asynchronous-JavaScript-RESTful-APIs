const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your OpenWeatherMap API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherCard = document.getElementById('weatherCard');
const errorDiv = document.getElementById('error');
const loader = document.getElementById('loader');

async function fetchWeather(city) {
  const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
  const response = await fetch(url);

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to fetch weather data');
  }

  return response.json();
}

function renderWeather(data) {
  document.getElementById('cityName').textContent = `${data.name}, ${data.sys.country}`;
  document.getElementById('description').textContent = data.weather[0].description;
  document.getElementById('temp').textContent = `${Math.round(data.main.temp)}°C`;
  document.getElementById('humidity').textContent = `${data.main.humidity}%`;
  document.getElementById('wind').textContent = `${data.wind.speed} m/s`;
  document.getElementById('visibility').textContent = `${(data.visibility / 1000).toFixed(1)} km`;

  weatherCard.classList.remove('hidden');
}

function showError(message) {
  errorDiv.textContent = `⚠ ${message}`;
  errorDiv.classList.remove('hidden');
  weatherCard.classList.add('hidden');
}

function setLoading(isLoading) {
  loader.classList.toggle('hidden', !isLoading);
  searchBtn.disabled = isLoading;
}

async function handleSearch() {
  const city = cityInput.value.trim();
  if (!city) return;

  errorDiv.classList.add('hidden');
  setLoading(true);

  try {
    const data = await fetchWeather(city);
    renderWeather(data);
  } catch (err) {
    showError(err.message);
  } finally {
    setLoading(false);
  }
}

searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleSearch();
});
