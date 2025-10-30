const inputval = document.querySelector('#cityinput');
const btn = document.querySelector('#add');
const city = document.querySelector('#cityoutput');
const description = document.querySelector('#description');
const temp = document.querySelector('#temp');
const wind = document.querySelector('#wind');

const apik = "3045dd712ffe6e702e3245525ac7fa38"; // Your API key

function convertion(val) {
  return (val - 273.15).toFixed(2); // Kelvin to Celsius
}

btn.addEventListener('click', function () {
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${inputval.value}&appid=${apik}`)
    .then(res => res.json())
    .then(data => {
      const nameval = data.name;
      const descripVal = data.weather[0].description;
      const tempVal = data.main.temp;
      const wndspd = data.wind.speed;

      city.innerHTML = `City: ${nameval}`;
      temp.innerHTML = `Temperature: ${convertion(tempVal)} °C`;
      description.innerHTML = `Conditions: ${descripVal}`;
      wind.innerHTML = `Wind Speed: ${wndspd} km/h`;
    })
    .catch(err => {
      alert("You entered an invalid city name.");
      city.innerHTML = '';
      temp.innerHTML = '';
      description.innerHTML = '';
      wind.innerHTML = '';
    });
});