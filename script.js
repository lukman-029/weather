async function getWeather() {
    const city = document.getElementById('city').value;
    const errorMsg = document.getElementById('error-message');
    const loading = document.getElementById ('loadng');
    const weather_Container = document.querySelector(.weather-weather_Container)