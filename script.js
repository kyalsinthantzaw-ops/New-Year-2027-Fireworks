const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let fireworks = [];
let stars = [];
let wordParticles = [];
let currentStage = 0;
let fireworkIndex = 0;

const fireworkTypes = [
    "chrysanthemum",
    "willow",
    "peony",
    "starburst",
    "saturn"
];

const words = ["HAPPY", "NEW", "YEAR", "2027"];

// Set canvas size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Create background stars
for (let i = 0; i < 400; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random()
    });
}

// Draw stars
function drawStars() {
    for (let star of stars) {

        star.alpha += (Math.random() - 0.5) * 0.04;
        star.alpha = Math.max(0.15, Math.min(1, star.alpha));

        ctx.globalAlpha = star.alpha;
        ctx.fillStyle = "#FFFFFF";

        ctx.shadowBlur = 5;
        ctx.shadowColor = "#FFFFFF";

        ctx.beginPath();
        ctx.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();
    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
}

// Create a word using firework particles
function createWord(word, stage, startX, startY) {
    const tempCanvas = document.createElement("canvas");
    const tempCtx = tempCanvas.getContext("2d");

    tempCanvas.width = 800;
    tempCanvas.height = 180;

    tempCtx.fillStyle = "white";
    tempCtx.font = "bold 220px Arial";
    tempCtx.textAlign = "center";
    tempCtx.textBaseline = "middle";
    tempCtx.fillText(word, 400, 90);

    const imageData = tempCtx.getImageData(0, 0, 800, 180);

    const scale = Math.min(
        canvas.width * 0.98 / 800,
        canvas.height * 0.30 / 180
    );

    const rowY = canvas.height / 2;

    const colors = [
    "#FFD700", // HAPPY - Neon Gold
    "#FF1744", // NEW - Neon Ruby Red
    "#00BFFF", // YEAR - Neon Electric Blue
    "#9D00FF"  // 2027 - Neon Purple
     ];
    const color = colors[stage - 1];

    for (let y = 0; y < 180; y += 8) {
        for (let x = 0; x < 800; x += 8) {

            const index = (y * 800 + x) * 4;

            if (imageData.data[index + 3] > 128) {

                let angle = Math.random() * Math.PI * 2;
                let distance = Math.random() * 180 + 50;
                let fall = 0;

                // HAPPY - Medium Chrysanthemum
                if (stage === 1) {
                    distance = Math.random() * 180 + 50;
                }

                // NEW - Double Ring
                else if (stage === 2) {
                    const ring = Math.random() < 0.5 ? 1 : 2;

                    distance = ring === 1
                        ? Math.random() * 35 + 90
                        : Math.random() * 35 + 170;
                }

                // YEAR - Large Crackling
                else if (stage === 3) {
               distance = Math.random() * 150 + 90;
             fall = Math.random() * 80;
             }

                // 2027 - Small Palm
                else if (stage === 4) {
                 const branch = Math.floor(Math.random() * 8);

                angle = branch * (Math.PI * 2 / 8);
                angle += (Math.random() - 0.5) * 0.25;

                distance = Math.random() * 150 + 90;
                fall = distance * 0.35;
                 } 
                wordParticles.push({
                    x: startX,
                    y: startY,

                    burstX: startX + Math.cos(angle) * distance,
                    burstY: startY + Math.sin(angle) * distance + fall,

                    targetX: canvas.width / 2 + (x - 400) * scale,
                    targetY: rowY + (y - 90) * scale,

                    offsetX: Math.random() * Math.PI * 2,
                    offsetY: Math.random() * Math.PI * 2,

                    crackle: stage === 3,
                    color: color,
                    startTime: performance.now()
                });
            }
        }
    }
}
// Animate word particles
function drawWords() {
    const time = performance.now() * 0.003;

    for (let particle of wordParticles) {

        const elapsed = performance.now() - particle.startTime;

        if (elapsed < 800) {
            particle.x += (particle.burstX - particle.x) * 0.12;
            particle.y += (particle.burstY - particle.y) * 0.12;
        } else {

            const sparkleX = Math.sin(time + particle.offsetX) *
    (particle.crackle ? 5 : 2);
           const sparkleY = Math.cos(time + particle.offsetY) *
    (particle.crackle ? 5 : 2);

            particle.x += (
                particle.targetX + sparkleX - particle.x
            ) * 0.08;

            particle.y += (
                particle.targetY + sparkleY - particle.y
            ) * 0.08;
        }

        ctx.globalAlpha = Math.random() * 0.5 + 0.5;
        ctx.fillStyle = particle.color;
        ctx.shadowBlur = Math.random() * 8 + 3;
        ctx.shadowColor = particle.color;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
}
function createFirework(x, y) {

   const colors = [
    "#00FFFF", // Neon Cyan
    "#39FF14", // Neon Green
    "#FF10F0", // Neon Pink
    "#FF5F1F", // Neon Orange
    "#FFFF33", // Neon Yellow
    "#8F00FF", // Neon Violet
    "#FF1744", // Neon Ruby Red
    "#00BFFF", // Neon Electric Blue
    "#9D00FF", // Neon Purple
    "#FFFFFF"  // Neon White
];
    const type = fireworkTypes[fireworkIndex];

    // Move to the next firework style
    fireworkIndex = (fireworkIndex + 1) % fireworkTypes.length;

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    const count = 120;

    for (let i = 0; i < count; i++) {

        let angle;
        let speed;
        let gravity = 0.035;
        let decay = 0.012;

        if (type === "chrysanthemum") {

            angle = Math.random() * Math.PI * 2;
            speed = Math.random() * 5 + 2;

        } else if (type === "willow") {

            angle = Math.random() * Math.PI * 2;
            speed = Math.random() * 3 + 1;
            gravity = 0.09;
            decay = 0.006;

        } else if (type === "peony") {

            angle = Math.random() * Math.PI * 2;
            speed = Math.random() * 8 + 2;

        } else if (type === "starburst") {

            const starPoint = i % 5;

            angle =
                starPoint * (Math.PI * 2 / 5) +
                (Math.random() - 0.5) * 0.35;

            speed = Math.random() * 5 + 3;

        } else if (type === "saturn") {

            const ring = i % 2;

            angle = Math.random() * Math.PI * 2;

            speed = ring === 0
                ? 4
                : 6.5;
        }

        fireworks.push({
            x: x,
            y: y,

            speedX: Math.cos(angle) * speed,
            speedY: Math.sin(angle) * speed,

            gravity: gravity,
            decay: decay,

            radius: Math.random() * 2 + 1,
            alpha: 1,
            color: color
        });
    }
}
// Animate ordinary fireworks
function drawFireworks() {
    for (let i = fireworks.length - 1; i >= 0; i--) {
        const particle = fireworks[i];

        particle.x += particle.speedX;
        particle.y += particle.speedY;

       particle.speedY += particle.gravity;
       particle.alpha -= particle.decay;

        ctx.globalAlpha = Math.max(0, particle.alpha);
        ctx.fillStyle = particle.color;
        ctx.shadowBlur = 20;
        ctx.shadowColor = particle.color;

        ctx.beginPath();
        ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );
        ctx.fill();

        if (particle.alpha <= 0) {
            fireworks.splice(i, 1);
        }
    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
}


// Main animation
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawStars();
    drawWords();
    drawFireworks();

    requestAnimationFrame(animate);
}

animate();

canvas.addEventListener("pointerdown", function(event) {

    if (currentStage < 4) {

        currentStage++;

        // Remove the previous word
        wordParticles = [];

        // Show the next word
        createWord(
            words[currentStage - 1],
            currentStage,
            event.clientX,
            event.clientY
        );

    } else {
        createFirework(event.clientX, event.clientY);
    }

});