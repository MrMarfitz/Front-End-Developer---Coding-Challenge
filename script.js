const cards = document.querySelectorAll(".pricing-card");
const buttons = document.querySelectorAll(".buy-btn");

cards.forEach((card) => {
    card.addEventListener('click', () => {
        cards.forEach((item) => 
            item.classList.remove("selected"));
        card.classList.add("selected");
});
});

buttons.forEach((button) => {
    button.addEventListener("click", (event) => {
        event.stopPropagation();
        alert("Succes");
});
});