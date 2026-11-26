import { teamMembers } from "./teamData.js";

export function renderTeamCards() {
    const container = document.querySelector(".team__cards");
    if (!container) return;

    const cardsHTML = teamMembers
        .map((member) => {
            const skillsHTML = member.skills
                .map(
                    (skill) => `
            <div class="item">
                <div class="item-circle">
                    <img src="${skill.icon}" alt="${skill.alt}" />
                </div>
                <div class="item-title">${skill.title}</div>
            </div>
        `,
                )
                .join("");

            return `
            <div class="card">
                <div class="card__video">
                    <img src="${member.photo}" alt="${member.name}" />
                </div>
                <div class="card__info">
                    <div class="card__video-play">
                        <a 
                            href="${member.videoUrl}" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            class="btn-play btn-play--blue"
                        >
                            <svg width="11" height="16" viewBox="0 0 11 16" fill="none" xmlns="http://w3.org">
                                <path d="M11 8L0 16V0L11 8Z" fill="white" />
                            </svg>
                        </a>
                        <p class="card__video-meet">${member.meetText}</p>
                    </div>
                    <div class="pretitle">${member.role}</div>
                    <div class="title-h3 card__name">${member.name}</div>
                    <hr class="divider divider__40 card__divider-short" />
                    <div class="text card__text">${member.description}</div>
                    <h3 class="card__skills">Skills</h3>
                    <hr class="divider divider__448 card__divider" />
                    <div class="card__items">
                        ${skillsHTML}
                    </div>
                </div>
            </div>
        `;
        })
        .join("");

    container.innerHTML = cardsHTML;
}
