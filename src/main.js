import "./style.css";
import "./contact.js";
import "./galerie.js";
import "./barba.js";
import { gsapAnimations } from "./gsap.js";

gsapAnimations();
const video = document.querySelector("#video");
const musique = document.querySelector("#musique");
const btnLecture = document.querySelector("#btn-lecture");

musique.volume = 0.4;

btnLecture.addEventListener("click", () => {
  if (musique.paused) {
    musique.play();
    btnLecture.innerHTML = '<span class="icon-pause"></span>';
  } else {
    musique.pause();
    btnLecture.innerHTML = '<span class="icon-play"></span>';
  }
});

if (video) {
  video.addEventListener("click", () => {
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  });
}

const interrupteur = document.querySelector(".theme-controller");

if (localStorage.getItem("theme") === "luxury") {
  interrupteur.checked = true;
}
interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem("theme", "luxury");
  } else {
    localStorage.setItem("theme", "epoque1900");
  }
});
