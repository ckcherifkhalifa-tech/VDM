// Copier numéro
function copyNumber() {
    const number = document.getElementById("number").innerText;
    navigator.clipboard.writeText(number);

    document.getElementById("copied-msg").innerText = "Numéro copié !";
}

// WhatsApp
const form = document.getElementById("form");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const email = document.getElementById("email").value;

        const message = `Bonjour, je viens d'acheter votre ebook.%0A
Nom : ${name}%0A
Téléphone : ${phone}%0A
Email : ${email}%0A
Je vais envoyer la capture du paiement.`;

        const whatsappURL = `https://wa.me/22249212325?text=${message}`;

        window.open(whatsappURL, "_blank");
    });
}