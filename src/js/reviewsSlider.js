import { fetchReviews } from "./reviewsApi.js";

export async function initReviewsSlider() {
    const track = document.querySelector(".reviews__slider-track");
    const pagination = document.querySelector(".reviews__slider-pagination");
    const counter = document.querySelector(".reviews__slider-counter");
    const prevBtn = document.querySelector(".reviews__slider-btn--prev");
    const nextBtn = document.querySelector(".reviews__slider-btn--next");

    if (!track) return;

    const reviews = await fetchReviews();
    if (!reviews.length) return;

    const slidesData = [...reviews, reviews.at(0)];

    track.innerHTML = slidesData
        .map(
            (review) => `
    <div class="reviews__slide">
    <div class="slider-card">
    <div class="slider-card__info">
        <img
            src="${review.photo}"
            alt="${review.name}"
            class="slider-card__photo"
        />
        <div class="slider-card__contact">
            <div class="pretitle">${review.city}</div>
            <div class="title-h3 slider-card__name">
                ${review.name}
                <img
                    src="${review.sourceIcon}"
                    alt="source_google_icon"
                    class="slider-card__source"
                />
            </div>

            <div class="text slider-card__position">${review.position}</div>
        </div>
    </div>

    <hr class="divider divider__415 slider-card__divider" />
    <div class="slider-card__content">
        <img
            src="/src/img/icons/left-quote.svg"
            alt="left-quote"
            class="slider-card__quote-icon"
        />
        <blockquote class="text slider-card__text">
            ${review.text}
        </blockquote>
    </div>
</div>
</div>
 `,
        )
        .join("");

    pagination.innerHTML = reviews
        .map(
            (_, index) => `<div
                            class="reviews__slider-dot ${index === 0 ? "reviews__slider-dot--active" : ""} "
                        ></div>`,
        )
        .join("");

    let currentIndex = 0;
    let isManualScroll = false;
    const viewport = document.querySelector(".reviews__slider-viewport");
    const slides = track.querySelectorAll(".reviews__slide");
    const dots = pagination.querySelectorAll(".reviews__slider-dot");
    const totalSlides = reviews.length;

    function updateIndicators() {
        const currentNumber = String(currentIndex + 1).padStart(2, "0");
        counter.innerHTML = `${currentNumber} <span>/${totalSlides}</span>`;

        dots.forEach((dot, idx) => {
            dot.classList.toggle(
                "reviews__slider-dot--active",
                idx === currentIndex,
            );
        });
    }

    function updateSlider() {
        isManualScroll = true;
        const slideWidth = slides[0].offsetWidth + 24;

        viewport.scrollTo({
            left: currentIndex * slideWidth,
            behavior: "smooth",
        });
        updateIndicators();

        setTimeout(() => {
            isManualScroll = false;
        }, 900);
    }

    nextBtn?.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateSlider();
    });

    prevBtn?.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateSlider();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            currentIndex = index;
            updateSlider();
        });
    });

    viewport.addEventListener("scroll", () => {
        if (isManualScroll) return;
        const slideWidth = slides.item(0).offsetWidth + 24;
        const newIndex = Math.round(viewport.scrollLeft / slideWidth);
        if (newIndex !== currentIndex && newIndex < totalSlides) {
            currentIndex = newIndex;
            updateIndicators();
        }
    });
    let wheelTimeout = null;
    viewport.addEventListener(
        "wheel",
        (e) => {
            if (
                Math.abs(e.deltaX) > Math.abs(e.deltaY) &&
                Math.abs(e.deltaX) > 20
            ) {
                e.preventDefault();
                if (wheelTimeout) return;

                if (e.deltaX > 0) {
                    currentIndex = (currentIndex + 1) % totalSlides;
                } else {
                    currentIndex =
                        (currentIndex - 1 + totalSlides) % totalSlides;
                }
                updateSlider();

                wheelTimeout = setTimeout(() => {
                    wheelTimeout = null;
                }, 400);
            }
        },
        { passive: false },
    );
}
