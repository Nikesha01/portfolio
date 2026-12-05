const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    document.getElementById("successMessage").textContent = "";

    emailjs.sendForm(
        "service_lj2s1qt",
        "template_3lkdqta",
        contactForm
    ).then(function () {

        document.getElementById("successMessage").textContent =
            "Your message has been sent successfully!";

        contactForm.reset();

    }, function (error) {
        alert("Failed to send message. Please try again.");
        console.log(error);
    });
});