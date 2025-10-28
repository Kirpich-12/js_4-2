const url = 'https://gist.githubuserco+ntent.com/Miserlou/c5cd8364bf9b2420bb29/raw/2bf258763cdddd704f8ffd3ea9a3e81d25e2c6f6/cities.json'
let empty = []

fetch(url)
.then(response => response.json())
.then(data => empty.push(data))
.catch(error => console.log(error))

const city = document.getElementById('city');
const city_div = document.getElementById('city-div');

city.addEventListener("input", function() {
    const inputValue = this.value;
    const newList = empty.filter(place => place.city.toLowerCase().startWith(value));
    city_div.innerHTML = newList
    .map(place => `<div> ${place.city}$, ${place.state} </div>$`).join('')

});