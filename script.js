async function fetchWeather() {
    const searchInput = document.getElementById("search").value.trim();
    const weatherDataSection = document.getElementById("weather-data");
    const apiKey = "0f3f99992afb5400401be93bb6ddcb36";
  
    weatherDataSection.style.display = "block";
  
    // If input is empty
    if (searchInput === "") {
      weatherDataSection.innerHTML = `
        <div>
          <h2>Empty Input!</h2>
          <p>Please try again with a valid <u>city name</u>.</p>
        </div>
      `;
      return;
    }
  
    // Get longitude & latitude
    async function getLonAndLat() {
      const geocodeURL = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(searchInput)},91&limit=1&appid=${apiKey}`;
      const response = await fetch(geocodeURL);
  
      if (!response.ok) {
        console.log("Bad response! ", response.status);
        return null;
      }
  
      const data = await response.json();
      if (data.length === 0) {
        weatherDataSection.innerHTML = `
          <div>
            <h2>Invalid Input: "${searchInput}"</h2>
            <p>Please try again with a valid <u>city name</u>.</p>
          </div>
        `;
        return null;
      } else {
        return data[0];
      }
    }
  
    // Get weather data
    async function getWeatherData(lon, lat) {
      const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;
      const response = await fetch(weatherURL);
  
      if (!response.ok) {
        console.log("Bad response! ", response.status);
        return;
      }
  
      const data = await response.json();
  
      weatherDataSection.innerHTML = `
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}.png" 
             alt="${data.weather[0].description}" width="100" />
        <div>
          <h2>${data.name}</h2>
          <p><strong>Temperature:</strong> ${Math.round(data.main.temp - 273.15)}°C</p>
          <p><strong>Description:</strong> ${data.weather[0].description}</p>
        </div>
      `;
  
      document.getElementById("search").value = "";
    }
  
    // Run both functions
    const geocodeData = await getLonAndLat();
    if (geocodeData) {
      await getWeatherData(geocodeData.lon, geocodeData.lat);
    }
  }
  