window.onscroll = function(){

  let scrollTop =
  document.documentElement.scrollTop;

  let height =
  document.documentElement.scrollHeight -
  document.documentElement.clientHeight;

  let scrolled =
  (scrollTop / height) * 100;

  document.getElementById(
    "progress-bar"
  ).style.width = scrolled + "%";
};

const counters =
document.querySelectorAll('.counter');

counters.forEach(counter => {

  counter.innerText = '0';

  const updateCounter = () => {

    const target =
    +counter.getAttribute('data-target');

    const current =
    +counter.innerText;

    const increment = target / 200;

    if(current < target){

      counter.innerText =
      `${Math.ceil(current + increment)}`;

      setTimeout(updateCounter, 10);

    }else{

      counter.innerText = target;
    }
  };

  updateCounter();
});

const text =
"Building sustainable development, infrastructure, opportunity, and transformation for future generations.";

let index = 0;

function typeText(){

  if(index < text.length){

    document.querySelector(
      ".typing-text"
    ).innerHTML += text.charAt(index);

    index++;

    setTimeout(typeText, 40);
  }
}

typeText();
window.addEventListener("load", () => {

  const loader =
  document.getElementById("loader");

  loader.style.opacity = "0";

  setTimeout(() => {

    loader.style.display = "none";

  },1000);

});
const menuToggle =
document.querySelector(".menu-toggle");

const navMenu =
document.querySelector("nav ul");

menuToggle.addEventListener("click", () => {

  navMenu.classList.toggle("active");

});

const glow =
document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

  glow.style.left = e.clientX + "px";

  glow.style.top = e.clientY + "px";

});