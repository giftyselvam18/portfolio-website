// ===============================
// Smooth Scrolling
// ===============================

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(link => {

    link.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});


// ===============================
// Sticky Navbar Shadow
// ===============================

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";

    }

    else {

        header.style.boxShadow = "none";

    }

});


// ===============================
// Scroll To Top Button
// ===============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "30px";
topBtn.style.right = "30px";
topBtn.style.padding = "12px 18px";
topBtn.style.fontSize = "20px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.background = "#2563eb";
topBtn.style.color = "white";

window.addEventListener("scroll", function () {

    if (window.pageYOffset > 300) {

        topBtn.style.display = "block";

    }

    else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ===============================
// Typing Effect
// ===============================

const text = "Full Stack Java Developer";

const typingElement = document.querySelector(".home-text h2");

let index = 0;

function typeEffect() {

    if (index < text.length) {

        typingElement.textContent += text.charAt(index);

        index++;

        setTimeout(typeEffect, 100);

    }

}

typingElement.textContent = "";

typeEffect();


// ===============================
// Contact Form Validation
// ===============================

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const inputs = form.querySelectorAll("input, textarea");

    let valid = true;

    inputs.forEach(input => {

        if(input.value.trim() === ""){

            valid = false;

            input.style.border = "2px solid red";

        }

        else{

            input.style.border = "2px solid green";

        }

    });

    if(valid){

        alert("Message Sent Successfully!");

        form.reset();

    }

});


// ===============================
// Fade In Animation
// ===============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

}, {

    threshold: 0.2

});

sections.forEach(section => {

    section.style.opacity = "0";

    section.style.transform = "translateY(50px)";

    section.style.transition = "all 0.8s ease";

    observer.observe(section);

});


// ===============================
// Dark Mode
// ===============================

const darkButton = document.createElement("button");

darkButton.innerHTML = "🌙";

darkButton.style.position = "fixed";

darkButton.style.top = "100px";

darkButton.style.right = "30px";

darkButton.style.padding = "10px";

darkButton.style.border = "none";

darkButton.style.cursor = "pointer";

darkButton.style.borderRadius = "50%";

document.body.appendChild(darkButton);

let dark = false;

darkButton.addEventListener("click", function(){

    if(!dark){

        document.body.style.background = "#111827";

        document.body.style.color = "white";

        darkButton.innerHTML = "☀️";

        dark = true;

    }

    else{

        document.body.style.background = "#f5f7fa";

        document.body.style.color = "#333";

        darkButton.innerHTML = "🌙";

        dark = false;

    }

});


// ===============================
// Project Card Hover
// ===============================

const cards = document.querySelectorAll(".project-card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="scale(1.05)";

        card.style.transition="0.3s";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="scale(1)";

    });

});


// ===============================
// Skill Card Animation
// ===============================

const skillCards=document.querySelectorAll(".skill-card");

skillCards.forEach(skill=>{

    skill.addEventListener("mouseenter",()=>{

        skill.style.transform="rotate(2deg) scale(1.05)";

    });

    skill.addEventListener("mouseleave",()=>{

        skill.style.transform="rotate(0deg) scale(1)";

    });

});


// ===============================
// Footer Year
// ===============================

const copyright=document.querySelector(".copyright p");

if(copyright){

    copyright.innerHTML="© "+new Date().getFullYear()+" Gifty Selvam. All Rights Reserved.";

}