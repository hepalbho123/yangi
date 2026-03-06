let randomNumber = document.querySelector("h2");

let btnName = document.querySelector(".name");

let names = ["Muxamadali👨‍💻","Asad🧑","Totoy👨‍💻","Rizo🧑","Xusi🧑","Siroj🧑","Isfandiyor👨‍💻","Umar👨‍💻"];

btnName.addEventListener("click", function () {

  randomNumber.textContent = names[Math.floor(Math.random() * 7)];

});