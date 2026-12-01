
const sections = document.querySelectorAll(
    'main section:not(.hero)'
);

if (
    'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.05
        }
    );

    sections.forEach((section) => {
        section.classList.add('reveal');
        observer.observe(section);
    });
}
