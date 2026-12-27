const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
        target.classList.add('is-visible');
        observer.unobserve(target);
    });
}, { threshold: 0.12 });

export const reveal = (...nodes) => nodes.forEach((node) => observer.observe(node));
