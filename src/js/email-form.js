function isValidEmail(email) {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailPattern.test(email);
}

export function initForms() {
    const forms = document.querySelectorAll(".email-form");
    if (!forms.length) return;

    forms.forEach((form) => {
        const input = form.querySelector(".email-form__input");
        if (!input) return;

        const messageEl = document.createElement("div");
        messageEl.className = "form-message";
        form.insertAdjacentElement("afterend", messageEl);

        input.addEventListener("input", () => {
            input.classList.remove("input-error");
            messageEl.textContent = "";
        });

        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const value = input.value.trim();

            if (!value) {
                input.classList.add("input-error");
                messageEl.textContent = "Please enter your email address.";
                messageEl.className = "form-message form-message--error";
                return;
            }

            if (!isValidEmail(value)) {
                input.classList.add("input-error");
                messageEl.textContent =
                    "Please enter a valid email (e.g. name@example.com).";
                messageEl.className = "form-message form-message--error";
                return;
            }

            input.classList.remove("input-error");
            messageEl.textContent = "Thank you! Check your inbox for the link.";
            messageEl.className = "form-message form-message--success";
            form.reset();
        });
    });
}
