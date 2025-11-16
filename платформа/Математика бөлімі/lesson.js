// Sidebar
const burger = document.getElementById("burger");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

burger.onclick = () => {
    sidebar.classList.toggle("active");
    overlay.classList.toggle("active");
};

overlay.onclick = () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
};

// Test answers
document.querySelectorAll(".show-answer").forEach(btn => {
    btn.onclick = () => {
        btn.nextElementSibling.textContent = "Жауап: " + btn.dataset.answer;
        btn.style.background = "#2a5ceb";
    };
});
