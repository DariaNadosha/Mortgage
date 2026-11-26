const MAX_STARS = 5;

const ratingsData = [
    {
        platform: "Google",
        rating: 4.5,
        reviewsCount: 85,
    },
    {
        platform: "Zillow",
        rating: 4,
        reviewsCount: 22,
        icon: "/src/img/icons/zillow-rating.svg",
    },
];

function createStarsHTML(rating) {
    let starsHtml = "";

    for (let i = 1; i <= MAX_STARS; i++) {
        let fillPercent = 0;
        if (rating >= i) {
            fillPercent = 100;
        } else if (rating > i - 1) {
            fillPercent = (rating - (i - 1)) * 100;
        }

        starsHtml += `<span class="rating__card-stars-item">
                ★
                <span class="rating__card-stars-item-fill" style="width: ${fillPercent}%">★</span>
            </span>`;
    }

    return starsHtml;
}

function createRatingCardHTML(item) {
    const iconHTML = item.icon
        ? `<img src="${item.icon}" alt="${item.platform}" class="rating__card__icon" />`
        : "";

    return `
        <div class="rating__card">
            <div class="rating__card-body">
                <div class="pretitle">${item.rating} stars rating</div>
                <div class="title-h3 rating__card__title"> ${iconHTML}${item.platform}</div>
                <hr class="divider divider__196 rating__card__divider" />
                <div class="text rating__card__text">
                    Based on <span>${item.reviewsCount} reviews</span>
                </div>
            </div>
            <div class="rating__card-stars">
                ${createStarsHTML(item.rating)}
            </div>
        </div>
    `;
}

export function renderRatings() {
    const container = document.querySelector(".reviews__rating");
    if (!container) return;

    const cardsHTML = ratingsData.map(createRatingCardHTML).join("");
    container.insertAdjacentHTML("beforeend", cardsHTML);
}
