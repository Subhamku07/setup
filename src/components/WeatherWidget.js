class WeatherWidget {
    constructor() {
        this.weatherData = null;
    }

    update(data) {
        this.weatherData = data;
        this.render();
    }

    render() {
        if (!this.weatherData) {
            return '<div>Loading...</div>';
        }

        const { temperature, description, location } = this.weatherData;
        return `
            <div class="weather-widget">
                <h2>Weather in ${location}</h2>
                <p>Temperature: ${temperature}°C</p>
                <p>Description: ${description}</p>
            </div>
        `;
    }
}

export default WeatherWidget;