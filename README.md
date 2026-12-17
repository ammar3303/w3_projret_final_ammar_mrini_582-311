j’ai utilisé l’AI pour le code suivant 
// Relance la vidéo du hero : après une transition Barba, « autoplay » ne suffit pas.
function initVideo() {
  const video = document.querySelector("#video");
  if (!video) return;

  video.muted = true;
  video.play().catch(() => {});
}
