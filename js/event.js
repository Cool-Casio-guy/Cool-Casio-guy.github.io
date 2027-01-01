// Code này được làm bởi chat gpt :)

const canvas = document.getElementById("event-canvas");
const ctx = canvas.getContext("2d");
const banner = document.getElementById("top-banner");

let rockets = [];
let particles = [];

function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function easeOutQuad(t) {
    return 1 - (1 - t) ** 2;
}

function randint(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Launch a rocket
function launchRocket(x) {
    const startY = window.innerHeight;
    const targetY = Math.random() * window.innerHeight * 0.4
                    + window.innerHeight * 0.15;

    rockets.push({
        x: x,
        y: startY,
        startY: startY,
        targetY: targetY,
        progress: 0,
        duration: 40 + Math.random() * 30,
        hue: Math.random() * 360
    });
}

// Explode into particles
function explode(x, y, hue) {
    const count = 65;

    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            radius: Math.random() * 2 + 1,
            hue: hue
        });
    }
}

// Animation loop
function animate() {
    ctx.clearRect(
        0, 0,
        window.innerWidth,
        window.innerHeight
    );

    // Update rockets
    rockets.forEach((rocket, index) => {
        rocket.progress += 1 / rocket.duration;

        const t = Math.min(rocket.progress, 1);
        const eased = easeOutQuad(t);

        rocket.y = rocket.startY +
            (rocket.targetY - rocket.startY) * eased;

        ctx.beginPath();
        ctx.arc(rocket.x, rocket.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${rocket.hue}, 100%, 70%)`;
        ctx.fill();

        if (t >= 1) {
            explode(rocket.x, rocket.y, rocket.hue);
            rockets.splice(index, 1);
        }
    });


    // Update particles
    particles.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;

        p.vy += 0.15; // Gravity
        p.vx *= 0.99;
        p.vy *= 0.99;

        p.alpha -= 0.012;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        ctx.fillStyle =
            `hsla(${p.hue}, 100%, 65%, ${p.alpha})`;

        ctx.fill();

        if (p.alpha <= 0) {
            particles.splice(index, 1);
        }
    });

    requestAnimationFrame(animate);
}

animate();

// Banner interaction
function celebrate() {
    const count = randint(5, 25);

    for (let i = 0; i < count; i++) {
        const x = Math.random() * window.innerWidth;

        launchRocket(x);
    }
}

banner.addEventListener("click", celebrate);

banner.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        celebrate();
    }
});
