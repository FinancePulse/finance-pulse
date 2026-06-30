// Finance Pulse

// Demo Data (Later we'll connect live APIs)

document.getElementById("goldPrice").innerHTML = "$3,320.45";

document.getElementById("silverPrice").innerHTML = "$38.15";

document.getElementById("btcPrice").innerHTML = "$109,540";

document.getElementById("eurusd").innerHTML = "1.1712";


// Hero Button

const btn = document.querySelector(".btn");

btn.addEventListener("click", function(){

window.scrollTo({

top:600,

behavior:"smooth"

});

});


// Card Hover Animation

const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-10px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});