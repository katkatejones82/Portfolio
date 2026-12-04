const API_KEY = "7fb11dfee6e2b78485e1086d01cbe585";
const API_URL = "https://api.openweathermap.org/data/2.5";

// ========== DOM ELEMENTS ==========
const statusText = document.getElementById("statusText");
const searchForm = document.getElementById("searchForm");
const searchFormSmall = document.getElementById("searchFormSmall");
const cityInput = document.getElementById("cityInput");
const cityInputSmall = document.getElementById("cityInputSmall");
const geoBtn = document.getElementById("geoBtn");
const geoBtnSmall = document.getElementById("geoBtnSmall");
const backBtn = document.getElementById("backBtn");
const landingState = document.getElementById("landingState");
const weatherContent = document.getElementById("weatherContent");

const locationName = document.getElementById("locationName");
const localTime = document.getElementById("localTime");
const heroIcon = document.getElementById("heroIcon");
const tempMain = document.getElementById("tempMain");
const conditionText = document.getElementById("conditionText");
const moodValue = document.getElementById("moodValue");

const feelsLikeChip = document.getElementById("feelsLikeChip");
const windChip = document.getElementById("windChip");
const humidityChip = document.getElementById("humidityChip");

const sunriseText = document.getElementById("sunriseText");
const sunsetText = document.getElementById("sunsetText");
const pressureText = document.getElementById("pressureText");
const cloudsText = document.getElementById("cloudsText");
const visibilityText = document.getElementById("visibilityText");

const hourlyContainer = document.getElementById("hourlyContainer");
const forecastContainer = document.getElementById("forecastContainer");

const rainLayer = document.getElementById("rainLayer");
const snowLayer = document.getElementById("snowLayer");
const cloudsLayer = document.getElementById("cloudsLayer");
const lightningLayer = document.getElementById("lightningLayer");
const dayNightLabel = document.getElementById("dayNightLabel");

// ========== ANIMATION GENERATORS ==========
function createRain() {
    rainLayer.innerHTML = "";
    const count = 150;
    for (let i = 0; i < count; i++) {
        const drop = document.createElement("div");
        drop.classList.add("rain");
        const left = Math.random() * 100;
        const delay = Math.random() * 2;
        const duration = 0.5 + Math.random() * 0.5;
        const height = 15 + Math.random() * 25;
        drop.style.left = `${left}%`;
        drop.style.animationDelay = `${delay}s`;
        drop.style.animationDuration = `${duration}s`;
        drop.style.height = `${height}px`;
        rainLayer.appendChild(drop);
    }
}

function createSnow() {
    snowLayer.innerHTML = "";
    const count = 100;
    for (let i = 0; i < count; i++) {
        const flake = document.createElement("div");
        flake.classList.add("snow");
        const left = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = 4 + Math.random() * 4;
        const size = 4 + Math.random() * 6;
        flake.style.left = `${left}%`;
        flake.style.animationDelay = `${delay}s`;
        flake.style.animationDuration = `${duration}s`;
        flake.style.width = `${size}px`;
        flake.style.height = `${size}px`;
        snowLayer.appendChild(flake);
    }
}

function createClouds() {
    cloudsLayer.innerHTML = "";
    const count = 8;
    for (let i = 0; i < count; i++) {
        const cloud = document.createElement("div");
        cloud.classList.add("cloud");
        const top = 5 + Math.random() * 40;
        const delay = i * 3;
        const duration = 30 + Math.random() * 20;
        const width = 150 + Math.random() * 250;
        const height = 60 + Math.random() * 80;
        cloud.style.top = `${top}%`;
        cloud.style.animationDelay = `${delay}s`;
        cloud.style.animationDuration = `${duration}s`;
        cloud.style.width = `${width}px`;
        cloud.style.height = `${height}px`;
        cloudsLayer.appendChild(cloud);
    }
}

function triggerLightning() {
    setInterval(() => {
        if (document.body.classList.contains("bg-stormy")) {
            const delay = Math.random() * 5000;
            setTimeout(() => {
                lightningLayer.classList.add("active");
                setTimeout(() => lightningLayer.classList.remove("active"), 100);
                setTimeout(() => {
                    lightningLayer.classList.add("active");
                    setTimeout(() => lightningLayer.classList.remove("active"), 80);
                }, 150);
            }, delay);
        }
    }, 6000);
}

// ========== SET WEATHER BACKGROUND & ANIMATIONS ==========
function setWeatherBackground(weatherMain, weatherId, isNight) {
    document.body.className = "";
    
    if (isNight) {
        document.body.classList.add("bg-night");
        dayNightLabel.innerHTML = "🌙 Night";
    } else {
        dayNightLabel.innerHTML = "☀️ Day";
    }

    if (weatherMain === "Rain" || weatherMain === "Drizzle") {
        document.body.classList.add("bg-rainy");
    } else if (weatherMain === "Thunderstorm") {
        document.body.classList.add("bg-stormy");
    } else if (weatherMain === "Snow") {
        document.body.classList.add("bg-snowy");
    } else if (weatherMain === "Clouds") {
        document.body.classList.add("bg-cloudy");
    } else {
        document.body.classList.add("bg-sunny");
    }
}

// ========== FORMAT TIME ==========
function formatTime(unixTimestamp, timezoneOffset) {
    const date = new Date((unixTimestamp + timezoneOffset) * 1000);
    const hours = date.getUTCHours().toString().padStart(2, "0");
    const minutes = date.getUTCMinutes().toString().padStart(2, "0");
    return `${hours}:${minutes}`;
}

function getDayName(timestamp, timezoneOffset) {
    const date = new Date((timestamp + timezoneOffset) * 1000);
    return date.toLocaleDateString("en-US", { weekday: "short" });
}

function getLocalTime(timezoneOffset) {
    const now = Math.floor(Date.now() / 1000);
    return formatTime(now, timezoneOffset);
}

// ========== WEATHER ICONS ==========
function getWeatherIcon(weatherMain, weatherId, isNight) {
    if (weatherId >= 200 && weatherId < 300) return "⛈️";
    if (weatherId >= 300 && weatherId < 400) return "🌧️";
    if (weatherId >= 500 && weatherId < 600) return "🌧️";
    if (weatherId >= 600 && weatherId < 700) return "❄️";
    if (weatherId === 701) return "🌫️";
    if (weatherId === 781) return "🌪️";
    if (weatherId >= 700 && weatherId < 800) return "💨";
    if (weatherId === 800) return isNight ? "🌙" : "☀️";
    if (weatherId === 801) return isNight ? "🌙" : "🌤️";
    if (weatherId === 802) return "⛅";
    if (weatherId === 803 || weatherId === 804) return "☁️";
    return "🌡️";
}

// ========== MOOD TEXT ==========
function getMoodText(weatherMain, temp) {
    if (weatherMain === "Thunderstorm") return "Stay safe indoors! ⚡";
    if (weatherMain === "Rain") return "Don't forget your umbrella ☔";
    if (weatherMain === "Drizzle") return "Light drizzle outside 🌦️";
    if (weatherMain === "Snow") return "Time for a snowman! ❄️";
    if (temp > 30) return "Stay hydrated, it's hot! 🌞";
    if (temp > 20) return "Perfect weather outside 😊";
    if (temp > 10) return "Nice and comfortable 🍃";
    if (temp > 0) return "A bit chilly, bring a jacket 🧥";
    return "Bundle up, it's freezing! 🥶";
}

// ========== SHOW/HIDE SCREENS ==========
function showWeatherScreen() {
    landingState.classList.remove("active");
    weatherContent.classList.add("active");
}

function showLandingScreen() {
    landingState.classList.add("active");
    weatherContent.classList.remove("active");
    statusText.textContent = "Ready — search any city or use your location";
}

// ========== FETCH WEATHER DATA — WORLDWIDE SUPPORT ==========
async function fetchWeather(city) {
    try {
        statusText.textContent = "Searching...";
        
        const searchQuery = city.trim();
        
        // First try: search exactly as typed
        let weatherRes = await fetch(`${API_URL}/weather?q=${encodeURIComponent(searchQuery)}&appid=${API_KEY}&units=metric`);
        
        // If not found and no country specified, try common major cities first
        if (!weatherRes.ok && !searchQuery.includes(',')) {
            // Try searching without country first — most major cities work worldwide
            weatherRes = await fetch(`${API_URL}/weather?q=${encodeURIComponent(searchQuery)}&appid=${API_KEY}&units=metric`);
        }
        
        if (!weatherRes.ok) throw new Error("City not found. Try adding country code, e.g. 'Paris, FR'");
        const weatherData = await weatherRes.json();
        
        const forecastRes = await fetch(`${API_URL}/forecast?q=${encodeURIComponent(searchQuery)}&appid=${API_KEY}&units=metric`);
        const forecastData = await forecastRes.json();
        
        updateWeatherUI(weatherData, forecastData);
        showWeatherScreen();
        statusText.textContent = "";
    } catch (err) {
        statusText.textContent = `❌ ${err.message}`;
    }
}

async function fetchWeatherByCoords(lat, lon) {
    try {
        statusText.textContent = "Getting weather for your location...";
        
        const weatherRes = await fetch(`${API_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
        const weatherData = await weatherRes.json();
        
        const forecastRes = await fetch(`${API_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
        const forecastData = await forecastRes.json();
        
        updateWeatherUI(weatherData, forecastData);
        showWeatherScreen();
        statusText.textContent = "";
    } catch (err) {
        statusText.textContent = "❌ Could not get weather for your location.";
    }
}

// ========== UPDATE UI ==========
function updateWeatherUI(weather, forecast) {
    const timezoneOffset = weather.timezone;
    const weatherMain = weather.weather[0].main;
    const weatherId = weather.weather[0].id;
    const weatherDesc = weather.weather[0].description;
    const temp = Math.round(weather.main.temp);
    const isNight = (Date.now() / 1000) < weather.sys.sunrise || (Date.now() / 1000) > weather.sys.sunset;

    locationName.textContent = `${weather.name}, ${weather.sys.country}`;
    localTime.textContent = getLocalTime(timezoneOffset);
    heroIcon.textContent = getWeatherIcon(weatherMain, weatherId, isNight);
    tempMain.textContent = `${temp}°C`;
    conditionText.textContent = weatherDesc;
    moodValue.textContent = getMoodText(weatherMain, temp);

    feelsLikeChip.textContent = `${Math.round(weather.main.feels_like)}°C`;
    windChip.textContent = `${weather.wind.speed} m/s`;
    humidityChip.textContent = `${weather.main.humidity}%`;

    sunriseText.textContent = formatTime(weather.sys.sunrise, timezoneOffset);
    sunsetText.textContent = formatTime(weather.sys.sunset, timezoneOffset);
    pressureText.textContent = `${weather.main.pressure} hPa`;
    cloudsText.textContent = `${weather.clouds.all}%`;
    visibilityText.textContent = `${(weather.visibility / 1000).toFixed(1)} km`;

    setWeatherBackground(weatherMain, weatherId, isNight);
    updateHourlyForecast(forecast, timezoneOffset);
    updateDailyForecast(forecast, timezoneOffset);
}

function updateHourlyForecast(forecast, timezoneOffset) {
    hourlyContainer.innerHTML = "";
    const hours = forecast.list.slice(0, 8);
    
    hours.forEach(h => {
        const time = formatTime(h.dt, timezoneOffset);
        const temp = Math.round(h.main.temp);
        const icon = getWeatherIcon(h.weather[0].main, h.weather[0].id, false);
        
        hourlyContainer.innerHTML += `
            <div class="hour-card">
                <div class="hour-time">${time}</div>
                <div style="font-size:1.2rem; margin:4px 0;">${icon}</div>
                <div style="font-weight:600;">${temp}°</div>
            </div>
        `;
    });
}

function updateDailyForecast(forecast, timezoneOffset) {
    forecastContainer.innerHTML = "";
    const dailyMap = {};
    
    forecast.list.forEach(item => {
        const day = getDayName(item.dt, timezoneOffset);
        if (!dailyMap[day]) {
            dailyMap[day] = { temps: [], icons: [] };
        }
        dailyMap[day].temps.push(item.main.temp);
        dailyMap[day].icons.push(item.weather[0]);
    });
    
    const days = Object.keys(dailyMap).slice(0, 5);
    
    days.forEach(day => {
        const data = dailyMap[day];
        const min = Math.round(Math.min(...data.temps));
        const max = Math.round(Math.max(...data.temps));
        const midIndex = Math.floor(data.icons.length / 2);
        const icon = getWeatherIcon(data.icons[midIndex].main, data.icons[midIndex].id, false);
        
        forecastContainer.innerHTML += `
            <div class="forecast-card">
                <div class="forecast-day">${day}</div>
                <div style="font-size:1.4rem; margin:4px 0;">${icon}</div>
                <div style="font-weight:600;">${max}°</div>
                <div style="font-size:0.8rem; color:var(--text-tertiary);">${min}°</div>
            </div>
        `;
    });
}

// ========== GET USER LOCATION ==========
function getUserLocation() {
    if (!navigator.geolocation) {
        statusText.textContent = "❌ Geolocation not supported by your browser.";
        return;
    }
    statusText.textContent = "📍 Getting your location...";
    navigator.geolocation.getCurrentPosition(
        (position) => {
            fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
        },
        (err) => {
            statusText.textContent = "❌ Could not get your location. Search for a city instead.";
        },
        { timeout: 10000 }
    );
}

// ========== EVENT LISTENERS ==========
searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const city = cityInput.value.trim();
    if (city) fetchWeather(city);
});

searchFormSmall.addEventListener("submit", (e) => {
    e.preventDefault();
    const city = cityInputSmall.value.trim();
    if (city) fetchWeather(city);
});

geoBtn.addEventListener("click", getUserLocation);
geoBtnSmall.addEventListener("click", getUserLocation);
backBtn.addEventListener("click", showLandingScreen);

// ========== INITIALIZE ANIMATIONS ==========
createRain();
createSnow();
createClouds();
triggerLightning();

