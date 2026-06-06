// console.log(document);

// selectors
//1. tegName
//2. byID
//3. ByClassName
//4. querySelector
//5. querySelectorAll

// ---------------- tegname ----------------
// const h1El = document.getElementsByTagName("h1");
// h1El[0].textContent = "<i>Akbar</i>";
// h1El[1].innerHTML = "<i>Hudayor</i>";
// Array.from(h1El).forEach((item) => console.log(item));

// ---------------- By ID ----------------
// const titleEl = document.getElementById("title1");
// console.log(titleEl);

// ---------------- By Class ----------------
// const headingEl = document.getElementsByClassName("heading");
// console.log(headingEl);

// ---------------- Query Selector ----------------
// const h1El = document.querySelector("h1");
// const h1El = document.querySelectorAll("h1");
// h1El.forEach((item) => console.log(item));

// const headingEl = document.querySelector(".heading");
// const headingEl = document.querySelector("#title1");
// console.log(headingEl);

// ---------------- Attributes ----------------

// 1. getAttribute
const titleEl = document.querySelector("#title");

 // console.log(titleEl.getAttribute("class"));

// 2. setAttribute
// titleEl.setAttribute("class", "heading");
// console.log(titleEl.getAttribute("class"));

// 3. removeAttribute
// titleEl.removeAttribute("class");

titleEl.setAttribute("class", "heading");