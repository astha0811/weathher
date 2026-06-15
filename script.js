const apiKey = 'e6885daa8bmsh4c872db2a26011bp13bafajsnb3f888d4441c';
const host = 'weatherly1.p.rapidapi.com';
const kelvinToCelsius = (k) => (k - 273.15).toFixed(2);

function showHome() {
  document.getElementById("home-screen").style.display = "flex";
  document.getElementById("weather-section").style.display = "none";
}

function showWeather() {
  document.getElementById("home-screen").style.display = "none";
  document.getElementById("weather-section").style.display = "block";
}

async function fetchWeather(city = 'Delhi') {
  const url = `https://${host}/weather?city=${encodeURIComponent(city)}`;
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': apiKey,
      'x-rapidapi-host': host
    }
  };

  try {
    const response = await fetch(url, options);
    const data = await response.json();

    if (!data || !data.temperature) throw new Error("Invalid data");

    document.getElementById("city-title").textContent = `Weather for ${data.city} 🌍`;
    document.getElementById("temp").textContent = kelvinToCelsius(data.temperature);
    document.getElementById("humidity").textContent = data.humidity;
    document.getElementById("weather").textContent = data.weather;
    document.getElementById("wind_speed").textContent = data.wind_speed;

    showWeather();
  } catch (err) {
    console.error(err);
    alert("❌ City not found or API error.");
  }
}

// Events
document.getElementById("search-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const city = document.getElementById("city-input").value.trim();
  if (city) fetchWeather(city);
});

document.querySelectorAll(".home-link").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    showHome();
  });
});

document.querySelector(".show-weather-btn").addEventListener("click", () => {
  fetchWeather("Delhi");
});

document.querySelectorAll(".city-option").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const city = e.target.textContent.trim();
    fetchWeather(city);
  });
});

// Theme switch
document.getElementById("themeToggle").addEventListener("change", function () {
  const isDark = this.checked;
  document.body.className = isDark ? 'dark' : 'light';
});
