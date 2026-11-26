export function initWidgetAnimation() {
    const widget = document.querySelector(".journey__widget");
    if (!widget) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    widget.classList.add("is-visible");
                    observer.unobserve(widget);
                }
            });
        },
        {
            threshold: 0.2,
        },
    );

    observer.observe(widget);
}
