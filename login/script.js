const email = document.getElementById("email");
const password = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const message = document.getElementById("message");

function validate() {
    if (email.value.trim() !== "" && password.value.trim() !== "") {
        loginBtn.classList.add("enabled");
        loginBtn.disabled = false;
    } else {
        loginBtn.classList.remove("enabled");
        loginBtn.disabled = true;
    }
}

email.addEventListener("input", validate);
password.addEventListener("input", validate);

loginBtn.addEventListener("click", function () {
    if (email.value === "admin@mail.com" && password.value === "1234") {
        message.innerHTML = '<p class="success">Сәтті кірдіңіз!</p>';
        setTimeout(() => {
            window.location.href = "../платформа/index.html";
        }, 1200);
    } else {
        message.innerHTML = '<p class="error">Email немесе құпиясөз қате!</p>';
    }
});

/* --- Ақша ұшатын анимация --- */
const canvas = document.getElementById("moneyCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const bills = [];
const billEmoji = "💸";

for (let i = 0; i < 25; i++) {
    bills.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        speed: 1 + Math.random() * 2,
        size: 26 + Math.random() * 20
    });
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    bills.forEach(b => {
        ctx.font = b.size + "px Arial";
        ctx.fillText(billEmoji, b.x, b.y);
        b.y += b.speed;
        if (b.y > canvas.height) {
            b.y = -50;
            b.x = Math.random() * canvas.width;
        }
    });

    requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
