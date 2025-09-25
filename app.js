const inputBox = document.querySelector(".input-box");
const searchBtn = document.querySelector("#searchBtn");
const weather_image = document.querySelector(".weather-image");
const temperature = document.querySelector(".temperature");
const description = document.querySelector(".description");
const humidity = document.querySelector("#humidity");
const wind_speed = document.querySelector("#wind-speed");

async function checkWeather(city){
    const api_key = "5a4cb158c868896bb733a18f394421ea";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;
    let respose = await fetch(url);
    let data = await respose.json();

    console.log(data);
    temperature.innerHTML = `${Math.round(data.main.temp-273.15)}°C`;
    description.innerHTML = `${data.weather[0].description}`;
    humidity.innerHTML = `${data.main.humidity}%`;
    wind_speed.innerHTML = `${data.wind.speed}km/h`;

    switch(data.weather[0].main){
        case 'Clouds':
            weather_image.src = "cloud.png";
            break;
        case 'Clear':
            weather_image.src = "clear.png";
            break;
        case 'Rain':
            weather_image.src = "rain.png";
            break;
        case 'Mist':
            weather_image.src = "mist.png";
            break;
        case 'Snow':
            weather_image.src = "snow.png";
            break;
    }
        
}

searchBtn.addEventListener("click",()=>{
    checkWeather(inputBox.value);
})