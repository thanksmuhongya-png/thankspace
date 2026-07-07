emailjs.init({
    publicKey: "vz5vXUD0m95Ut8vUa",
});
const formContact = document.getElementById("formContact");

formContact.addEventListener("submit", async (e) => {
    e.preventDefault();

    const info = {
        nom: document.getElementById("nom").value.trim(),
        email: document.getElementById("email").value.trim(),
        numero: document.getElementById("numero").value.trim(),
        sujet: document.getElementById("sujet").value.trim(),
        message: document.getElementById("message").value.trim()
    }
    try {
        await emailjs.send(
            "service_e0a4126",
            "template_dl7ebng",
            info
        );
        alert("Message envoyé avec succès !");
        formContact.reset();
    } catch (error) {
        console.error(error);
        alert("Une erreur est survenue.");
    }
})