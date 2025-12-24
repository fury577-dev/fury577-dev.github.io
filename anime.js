// Fade-in on scroll
const elements = document.querySelectorAll(".fade");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.2 });

elements.forEach(el => observer.observe(el));

// Subtle floating motion for images
document.querySelectorAll(".gallery img").forEach((img, i) => {
    img.style.animation = `float ${6 + i % 3}s ease-in-out infinite`;
});
