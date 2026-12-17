import barba from "@barba/core";
import { transitionEntree, transitionSortie } from "./gsap.js";

// Le header reste en place pendant la navigation : on y déplace l'indicateur de page active.
function activerLien(page) {
  document.querySelectorAll("[data-page]").forEach((lien) => {
    const actif = lien.dataset.page === page;
    lien.classList.toggle("menu-active", actif);
    if (actif) {
      lien.setAttribute("aria-current", "page");
    } else {
      lien.removeAttribute("aria-current");
    }
  });
  document.querySelector("#menu-mobile").open = false;
}

// Les deux fonctions viennent de main.js.
export function initBarba(initPage, quitterPage) {
  barba.init({
    transitions: [
      {
        leave(data) {
          return transitionSortie(data.current.container);
        },

        enter(data) {
          quitterPage();
          data.current.container.remove(); // Sinon l'ancienne page pousse la nouvelle vers le bas
          window.scrollTo(0, 0);
          activerLien(data.next.namespace);
          initPage();
          return transitionEntree(data.next.container);
        },
      },
    ],
  });
}
