// Fade-in activation
window.addEventListener("load", () => {
    document.querySelectorAll(".fade").forEach(el => {
        el.classList.add("visible");
    });
});

const quotes = [
    {
        text: "The unexamined life is not worth living.",
        author: "Socrates",
        insight: "Socrates believed reflection was a moral duty."
    },
    {
        text: "He who has a why to live can bear almost any how.",
        author: "Nietzsche",
        insight: "Nietzsche emphasized meaning over comfort."
    },
    {
        text: "Science is organized knowledge. Wisdom is organized life.",
        author: "Kant",
        insight: "Kant separated knowledge from moral wisdom."
    },
    {
        text: "Until you make the unconscious conscious, it will direct your life.",
        author: "Jung",
        insight: "Jung believed awareness leads to freedom."
    }
];

let current = Math.floor(Math.random() * quotes.length);

const quoteEl = document.getElementById("quote");
const feedback = document.getElementById("feedback");

quoteEl.textContent = `"${quotes[current].text}"`;

window.guess = function(name) {
    if (name === quotes[current].author) {
        feedback.textContent =
            `Correct. ${quotes[current].insight}`;
    } else {
        feedback.textContent =
            `Not quite. This was said by ${quotes[current].author}.`;
    }
};
