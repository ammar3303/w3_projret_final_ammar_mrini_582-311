import emailjs from "@emailjs/browser";

const SERVICE_ID = "service_sjhrk68";
const TEMPLATE_ID = "template_4muid5r";

emailjs.init({ publicKey: "HUF1p5Zdi9l3e3l7m" });

export function initContact() {
  const formulaire = document.querySelector("#formulaire-contact");
  if (!formulaire) return;

  const bouton = formulaire.querySelector("button[type='submit']");
  const retour = formulaire.querySelector("#retour-envoi");

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault();
    bouton.disabled = true;

    const templateParams = {
      mon_sujet: formulaire.sujet.value,
      mon_message: formulaire.message.value,
      email: formulaire.courriel.value,
    };

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then(() => {
        retour.className = "alert alert-success";
        retour.textContent = "Merci ! Votre message a bien été envoyé.";
        formulaire.reset();
      })
      .catch(() => {
        retour.className = "alert alert-error";
        retour.textContent =
          "Oups ! L'envoi a échoué. Veuillez réessayer plus tard.";
      })
      .finally(() => {
        bouton.disabled = false;
      });
  });
}
