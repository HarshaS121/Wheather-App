// Get references to the HTML elements
const cityInput = document.getElementById('city-input');
const searchButton = document.getElementById('search-btn');
const weatherCard = document.querySelector('.weather');
const errorMessage = document.querySelector('.error');

// --- Your new API key and URL are placed here ---
const apiKey = "bd205b035b1e46b8975175419251308"; // Your provided API key
const apiUrl = "https://api.weatherapi.com/v1/current.json?aqi=no&key=";

async function checkWeather(city) {
    try {
        // The URL is constructed with your key first, then the city
        const response = await fetch(apiUrl + apiKey + `&q=${city}`);

        // Check if the city was not found (API returns an error object)
        const data = await response.json();
        if (data.error) {
            errorMessage.style.display = "block";
            weatherCard.style.display = "none";
            return;
        }
        
        console.log(data); // For debugging

        // --- UPDATED to match the new API's data structure ---

        // Update the DOM with the fetched data
        document.querySelector('.city').innerHTML = data.location.name;
        document.querySelector('.temp').innerHTML = Math.round(data.current.temp_c) + "°c";
        document.querySelector('.humidity').innerHTML = data.current.humidity + "%";
        document.querySelector('.wind').innerHTML = data.current.wind_kph + " km/h";

        // Update weather icon (this API provides a full URL for the icon)
        const weatherIcon = document.querySelector('.weather-icon');
        // We add "https:" to the start of the URL because the API may return it without it
        weatherIcon.src = "https:" + data.current.condition.icon; 

        // Show the weather card and hide the error message
        weatherCard.style.display = "block";
        errorMessage.style.display = "none";

    } catch (error) {
        console.error("Failed to fetch weather data:", error);
        errorMessage.textContent = "Could not fetch weather data. Check your connection.";
        errorMessage.style.display = "block";
        weatherCard.style.display = "none";
    }
}

// Event listener for the search button click
searchButton.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        checkWeather(city);
    }
});

// Event listener for pressing "Enter" in the input field
cityInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            checkWeather(city);
        }
    }
});