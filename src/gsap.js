import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

const MOUVEMENT_PERMIS = "(prefers-reduced-motion: no-preference)";

let mm = null;
let coupDePelle = null;

//Transitions entre les pages (utilisées par barba.js)
export function transitionSortie(conteneur) {
  return gsap.to(conteneur, { opacity: 0, duration: 0.4 });
}

export function transitionEntree(conteneur) {
  return gsap.from(conteneur, {
    opacity: 0,
    duration: 0.4,
    clearProps: "opacity",
  });
}

// Accueil : timeline du hero, titre découpé avec SplitText
function animerHero(page) {
  const titre = page.querySelector("#hero-titre");
  if (!titre) return;

  const suite = page.querySelectorAll("#hero-texte, #hero-bouton");
  gsap.set([titre, suite], { autoAlpha: 0 });

  SplitText.create(titre, {
    type: "words,chars",
    autoSplit: true, // il Attend que la police soit chargée
    onSplit(split) {
      return gsap
        .timeline({ delay: 0.3, defaults: { ease: "power3.out" } })
        .set(titre, { autoAlpha: 1 })
        .from(split.chars, {
          y: 60,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.03,
        })
        .fromTo(
          suite,
          { y: 30, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.2 },
          "-=0.4",
        );
    },
  });
}

//Toutes les pages : titres, textes et cartes au défilement.
function animerContenu(page) {
  page
    .querySelectorAll('[data-anim="titre"], [data-anim="texte"]')
    .forEach((el) => {
      gsap.from(el, {
        y: 40,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    });

  page.querySelectorAll('[data-anim="cartes"]').forEach((groupe) => {
    gsap.from(groupe.children, {
      y: 60,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power2.out",
      scrollTrigger: { trigger: groupe, start: "top 80%" },
    });
  });
}

// Le jeu : animation SVG de la pelle.
function creuser(auContact) {
  const pelle = document.querySelector("#pelle");
  const terre = document.querySelectorAll("#terre circle");

  if (!window.matchMedia(MOUVEMENT_PERMIS).matches) {
    auContact?.();
    return;
  }

  coupDePelle?.revert();
  coupDePelle = gsap
    .timeline()
    .to(pelle, {
      x: 3,
      y: -3,
      rotation: 8,
      svgOrigin: "2 22",
      duration: 0.35,
      ease: "power2.out",
    })
    .to(pelle, { x: -1, y: 1, rotation: 0, duration: 0.15, ease: "power3.in" })
    .call(() => auContact?.())
    .to(pelle, { rotation: 18, duration: 0.3, ease: "power2.inOut" }, "+=0.08")
    .addLabel("projection", "-=0.15")
    .set(terre, { opacity: 1 }, "projection")
    .to(
      terre,
      { x: "random(-9, 3)", duration: 0.8, ease: "none" },
      "projection",
    )
    .to(
      terre,
      { y: "random(-9, -4)", duration: 0.35, ease: "power2.out" },
      "projection",
    )
    .to(terre, { y: 2, duration: 0.45, ease: "power2.in" }, "projection+=0.35")
    .to(terre, { opacity: 0, duration: 0.2 }, "projection+=0.65")
    .to(
      pelle,
      { x: 0, y: 0, rotation: 0, duration: 0.6, ease: "back.out(1.6)" },
      "projection+=0.35",
    );
}

// Au clic, le son s'active.
function initPelle(page) {
  const bouton = page.querySelector("#btn-pelle");
  const son = page.querySelector("#son-pelle");
  if (!bouton || !son) return;

  son.volume = 0.7;
  bouton.addEventListener("click", () => {
    creuser(() => {
      son.currentTime = 0;
      son.play().catch(() => {});
    });
  });
}

// La pelle se dessine au défilement, puis donne un premier coup.
function animerPelle(page) {
  const bouton = page.querySelector("#btn-pelle");
  if (!bouton) return;

  gsap.from(bouton.querySelectorAll("#pelle path"), {
    drawSVG: "0%",
    duration: 1,
    stagger: 0.25,
    ease: "power2.inOut",
    scrollTrigger: { trigger: bouton, start: "top 75%" },
    onComplete: () => creuser(),
  });
}

// Le parcours du joueur, la ligne se trace avec le défilement
function animerParcours(page) {
  page.querySelectorAll("#zones hr").forEach((ligne) => {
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

  // Chaque numéro apparaît, puis sa zone glisse depuis son côté
  page.querySelectorAll("#zones li").forEach((li) => {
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
}

// Les lignes arrivent, puis les touches « s'enfoncent »
function animerControles(page) {
  const tableau = page.querySelector("#table-controles");
  if (!tableau) return;

  // Les lignes arrivent, puis les touches « s'enfoncent »
  gsap
    .timeline({ scrollTrigger: { trigger: tableau, start: "top 75%" } })
    .from(tableau.querySelectorAll("tbody tr"), {
      autoAlpha: 0,
      y: 20,
      duration: 0.4,
      stagger: 0.06,
    })
    .from(
      tableau.querySelectorAll(".kbd"),
      { scale: 0.6, duration: 0.4, stagger: 0.015, ease: "back.out(3)" },
      "<0.2",
    );
}

// ---------- Démarrage et arrêt ----------
export function arreterAnimations() {
  coupDePelle?.kill();
  coupDePelle = null;
  mm?.revert();
  mm = null;
}

export function gsapAnimations() {
  arreterAnimations();

  const page = document.querySelector("main");
  initPelle(page);

  mm = gsap.matchMedia();

  // Aucune animation si le visiteur a demandé de réduire les mouvements.
  mm.add(MOUVEMENT_PERMIS, () => {
    animerHero(page);
    animerContenu(page);
    animerPelle(page);
    animerParcours(page);
    animerControles(page);
  });

  // Les images « lazy » changent la hauteur de la page : on recalcule.
  page.querySelectorAll("img[loading='lazy']").forEach((img) => {
    if (!img.complete) {
      img.addEventListener("load", () => ScrollTrigger.refresh(), {
        once: true,
      });
    }
  });
}
