// Fade-in activation
window.addEventListener("load", () => {
    document.querySelectorAll(".fade").forEach(el => {
        el.classList.add("visible");
    });
});

// Thought mini-game
const reveal = document.getElementById("reveal");

document.querySelectorAll(".thought").forEach(thought => {
    thought.addEventListener("click", () => {
        reveal.textContent = thought.dataset.msg;
    });
});
