// console.log("Welcome to javascript");

// console.log(document);

const placeUl = document.querySelector("#places-container ul");
console.log(placeUl)

const span = document.createElement("span");
// console.log(span);
const para = document.createElement("p");
// console.log(para);

const li = document.createElement("li")
li.innerText = "I want to go Sylhet";


placeUl.appendChild(li);
console.log(li);

const li2 = document.createElement("li");
li2.innerText = " Go to Cox's Bazar"

placeUl.appendChild(li2)
console.log(li2);