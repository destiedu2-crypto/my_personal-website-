    const btn = document.querySelector(".menu-btn");
    const nav = document.querySelector(".navbar");

    btn.onclick = () => {
    nav.classList.toggle("active");
};
toggle.addEventListener("change", function() {

    document.body.classList.toggle("dark-mode");

    console.log(document.body.classList.contains("dark-mode"));

});