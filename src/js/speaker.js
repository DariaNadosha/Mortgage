export async function initSpeaker() {
    const section = document.querySelector(".webinar__speaker");
    if (!section) return;

    const authorKey = section.dataset.author;
    if (!authorKey) return;

    try {
        const response = await fetch("/authors.json");
        const authors = await response.json();
        const speaker = authors[authorKey];

        if (!speaker) return;

        const cards = section.querySelectorAll(".card");

        cards.forEach((card) => {
            const roleEl = card.querySelector(".pretitle");
            const nameEl = card.querySelector(".card__name");
            const bioEl = card.querySelector(".card__text");
            const meetEl = card.querySelector(".card__video-meet");
            const imgEl = card.querySelector(".card__video img");

            if (roleEl) roleEl.textContent = speaker.role;
            if (nameEl) nameEl.textContent = speaker.name;
            if (bioEl) bioEl.textContent = speaker.bio;
            if (meetEl) meetEl.textContent = speaker.meetText;

            if (imgEl) {
                imgEl.alt = speaker.name;
                imgEl.src = card.classList.contains("card--horizontal")
                    ? speaker.photoHorizontal
                    : speaker.photoVertical;
            }
        });
    } catch (error) {
        console.error("Ошибка загрузки данных спикера:", error);
    }
}
