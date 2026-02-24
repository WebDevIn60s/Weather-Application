// OpenWeatherMap API Configuration
const API_KEY = "e88a7000ccfcfbf056f50ec8fb2b0808"; // Replace with your API key
const API_BASE_URL = "https://api.openweathermap.org/data/2.5";

// DOM Elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const errorMessage = document.getElementById("errorMessage");
const weatherContent = document.getElementById("weatherContent");
const welcomeState = document.getElementById("welcomeState");

// Weather Data Elements
const cityName = document.getElementById("cityName");
const currentDate = document.getElementById("currentDate");
const temperature = document.getElementById("temperature");
const weatherIcon = document.getElementById("weatherIcon");
const weatherDesc = document.getElementById("weatherDesc");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const forecastGrid = document.getElementById("forecast");

// State Management
let currentUnit = "metric"; // metric or imperial

// Event Listeners
searchBtn.addEventListener("click", handleSearch);
locationBtn.addEventListener("click", handleLocationSearch);
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    handleSearch();
  }
});

// Initialize
function init() {
  updateCurrentDate();
  // Try to load last searched city from localStorage
  const lastCity = localStorage.getItem("lastCity");
  if (lastCity) {
    fetchWeatherByCity(lastCity);
  }
}

// Update Current Date
function updateCurrentDate() {
  const now = new Date();
  const options = {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  };
  currentDate.textContent = now.toLocaleDateString("en-US", options);
}

// Handle Search
function handleSearch() {
  const city = cityInput.value.trim();
  if (city) {
    fetchWeatherByCity(city);
  }
}

// Handle Location Search
function handleLocationSearch() {
  if (navigator.geolocation) {
    showLoading();
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchWeatherByCoords(latitude, longitude);
      },
      (error) => {
        showError("Unable to get your location. Please search for a city.");
        console.error("Geolocation error:", error);
      },
    );
  } else {
    showError("Geolocation is not supported by your browser.");
  }
}

// Fetch Weather by City Name
async function fetchWeatherByCity(city) {
  showLoading();
  try {
    const response = await fetch(
      `${API_BASE_URL}/weather?q=${city}&units=${currentUnit}&appid=${API_KEY}`,
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    displayWeatherData(data);
    fetchForecast(data.coord.lat, data.coord.lon);

    // Save to localStorage
    localStorage.setItem("lastCity", city);
  } catch (err) {
    showError("City not found. Please try again.");
    console.error("Error fetching weather:", err);
  }
}

// Fetch Weather by Coordinates
async function fetchWeatherByCoords(lat, lon) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/weather?lat=${lat}&lon=${lon}&units=${currentUnit}&appid=${API_KEY}`,
    );

    if (!response.ok) {
      throw new Error("Weather data not found");
    }

    const data = await response.json();
    displayWeatherData(data);
    fetchForecast(lat, lon);

    // Save to localStorage
    localStorage.setItem("lastCity", data.name);
  } catch (err) {
    showError("Unable to fetch weather data. Please try again.");
    console.error("Error fetching weather:", err);
  }
}

// Fetch 5-Day Forecast
async function fetchForecast(lat, lon) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=${currentUnit}&appid=${API_KEY}`,
    );

    if (!response.ok) {
      throw new Error("Forecast data not found");
    }

    const data = await response.json();
    displayForecast(data);
  } catch (err) {
    console.error("Error fetching forecast:", err);
  }
}

// Display Weather Data
function displayWeatherData(data) {
  const temp = Math.round(data.main.temp);
  const feels = Math.round(data.main.feels_like);
  const unitSymbol = currentUnit === "metric" ? "°C" : "°F";
  const speedUnit = currentUnit === "metric" ? "km/h" : "mph";

  cityName.textContent = `${data.name}, ${data.sys.country}`;
  temperature.textContent = temp;
  document.querySelector(".temp-unit").textContent = unitSymbol;
  weatherDesc.textContent = data.weather[0].description;
  feelsLike.textContent = `Feels like ${feels}${unitSymbol}`;

  // Weather icon
  const iconCode = data.weather[0].icon;
  weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
  weatherIcon.alt = data.weather[0].description;

  // Weather details
  humidity.textContent = `${data.main.humidity}%`;
  windSpeed.textContent = `${Math.round(data.wind.speed * 3.6)} ${speedUnit}`;
  pressure.textContent = `${data.main.pressure} hPa`;
  visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;

  hideLoading();
  showWeatherContent();
}

// Display 5-Day Forecast
function displayForecast(data) {
  // Get one forecast per day (around noon)
  const dailyForecasts = data.list
    .filter((item) => item.dt_txt.includes("12:00:00"))
    .slice(0, 5);

  forecastGrid.innerHTML = "";

  dailyForecasts.forEach((day) => {
    const date = new Date(day.dt * 1000);
    const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
    const temp = Math.round(day.main.temp);
    const iconCode = day.weather[0].icon;
    const description = day.weather[0].description;
    const unitSymbol = currentUnit === "metric" ? "°C" : "°F";

    const forecastCard = `
            <div class="forecast-card">
                <p class="forecast-day">${dayName}</p>
                <img src="https://openweathermap.org/img/wn/${iconCode}@2x.png" 
                     alt="${description}" 
                     class="forecast-icon">
                <p class="forecast-temp">${temp}${unitSymbol}</p>
                <p class="forecast-desc">${description}</p>
            </div>
        `;

    forecastGrid.innerHTML += forecastCard;
  });
}

// UI State Management
function showLoading() {
  hideAll();
  loading.classList.remove("hidden");
}

function hideLoading() {
  loading.classList.add("hidden");
}

function showError(message) {
  hideAll();
  errorMessage.textContent = message;
  error.classList.remove("hidden");
}

function showWeatherContent() {
  hideAll();
  weatherContent.classList.remove("hidden");
}

function hideAll() {
  loading.classList.add("hidden");
  error.classList.add("hidden");
  weatherContent.classList.add("hidden");
  welcomeState.classList.add("hidden");
}

// Initialize the app
init();
