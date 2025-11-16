const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const errorMsg = document.getElementById("errorMsg");
const registerBtn = document.getElementById("registerBtn");
const successMsg = document.getElementById("successMsg");

function validateForm() {
    errorMsg.textContent = "";
    registerBtn.disabled = true;
    registerBtn.classList.remove("enabled");

    if (!fullname.value.trim() ||
        !email.value.trim() ||
        !phone.value.trim() ||
        !password.value.trim() ||
        !confirmPassword.value.trim()) {
        return;
    }

    if (password.value !== confirmPassword.value) {
        errorMsg.textContent = "Парольдер сәйкес келмейді!";
        return;
    }

    if (phone.value.length < 10) {
        errorMsg.textContent = "Телефон нөмірі дұрыс емес!";
        return;
    }

    registerBtn.disabled = false;
    registerBtn.classList.add("enabled");
}

fullname.addEventListener("input", validateForm);
email.addEventListener("input", validateForm);
phone.addEventListener("input", validateForm);
password.addEventListener("input", validateForm);
confirmPassword.addEventListener("input", validateForm);

document.getElementById("regForm").addEventListener("submit", function(e) {
    e.preventDefault();

    successMsg.textContent = "Тіркелу сәтті аяқталды!";

    setTimeout(() => {
        window.location.href = "..//платформа/index.html";
    }, 2000);

    this.reset();
    validateForm();
});
