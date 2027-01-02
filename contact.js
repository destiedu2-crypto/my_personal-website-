    const btn = document.querySelector(".menu-btn");
    const nav = document.querySelector(".navbar");

    btn.onclick = () => {
    nav.classList.toggle("active");
};

const params = new URLSearchParams(window.location.search);

if (params.get("status") === "success") {
    alert("Your message has been sent successfully! ♡");
}

else if (params.get("status") === "invalid") {
    alert("Please enter valid information.");
}

else if (params.get("status") === "error") {
    alert("Something went wrong. Please try again.");
}
toggle.addEventListener("change", function() {

    document.body.classList.toggle("dark-mode");

    console.log(document.body.classList.contains("dark-mode"));

});