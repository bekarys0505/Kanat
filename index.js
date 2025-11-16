// ------ Байланыс формасы ------
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let msg = document.getElementById("message").value.trim();

    if (!name || !email || !msg) {
        document.getElementById("formStatus").textContent = "Барлық жолдарды толтырыңыз!";
        document.getElementById("formStatus").style.color = "red";
        return;
    }

    document.getElementById("formStatus").textContent = "Хабарыңыз жіберілді!";
    document.getElementById("formStatus").style.color = "green";

    // Форма тазалау
    document.getElementById("contactForm").reset();
});
