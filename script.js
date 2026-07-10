// Typing Animation

const text =
"Future IoT Engineer | AI Enthusiast | Python Developer";

let index = 0;

function typeText() {

if(index < text.length){

document.getElementById("typing-text").innerHTML +=
text.charAt(index);

index++;

setTimeout(typeText,100);

}

}

window.onload = typeText;


// Dark Mode

const darkBtn =
document.getElementById("darkModeBtn");

darkBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});


// Contact Form

document
.getElementById("contactForm")
.addEventListener("submit",(e)=>{

e.preventDefault();

alert(
"Thank you! Your message has been received."
);

});


// Scroll Animation

const reveals =
document.querySelectorAll(
".section,.project-card,.timeline-item"
);

function revealElements(){

for(let i=0;i<reveals.length;i++){

let windowHeight =
window.innerHeight;

let revealTop =
reveals[i]
.getBoundingClientRect()
.top;

let revealPoint = 100;

if(revealTop < windowHeight - revealPoint){

reveals[i]
.classList
.add("active");

}

}

}

reveals.forEach(element=>{

element.classList.add("reveal");

});

window.addEventListener(
"scroll",
revealElements
);

revealElements();


// Navbar Active Link

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(
".nav-links a"
);

window.addEventListener("scroll",()=>{

let current = "";

sections.forEach(section=>{

const sectionTop =
section.offsetTop;

if(pageYOffset >= sectionTop - 150){

current =
section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(
link.getAttribute("href") ===
"#" + current
){

link.classList.add("active");

}

});

});


// Smooth Scroll Enhancement

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{

anchor.addEventListener(
"click",
function(e){

e.preventDefault();

document
.querySelector(
this.getAttribute("href")
)
.scrollIntoView({
behavior:"smooth"
});

});

});