

const dropdowns = document.querySelectorAll(".dropdown");

dropdowns.forEach(dropdown => {
    dropdown.addEventListener("click", function () {
        this.classList.toggle("active");
    });
});
