async function getWeather() {
  const city = document.getElementById("city").value;
  const resultDiv = document.getElementById("result");
  const body = document.body;

  if (city === "") {
    resultDiv.innerHTML = "<p class='text-danger'>Please enter a city name!</p>";
    return;
  }

  const apiKey = "94cc313988d9b585388947eadf8f0e1b"; // 🔹 Replace with your actual key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    const weatherCondition = data.weather[0].main.toLowerCase();
    const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    // 🌈 Change background color based on weather
    if (weatherCondition.includes("clear")) {
      body.style.background = "linear-gradient(to right, #fceabb, #f8b500)";
    } else if (weatherCondition.includes("cloud")) {
      body.style.background = "linear-gradient(to right, #bdc3c7, #2c3e50)";
    } else if (weatherCondition.includes("rain")) {
      body.style.background = "linear-gradient(to right, #4facfe, #00f2fe)";
    } else if (weatherCondition.includes("snow")) {
      body.style.background = "linear-gradient(to right, #e0eafc, #cfdef3)";
    } else if (weatherCondition.includes("thunder")) {
      body.style.background = "linear-gradient(to right, #283048, #859398)";
    } else {
      body.style.background = "linear-gradient(to right, #74ebd5, #ACB6E5)";
    }

    // 🌤️ Weather Info Display
    const weather = `
      <h4>${data.name}, ${data.sys.country}</h4>
      <img src="${icon}" alt="Weather Icon">
      <h5>${data.weather[0].main}</h5>
      <h2>${data.main.temp}°C</h2>
      <p>Humidity: ${data.main.humidity}%</p>
      <p>Wind Speed: ${data.wind.speed} m/s</p>
    `;

    resultDiv.innerHTML = weather;
  } 
  catch (error) {
    console.log(error);
    resultDiv.innerHTML = "<p class='text-danger'>City not found or API issue. Try again.</p>";
    body.style.background = "linear-gradient(to right, #74ebd5, #ACB6E5)";
  }
}
