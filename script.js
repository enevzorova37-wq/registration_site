const params = new URLSearchParams(window.location.search);
const username = params.get("username"); 
const email = params.get("email"); 
const age = params.get("age"); 
const direct = params.get("direct");
const lang = params.get("lang"); 
const mm = params.get("mm");
const form = params.get("form");

document.getElementById("username").textContent = "Имя: " + username;
document.getElementById("email").textContent = "Почта: " + email;
document.getElementById("age").textContent = "Возраст: " + age;
document.getElementById("direct").textContent = "Направление: " + direct;
document.getElementById("lang").textContent = "Язык: " + lang;
document.getElementById("mm").textContent = "Сообщение: " + mm;
document.getElementById("form").textContent = "Формат: " + form;

