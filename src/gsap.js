import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import barba from "@barba/core";

gsap.registerPlugin(ScrollTrigger);

let mm = null;
let hooksAjoutes = false;

function arreter() {
  mm?.revert();
  mm = null;
}

function demarrer() {
  arreter();

  // S'il y a deux conteneurs pendant une transition Barba, on prend le dernier (le nouveau).
  const page = [...document.querySelectorAll("#page-jeu")].at(-1);
  if (!page) return;

  mm = gsap.matchMedia();

  // Aucune animation si le visiteur a demandé de réduire les mouvements.
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const $ = (selecteur) => page.querySelectorAll(selecteur);

    // 1. Titres et textes : apparition en montant
    $('[data-anim="titre"], [data-anim="texte"]').forEach((el) => {
      gsap.from(el, {
        y: 40,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    });

    // 2. Cartes : l'une après l'autre
    $('[data-anim="cartes"]').forEach((groupe) => {
      gsap.from(groupe.children, {
        y: 60,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: { trigger: groupe, start: "top 80%" },
      });
    });

    // 3. Parcours : la ligne se trace avec le défilement
    $("#zones hr").forEach((ligne) => {
      gsap.from(ligne, {
        scaleY: 0,
        transformOrigin: "top center",
        ease: "none",
        scrollTrigger: {
          trigger: ligne,
          start: "top 70%",
          end: "bottom 60%",
          scrub: true,
        },
      });
    });

    // Chaque zone glisse depuis son côté, puis son numéro apparaît
    $("#zones li").forEach((li) => {
      const zone = li.querySelector(".zone");
      const depuis = zone.classList.contains("timeline-start") ? -80 : 80;
      gsap
        .timeline({ scrollTrigger: { trigger: li, start: "top 75%" } })
        .from(li.querySelector(".badge"), {
          scale: 0,
          duration: 0.4,
          ease: "back.out(2)",
        })
        .from(
          zone,
          { x: depuis, autoAlpha: 0, duration: 0.8, ease: "power3.out" },
          "<0.1",
        );
    });

    // 4. Contrôles : les lignes arrivent, puis les touches « s'enfoncent »
    gsap
      .timeline({
        scrollTrigger: {
          trigger: page.querySelector("#table-controles"),
          start: "top 75%",
        },
      })
      .from($("#table-controles tbody tr"), {
        autoAlpha: 0,
        y: 20,
        duration: 0.4,
        stagger: 0.06,
      })
      .from(
        $("#table-controles .kbd"),
        { scale: 0.6, duration: 0.4, stagger: 0.015, ease: "back.out(3)" },
        "<0.2",
      );
  });

  // Les images « lazy » de la galerie changent la hauteur de la page : on recalcule.
  document.querySelectorAll("#galerie img").forEach((img) => {
    if (!img.complete)
      img.addEventListener("load", () => ScrollTrigger.refresh(), {
        once: true,
      });
  });
  ScrollTrigger.refresh();
}

// À appeler dans main.js
export function gsapAnimations() {
  demarrer();

  // Les hooks Barba ne sont ajoutés qu'une fois, même si la fonction est rappelée.
  if (hooksAjoutes) return;
  hooksAjoutes = true;
  barba.hooks.afterLeave(arreter);
  barba.hooks.after(demarrer);
}
