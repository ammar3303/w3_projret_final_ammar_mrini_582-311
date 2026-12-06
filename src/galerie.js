import PhotoSwipeLightbox from "photoswipe/lightbox"
import PhotoSwipe from "photoswipe"
import "photoswipe/style.css"

if (document.querySelector("#galerie")) {
  const lightbox = new PhotoSwipeLightbox({
    gallery: "#galerie",     
    children: "a",           
    pswpModule: PhotoSwipe,  
  })

  lightbox.init()
}