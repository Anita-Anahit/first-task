const carData = {
    sedan: "Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.",
    suv: "Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures.",
    luxury: "Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style.",
};

const cards = document.querySelectorAll(".card");
let openCardsData = JSON.parse(localStorage.getItem("openCardsData")) || {};
cards.forEach((card) => {
    const type = card.dataset.type;
    const desc = card.querySelector(".description");
    const btn = card.querySelector("button");

    desc.style.display = "none";

    if (openCardsData[type]) {
        showDescription(card, desc, btn, type);
    }

    btn.addEventListener("click", () => {
        const isVisible = desc.style.display === "block";

        if (isVisible) {
            hideDescription(card, desc, btn);
            delete openCardsData[type];
        } else {
            showDescription(card, desc, btn, type);
            openCardsData[type] = carData[type];
        }
        localStorage.setItem("openCardsData", JSON.stringify(openCardsData));
    });
});

function showDescription(card, desc, btn, type) {
    desc.textContent = carData[type];
    desc.style.display = "block";
    btn.textContent = "Hide description";
    card.classList.add("active");
}

function hideDescription(card, desc, btn) {
    desc.style.display = "none";
    btn.textContent = "Learn more";
    card.classList.remove("active");
}
