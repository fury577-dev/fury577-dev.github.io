const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

/* ========================= */
/* RESIZE */
/* ========================= */
function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

/* ========================= */
/* STAR CONFIG */
/* ========================= */
const STAR_COUNT = 160;
const stars = [];

/* ========================= */
/* CREATE STARS */
/* ========================= */
for (let i = 0; i < STAR_COUNT; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height, // start above screen
        r: Math.random() * 1.6 + 0.3,
        speed: Math.random() * 0.6 + 0.4,
        settled: false
    });
}

/* ========================= */
/* DRAW LOOP */
/* ========================= */
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";

    for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        // ⬇️ fall until ground
        if (!s.settled) {
            s.y += s.speed;

            if (s.y >= canvas.height - 1) {
                s.y = canvas.height - 1;
                s.settled = true;
            }
        }
        // ✨ subtle twinkle after settling
        else {
            s.r += (Math.random() - 0.5) * 0.02;
            s.r = Math.max(0.3, Math.min(1.8, s.r));
        }
    }

    requestAnimationFrame(animate);
}

animate();
