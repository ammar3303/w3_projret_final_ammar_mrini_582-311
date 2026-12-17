import PhotoSwipeLightbox from "photoswipe/lightbox";
import PhotoSwipe from "photoswipe";
import "photoswipe/style.css";

let lightbox = null;

export function initGalerie() {
  if (!document.querySelector("#galerie")) return;

  lightbox = new PhotoSwipeLightbox({
    gallery: "#galerie",
    children: "a",
    pswpModule: PhotoSwipe,
    closeTitle: "Fermer",
    zoomTitle: "Zoomer",
    arrowPrevTitle: "Précédent",
    arrowNextTitle: "Suivant",
    errorMsg: "L'image n'a pas pu être chargée.",
  });
  lightbox.init();
}

export function detruireGalerie() {
  lightbox?.destroy();
  lightbox = null;
}
