// Fade-in activation
window.addEventListener("load", () => {
    document.querySelectorAll(".fade").forEach(el => {
        el.classList.add("visible");
    });
});

const insight = document.getElementById("insight");
const rewardText = document.getElementById("rewardText");

let discovered = 0;

document.querySelectorAll(".symbol").forEach(symbol => {
    symbol.addEventListener("click", () => {
        insight.textContent = symbol.dataset.msg;
        discovered++;

        if (discovered === 4) {
            rewardText.textContent =
                "You are not becoming something new — you are remembering who you are.";
        }
    });
});
