const burger = document.getElementById("burger");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    sidebar.classList.toggle("active");
    overlay.classList.toggle("show");
});

overlay.addEventListener("click", () => {
    burger.classList.remove("active");
    sidebar.classList.remove("active");
    overlay.classList.remove("show");
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 992) {
        burger.classList.remove("active");
        sidebar.classList.remove("active");
        overlay.classList.remove("show");
    }
});
