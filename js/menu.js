const miniNav = document.getElementById("miniNav");
const voirMenu = document.getElementById("voir");
const cacherMenu = document.getElementById("cacher");

voirMenu.addEventListener("click", () => {
    miniNav.style.width = "35%";
});
cacherMenu.addEventListener("click", () => {
    miniNav.style.width = "0";
});