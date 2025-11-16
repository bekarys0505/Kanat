const canvas = document.getElementById("moneyCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const moneyImgs = [];
const moneyCount = 20;

// Ақша суреті (эмодзи)
const moneyEmoji = "💵";

for (let i = 0; i < moneyCount; i++) {
    moneyImgs.push({
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height,
        speed: 1 + Math.random() * 2,
        size: 24 + Math.random() * 20
    });
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    moneyImgs.forEach(m => {
        ctx.font = `${m.size}px Arial`;
        ctx.fillText(moneyEmoji, m.x, m.y);

        m.y += m.speed;

        if (m.y > canvas.height) {
            m.y = -50;
            m.x = Math.random() * canvas.width;
        }
    });

    requestAnimationFrame(draw);
}

draw();

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
