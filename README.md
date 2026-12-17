j’ai utilisé l’AI pour le code suivant 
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
