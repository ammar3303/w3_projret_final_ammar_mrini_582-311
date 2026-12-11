import "./style.css";
import "./contact.js";
import "./galerie.js";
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

video.addEventListener("click", () => {
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
});
