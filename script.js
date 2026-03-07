let input = document.getElementById("input");
let search = document.getElementById("search");

let cityEl = document.getElementById("city");
let weatherIconEl = document.getElementById("weather-icon");
let weatherEl = document.getElementById("weather");
let condition = document.getElementById("condition");

const humidityEl  = document.getElementById("humidity");
const windSpeedEl = document.getElementById("wind-speed");

const API_KEY = 'f4a0033ce0de6cd818495b8a32bc17ae';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const icons = {
    Thunderstorm:'⛈️',
    Drizzle:'🌦️',
    Rain:'🌧️',
    Snow:'❄️',
    Clear:'☀️',
    Clouds:'⛅',
    Mist:'🌫️',
    Fog:'🌫️',
    Haze:'🌫️'
};

async function checkWeather(city) {

    const response = await fetch(
        `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();
    console.log(data);

    weatherEl.innerHTML = `${Math.round(data.main.temp)}<span class="unit">°C</span>`;
    cityEl.textContent = `${data.name}, ${data.sys.country}`;
    condition.textContent = data.weather[0].description;

    weatherIconEl.textContent =
        icons[data.weather[0].main] || "🌍";

    humidityEl.innerHTML =
        `${data.main.humidity}<span class="stat-unit">%</span>`;

    windSpeedEl.innerHTML =
        `${data.wind.speed}<span class="stat-unit"> km/h</span>`;
}

search.addEventListener("click", () => {
    checkWeather(input.value.trim());
});

