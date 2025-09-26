const apiKey = "1c8dee543dfa2210c26e3913e3889d7e"; // Remplacez par votre clé API
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherInfo = document.getElementById("weatherInfo");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    } else {
        alert("Veuillez entrer une ville !");
    }
});

async function getWeather(city) {
    try {
        // API météo actuelle
        const responseCurrent = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=fr&appid=${apiKey}`
        );
        if (!responseCurrent.ok) throw new Error("Ville non trouvée !");
        const dataCurrent = await responseCurrent.json();

        // API prévisions sur 5 jours
        const responseForecast = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&lang=fr&appid=${apiKey}`
        );
        if (!responseForecast.ok) throw new Error("Prévisions non disponibles !");
        const dataForecast = await responseForecast.json();

        displayWeather(dataCurrent, dataForecast);
    } catch (error) {
        alert(error.message);
    }
}

function displayWeather(current, forecast) {
    weatherInfo.innerHTML = `
        <h2>${current.name}, ${current.sys.country}</h2>
        <p>Météo actuelle: ${current.weather[0].description}</p>
        <p>Température: ${current.main.temp}°C</p>
        <img src="https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png" alt="icone météo">
        <h3>Prévisions 5 jours:</h3>
        <div class="forecast-container">
            ${getForecastCards(forecast)}
        </div>
    `;
}

function getForecastCards(forecast) {
    // On prend les prévisions à midi pour chaque jour
    const daily = forecast.list.filter(item => item.dt_txt.includes("12:00:00"));
    return daily.map(day => `
        <div class="weather-card">
            <p>${new Date(day.dt_txt).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'numeric' })}</p>
            <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png" alt="icone météo">
            <p>${day.weather[0].description}</p>
            <p>${day.main.temp}°C</p>
        </div>
    `).join("");
}
