// maintitle=document.getElementById("mainTitle");
// maintitle.innerHTML="welcome to practice";
// section=document.getElementById("section1");
// section3.style.background="yellow";
// card=document.getElementsByClassName("card")
// for(cards of card){
//     cards.style.background="cyan"
// }
// // // let section3=document.getElementsById("section3")
// // zzzz=document.section3.getElementById("myList")
// // for(lis of li){
// //     lis.style.color="black"
// // }


// p1=document.querySelector("#section1").querySelector("p")
// p1.style.fontWeight="bold"


// list=document.querySelector("#myList").querySelectorAll("li")
// for(li of list){
//     li.style.border="2px solid black" 
// }




/*
   SECTION A – SELECTING ELEMENTS*/

// 1
document.getElementById("mainTitle").textContent =
  "Welcome to the DOM Laboratory";
  
// 2
const infoTexts = document.getElementsByClassName("info");
for (let i = 0; i < infoTexts.length; i++) {
  infoTexts[i].style.color = "red";
}

// 3
const section1 = document.getElementById("section1");
const pTags = section1.getElementsByTagName("p");
for (let p of pTags) {
  p.style.backgroundColor = "lightblue";
}

// 4
section1.querySelector("p").style.fontWeight = "bold";

// 5
const listItems = document.querySelectorAll("#myList li");
listItems.forEach(li => {
  li.style.border = "1px solid black";
});

// 6
document.querySelector("#myLink").textContent = "Visit Google";

// 7
document.querySelector(".card").style.background = "orange";

// 8
document.querySelectorAll(".info")[1].style.fontSize = "20px";

// 9
const divs = document.getElementsByTagName("div");
for (let d of divs) {
  d.classList.add("highlight");
}

// 10
document.querySelector("#output h2").textContent =
  "DOM Output Area";


/* 
   SECTION B – CONTENT & STYLES */

// 11
document.getElementById("p1").textContent =
  "This text was updated using textContent()";

// 12
document.getElementById("section2").innerHTML =
  '<a href="#">New Dynamic Link</a>';

// 13
const link = document.getElementById("myLink");
if (link) {
  console.log(link.getAttribute("href"));
}

// 14
if (link) {
  link.setAttribute("href", "https://example.com");
}

// 15
section1.style.background = "green";
document.getElementById("section3").style.color = "blue";

// 16
section1.classList.add("highlight");

// 17
section1.classList.remove("highlight");


/* 
   SECTION C – CREATING ELEMENTS */

// 18
const output = document.getElementById("output");
const newP = document.createElement("p");
newP.textContent = "New Paragraph Created!";
output.appendChild(newP);

// 19
const newLi = document.createElement("li");
newLi.textContent = "Item D";
document.getElementById("myList").appendChild(newLi);

// 20
const newDiv = document.createElement("div");
newDiv.className = "card";
newDiv.textContent = "Dynamically Added Box";
document.body.appendChild(newDiv);

// 21
const itemX = document.createElement("li");
itemX.textContent = "Item X";
const itemB = document.querySelector("#myList li:nth-child(2)");
document.getElementById("myList").insertBefore(itemX, itemB);

// 22
const newPara = document.createElement("p");
newPara.textContent = "Inserted Paragraph";
section1.insertBefore(newPara, section1.firstChild);

// 23
const alertBtn = document.createElement("button");
alertBtn.textContent = "Alert";
alertBtn.onclick = () => alert("Hello!");
document.getElementById("section4").appendChild(alertBtn);

// 24
output.innerHTML += "<h2>Extra Output</h2>";

// 25
const p1 = document.getElementById("p1");
const cloneP = p1.cloneNode(true);
document.getElementById("section3").appendChild(cloneP);



//    SECTION D – REMOVING & REPLACING
   

// 26
const list = document.getElementById("myList");
list.firstElementChild.remove();

// 27
document.getElementById("section4").remove();

// 28
list.lastElementChild.remove();

// 29
const msg = document.getElementById("btnMsg");
if (msg) msg.remove();

// 30
const replaceLi = document.createElement("li");
replaceLi.textContent = "Replaced Item";
list.replaceChild(replaceLi, list.children[1]);

// 31
const newH1 = document.createElement("h1");
newH1.textContent = "DOM Mastery in Progress";
const oldH1 = document.getElementById("mainTitle");
oldH1.replaceWith(newH1);

// 32
document.querySelectorAll(".info").forEach(info => {
  const p = document.createElement("p");
  p.textContent = "Replaced Info Paragraph";
  info.replaceWith(p);
});

// 33
const section2 = document.getElementById("section2");
const btn = document.createElement("button");
btn.textContent = "Click Here";
section2.innerHTML = "";
section2.appendChild(btn);

// 34
const newH2 = document.createElement("h2");
newH2.textContent = "Replaced Output Heading";
output.replaceChild(newH2, output.querySelector("h2"));
