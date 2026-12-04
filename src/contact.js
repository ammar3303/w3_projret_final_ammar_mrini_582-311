import emailjs from "@emailjs/browser"

const formulaire = document.querySelector("#formulaire-contact")

if (formulaire) {
  // Initialisation
  emailjs.init({ publicKey: "HUF1p5Zdi9l3e3l7m" })

  const SERVICE_ID = "service_sjhrk68"
  const TEMPLATE_ID = "template_4muid5r"

  const bouton = formulaire.querySelector("button[type='submit']")
  const retour = document.querySelector("#retour-envoi")

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault() // évite le rechargement de la page
    bouton.disabled = true // évite les envois en double

    const templateParams = {
      mon_sujet: formulaire.sujet.value,     // <input name="sujet">
      mon_message: formulaire.message.value, // <textarea name="message">
      email: formulaire.courriel.value,      // <input name="courriel">
    }

    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then(() => {
        retour.className = "alert alert-success"
        retour.textContent = "Merci ! Votre message a bien été envoyé."
        formulaire.reset()
      })
      .catch(() => {
        retour.className = "alert alert-error"
        retour.textContent = "Oups ! L'envoi a échoué. Veuillez réessayer plus tard."
      })
      .finally(() => {
        bouton.disabled = false
      })
  })
}