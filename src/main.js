import "./style.css";
import { initBarba } from "./barba.js";
import { initContact } from "./contact.js";
import { initGalerie, detruireGalerie } from "./galerie.js";
import { gsapAnimations, arreterAnimations } from "./gsap.js";

const musique = document.querySelector("#musique");
const btnLecture = document.querySelector("#btn-lecture");
const iconeLecture = btnLecture.querySelector("span");

musique.volume = 0.4;

btnLecture.addEventListener("click", () => {
  if (musique.paused) {
    musique.play().catch(() => {});
  } else {
    musique.pause();
  }
});

// L'icône suit l'état réel de la musique.
musique.addEventListener("play", () => {
  iconeLecture.className = "icon-pause";
  btnLecture.ariaLabel = "Couper la musique";
});
musique.addEventListener("pause", () => {
  iconeLecture.className = "icon-play";
  btnLecture.ariaLabel = "Activer la musique";
});
//Thème clair / sombre  Case cochée = thème clair (epoque1900), décochée = thème sombre (luxury).
const interrupteur = document.querySelector(".theme-controller");

interrupteur.checked = localStorage.getItem("theme") === "epoque1900";

interrupteur.addEventListener("change", () => {
  localStorage.setItem("theme", interrupteur.checked ? "epoque1900" : "luxury");
});

// Relance la vidéo du hero : après une transition Barba, « autoplay » ne suffit pas.
function initVideo() {
  const video = document.querySelector("#video");
  if (!video) return;

  video.muted = true;
  video.play().catch(() => {});
}

// Démarre tout ce qui dépend du contenu de <main> après chaque transition avec Barba.
function initPage() {
  initVideo();
  initContact();
  initGalerie();
  gsapAnimations();
}

// Nettoie l'ancienne page avant d'afficher la nouvelle.
function quitterPage() {
  detruireGalerie();
  arreterAnimations();
}

initPage();
initBarba(initPage, quitterPage);
