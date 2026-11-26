export function initJourneySlider() {
    const cards = document.querySelectorAll(".step-card");
    const circles = document.querySelectorAll(".timeline__circle");

    if (!cards.length || !circles.length) return;

    function clearActiveStep() {
        cards.forEach((card) => {
            card.classList.remove("step-card--active");
        });
        circles.forEach((circle) => {
            circle.classList.remove("timeline__circle--active");
        });
    }

    function setActiveStep(activeIndex) {
        clearActiveStep();

        cards[activeIndex].classList.add("step-card--active");
        circles[activeIndex].classList.add("timeline__circle--active");
    }

    cards.forEach((card, index) => {
        card.addEventListener("click", () => {
            setActiveStep(index);
        });
        card.addEventListener("mouseenter", () => {
            setActiveStep(index);
        });

        card.addEventListener("mouseleave", () => {
            clearActiveStep();
        });
    });

    circles.forEach((circle, index) => {
        circle.addEventListener("mouseenter", () => {
            setActiveStep(index);
        });

        circle.addEventListener("mouseleave", () => {
            clearActiveStep();
        });
    });
}
