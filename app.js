const API_KEY = "68072db0e5bcf3347b176268ed3576f1";

document.getElementById("searchBtn").addEventListener("click", getWeather);
document.getElementById("locBtn").addEventListener("click", getLocationWeather);

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    if (!city) return showError("Please enter a city name.");
    fetchWeatherData(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`);
}

function getLocationWeather() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(pos => {
            const { latitude, longitude } = pos.coords;
            fetchWeatherData(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY}`);
        }, () => showError("Unable to fetch location."));
    } else {
        showError("Geolocation not supported.");
    }
}

async function fetchWeatherData(url) {
    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("City not found");
        const data = await res.json();
        displayWeather(data);
    } catch (error) {
        showError(error.message);
    }
}

function displayWeather(data) {
    document.getElementById("error").textContent = "";
    const weatherCard = document.getElementById("weatherCard");
    document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById("description").textContent = data.weather[0].description;
    document.getElementById("humidity").textContent = data.main.humidity;
    document.getElementById("windSpeed").textContent = data.wind.speed;
    document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    weatherCard.classList.remove("hidden");
}

function showError(message) {
    document.getElementById("error").textContent = message;
    document.getElementById("weatherCard").classList.add("hidden");
}
