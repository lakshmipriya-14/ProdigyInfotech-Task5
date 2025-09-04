// script.js
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const locationBtn = document.getElementById('location-btn');
    
    // DOM elements to update
    const cityNameElement = document.getElementById('city-name');
    const dateElement = document.getElementById('date');
    const temperatureElement = document.getElementById('temperature');
    const weatherDescElement = document.getElementById('weather-desc');
    const feelsLikeElement = document.getElementById('feels-like');
    const humidityElement = document.getElementById('humidity');
    const windSpeedElement = document.getElementById('wind-speed');
    const pressureElement = document.getElementById('pressure');
    const weatherIconElement = document.querySelector('.weather-icon i');
    
    // Replace with your actual OpenWeatherMap API key
    const API_KEY = 'b6bcc6fc3bb4cf04273ead5be8b9f623';
    
    // Set current date
    function updateDate() {
        const currentDate = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.textContent = currentDate.toLocaleDateString('en-US', options);
    }
    
    updateDate();
    
    // Search functionality
    searchBtn.addEventListener('click', searchWeather);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchWeather();
        }
    });
    
    // Location functionality
    locationBtn.addEventListener('click', getLocationWeather);
    
    // Get weather by city name
    async function searchWeather() {
        const city = searchInput.value.trim();
        if (city) {
            try {
                const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`);
                
                if (!response.ok) {
                    throw new Error('City not found');
                }
                
                const data = await response.json();
                updateWeatherUI(data);
            } catch (error) {
                alert('Error: ' + error.message);
                console.error('Error fetching weather data:', error);
            }
        }
    }
    
    // Get weather by current location
    function getLocationWeather() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;
                    
                    try {
                        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
                        
                        if (!response.ok) {
                            throw new Error('Location not found');
                        }
                        
                        const data = await response.json();
                        updateWeatherUI(data);
                    } catch (error) {
                        alert('Error: ' + error.message);
                        console.error('Error fetching weather data:', error);
                    }
                },
                (error) => {
                    alert('Unable to retrieve your location. Please enter a city name.');
                    console.error('Geolocation error:', error);
                }
            );
        } else {
            alert('Geolocation is not supported by your browser. Please enter a city name.');
        }
    }
    
    // Update UI with weather data
    function updateWeatherUI(data) {
        // Update city name
        cityNameElement.textContent = `${data.name}, ${data.sys.country}`;
        
        // Update temperature
        temperatureElement.textContent = Math.round(data.main.temp);
        
        // Update weather description
        weatherDescElement.textContent = data.weather[0].description;
        
        // Update details
        feelsLikeElement.textContent = `${Math.round(data.main.feels_like)}°C`;
        humidityElement.textContent = `${data.main.humidity}%`;
        windSpeedElement.textContent = `${data.wind.speed} m/s`;
        pressureElement.textContent = `${data.main.pressure} hPa`;
        
        // Update weather icon
        updateWeatherIcon(data.weather[0].icon, data.weather[0].main);
        
        // Clear search input
        searchInput.value = '';
    }
    
    // Update weather icon based on condition
    function updateWeatherIcon(iconCode, mainCondition) {
        // Map OpenWeatherMap icon codes to Font Awesome icons
        const iconMap = {
            '01d': 'fas fa-sun',           // clear sky (day)
            '01n': 'fas fa-moon',          // clear sky (night)
            '02d': 'fas fa-cloud-sun',     // few clouds (day)
            '02n': 'fas fa-cloud-moon',    // few clouds (night)
            '03d': 'fas fa-cloud',         // scattered clouds
            '03n': 'fas fa-cloud',
            '04d': 'fas fa-cloud',         // broken clouds
            '04n': 'fas fa-cloud',
            '09d': 'fas fa-cloud-showers-heavy', // shower rain
            '09n': 'fas fa-cloud-showers-heavy',
            '10d': 'fas fa-cloud-sun-rain', // rain (day)
            '10n': 'fas fa-cloud-moon-rain', // rain (night)
            '11d': 'fas fa-bolt',          // thunderstorm
            '11n': 'fas fa-bolt',
            '13d': 'fas fa-snowflake',     // snow
            '13n': 'fas fa-snowflake',
            '50d': 'fas fa-smog',          // mist
            '50n': 'fas fa-smog'
        };
        
        // Use the icon code if available, otherwise fall back to the main condition
        const iconClass = iconMap[iconCode] || getIconFromCondition(mainCondition);
        weatherIconElement.className = iconClass;
    }
    
    // Fallback function to get icon from weather condition
    function getIconFromCondition(condition) {
        const conditionMap = {
            'Clear': 'fas fa-sun',
            'Clouds': 'fas fa-cloud',
            'Rain': 'fas fa-cloud-rain',
            'Drizzle': 'fas fa-cloud-rain',
            'Thunderstorm': 'fas fa-bolt',
            'Snow': 'fas fa-snowflake',
            'Mist': 'fas fa-smog',
            'Smoke': 'fas fa-smog',
            'Haze': 'fas fa-smog',
            'Dust': 'fas fa-smog',
            'Fog': 'fas fa-smog',
            'Sand': 'fas fa-smog',
            'Ash': 'fas fa-smog',
            'Squall': 'fas fa-wind',
            'Tornado': 'fas fa-wind'
        };
        
        return conditionMap[condition] || 'fas fa-cloud';
    }
    
    // Custom thermometer icon (using SVG)
    function createCustomThermometerIcon() {
        // This is just an example of how you could create a custom icon
        // In practice, you might use an SVG or a custom font icon
        console.log("Creating custom thermometer icon");
        
        // If you want to replace the feels-like icon with a custom thermometer:
        const feelsLikeIcon = document.querySelector('.detail-item:nth-child(1) i');
        if (feelsLikeIcon) {
            // You could replace with an SVG here
            // feelsLikeIcon.innerHTML = '<svg>...</svg>';
            
            // Or change to a different Font Awesome icon
            feelsLikeIcon.className = 'fas fa-thermometer-half';
        }
    }
    
    // Initialize with default data
    function loadDefaultWeather() {
        // You can either use a default city or try to get the user's location
        searchWeather('London');
    }
    
    // Call this function to initialize the app
    createCustomThermometerIcon();
    
    // You can call loadDefaultWeather() if you want to show weather for a default city
    // loadDefaultWeather();
});