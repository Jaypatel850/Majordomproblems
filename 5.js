let api = "f3ea66c9d37147f589f132200253012"
let city = 'Surat';
let date = document.getElementById('Date');
var deg = document.getElementById('deg');
var precipitation = document.getElementById('precipitation');
var humidity = document.getElementById('humidity');
var wind = document.getElementById('wind');
var weatherinfo = document.getElementById('weatherinfo');
var weatherdesc = document.getElementById('weatherdesc');
async function apiweather() {
    let weather = await fetch(`http://api.weatherapi.com/v1/current.json?key=${api}&q=${city}`)
    let data = await weather.json();
    console.log(data);
    deg.innerHTML = `${data.current.temp_c}&deg;C`;
    precipitation.innerHTML = `Precipitation: ${data.current.precip_mm} mm`;
    humidity.innerHTML = `Humidity: ${data.current.humidity}%`;
    wind.innerHTML = `Wind: ${data.current.wind_kph} kph`;
    weatherdesc.innerHTML = `${data.current.condition.text}`;
};
apiweather();
let day = document.getElementById('Day');

setInterval(() => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const now = new Date();
    var hrs = now.getHours();
    var mins = now.getMinutes();
    var sec = now.getSeconds();
    const dayName = days[now.getDay()];
    day.innerHTML = `${dayName} , ${hrs}:${mins}:${sec}`;
    if (hrs>12){
        day.innerHTML = `${dayName} , ${hrs-12}:${mins}:${sec} PM`;
    }
    else{
        day.innerHTML = `${dayName} , ${hrs}:${mins}:${sec} AM`;
    }
}, 1000);
setInterval(() => {
    date.innerHTML = getdate();
}, 1000);
function getdate(){
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const now = new Date();
    const year = now.getFullYear();
    const monthName = months[now.getMonth()];
    const date = now.getDate();
    return `${monthName} ${date}, ${year}`;
}
