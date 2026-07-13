const API_KEY = "31f59be52f16b44ff6adacea7fe4f51c";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const weatherCondition = document.getElementById("weatherCondition");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const feelsLike = document.getElementById("feelsLike");
const pressure = document.getElementById("pressure");
const weatherIcon = document.getElementById("weatherIcon");

const weatherCard = document.getElementById("weatherCard");
const errorMsg = document.getElementById("errorMsg");

async function getWeather(city) {
  try {
    errorMsg.textContent = "";
    weatherCard.style.display = "none";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      city
    )}&units=metric&appid=${API_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    console.log(data);

    if (data.cod === 401) {
      throw new Error("Invalid API key. Please check your API key.");
    }

    if (data.cod === "404" || data.cod === 404) {
      throw new Error("City not found. Please enter correct city name.");
    }

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong.");
    }

    displayWeather(data);
  } catch (error) {
    weatherCard.style.display = "none";
    errorMsg.textContent = "❌ " + error.message;
  }
}

function displayWeather(data) {
  cityName.textContent = `${data.name}, ${data.sys.country}`;

  temperature.textContent = `${Math.round(data.main.temp)}°C`;

  weatherCondition.textContent = data.weather[0].description;

  humidity.textContent = `${data.main.humidity}%`;

  windSpeed.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;

  feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;

  pressure.textContent = `${data.main.pressure} hPa`;

  weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
  weatherIcon.alt = data.weather[0].description;

  weatherCard.style.display = "block";
}

searchBtn.addEventListener("click", function () {
  const city = cityInput.value.trim();

  if (city === "") {
    weatherCard.style.display = "none";
    errorMsg.textContent = "⚠ Please enter a city name.";
    return;
  }

  getWeather(city);
});

cityInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    searchBtn.click();
  }
});

getWeather("Delhi");