// ===============================
// SIDEBAR
// ===============================
const burger = document.getElementById("burger");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

burger.onclick = () => {
    burger.classList.toggle("active");
    sidebar.classList.toggle("active");
    overlay.classList.toggle("show");
};

overlay.onclick = () => {
    burger.classList.remove("active");
    sidebar.classList.remove("active");
    overlay.classList.remove("show");
};

// ===============================
// OPEN TOOL WINDOWS BY CARD CLICK
// ===============================
const cards = document.querySelectorAll(".tool-card");
const toolWindows = document.querySelectorAll(".tool-window");

cards.forEach(card => {
    card.addEventListener("click", () => {
        toolWindows.forEach(t => t.style.display = "none");
        const id = card.dataset.tool;
        document.getElementById("tool-" + id).style.display = "block";
        window.scrollTo({ top: 600, behavior: "smooth" });
    });
});

// ===============================
// БЮДЖЕТ
// ===============================
function calcBudget() {
    const income = Number(document.getElementById("income").value);
    if (!income) return;

    const needs = income * 0.5;
    const wants = income * 0.3;
    const save = income * 0.2;

    document.getElementById("budget-result").innerHTML = `
        <p><b>Міндетті шығындар:</b> ${needs} тг</p>
        <p><b>Қалаулар:</b> ${wants} тг</p>
        <p><b>Жинақ:</b> ${save} тг</p>
    `;
}

// ===============================
// ПАЙЫЗ
// ===============================
function calcPercent() {
    let sum = Number(document.getElementById("p-sum").value);
    let percent = Number(document.getElementById("p-percent").value) / 100;
    let years = Number(document.getElementById("p-years").value);

    let result = sum * Math.pow(1 + percent, years);

    document.getElementById("percent-result").innerHTML =
        `<p><b>Қорытынды сома:</b> ${result.toFixed(2)} тг</p>`;
}

// ===============================
// НЕСИЕ
// ===============================
let creditChart;

function calcCredit() {
    let S = Number(document.getElementById("c-sum").value);
    let r = Number(document.getElementById("c-rate").value) / 100 / 12;
    let n = Number(document.getElementById("c-months").value);

    let pay = (S * r) / (1 - Math.pow(1 + r, -n));

    document.getElementById("credit-result").innerHTML =
        `<p><b>Айлық төлем:</b> ${pay.toFixed(2)} тг</p>`;

    let labels = [];
    let remains = [];
    let balance = S;

    for (let i = 1; i <= n; i++) {
        let interest = balance * r;
        let principal = pay - interest;
        balance -= principal;

        labels.push(i);
        remains.push(balance > 0 ? balance : 0);
    }

    if (creditChart) creditChart.destroy();

    creditChart = new Chart(document.getElementById("creditChart"), {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "Қалған қарыз",
                data: remains
            }]
        }
    });
}

// ===============================
// PRICE CHART
// ===============================
let priceChart;
let priceData = [];

function addPrice() {
    let val = Number(document.getElementById("price-input").value);
    if (!val) return;

    priceData.push(val);

    if (priceChart) priceChart.destroy();

    priceChart = new Chart(document.getElementById("priceChart"), {
        type: "line",
        data: {
            labels: priceData.map((_, i) => i + 1),
            datasets: [{
                label: "Баға",
                data: priceData
            }]
        }
    });
}

// ===============================
// COMPARE GAME
// ===============================
function choose(num) {
    let result = document.getElementById("compare-result");
    if (num === 1) result.innerHTML = "Сен A таңдадың — жаман емес!";
    else result.innerHTML = "Сен B таңдадың — жақсы таңдау!";
}
