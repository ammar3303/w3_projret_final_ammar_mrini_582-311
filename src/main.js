import "./style.css";
import { gsapAnimations } from "./gsap.js";

gsapAnimations();

const btnLecture = document.querySelector("#btn-lecture");

btnLecture.addEventListener("click", () => {
  if (video.paused) {
    video.play();
    musique.play();
    btnLecture.innerHTML = '<span class="icon-pause"></span>';
  } else {
    video.pause();
    musique.pause();
    btnLecture.innerHTML = '<span class="icon-play"></span>';
  }
});
