// This file initializes the weather application and fetches weather data from an API.

const apiKey = 'YOUR_API_KEY'; // Replace with your actual API key
const weatherApiUrl = 'https://api.openweathermap.org/data/2.5/weather';

document.addEventListener('DOMContentLoaded', () => {
    const weatherWidget = new WeatherWidget();
    weatherWidget.fetchWeather('London'); // Default city
});

class WeatherWidget {
    constructor() {
        this.widgetElement = document.getElementById('weather-widget');
    }

    async fetchWeather(city) {
        try {
            const response = await fetch(`${weatherApiUrl}?q=${city}&appid=${apiKey}&units=metric`);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();
            this.update(data);
        } catch (error) {
            console.error('Error fetching weather data:', error);
            this.widgetElement.innerHTML = 'Error fetching weather data';
        }
    }

    update(data) {
        const { main, weather, name } = data;
        this.render(name, main.temp, weather[0].description);
    }

    render(city, temperature, description) {
        this.widgetElement.innerHTML = `
            <h2>Weather in ${city}</h2>
            <p>Temperature: ${temperature}°C</p>
            <p>Condition: ${description}</p>
        `;
    }
}