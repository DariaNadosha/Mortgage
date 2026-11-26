import "/src/js/menu.js";
import { renderTeamCards } from "./renderTeam.js";
import { initWidgetAnimation } from "./widgetAnimation.js";
import { initJourneySlider } from "./journeySlider.js";
import { initReviewsSlider } from "./reviewsSlider.js";
import { renderRatings } from "./renderRatings.js";
import { initForms } from "./email-form.js";
import { initSpeaker } from "./speaker.js";

renderTeamCards();
initWidgetAnimation();
initJourneySlider();
initReviewsSlider();
renderRatings();
initForms();
initSpeaker();
