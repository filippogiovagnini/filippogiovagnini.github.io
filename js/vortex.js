// Rotate a sheet of parallel lines around a vortex. The rotation falls off
// with distance from the centre, leaving the ends of each line undisturbed.
const canvas = document.querySelector('.vortex');
const ctx = canvas.getContext('2d');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

const ink = ctx.createLinearGradient(0, 0, 280, 0);
ink.addColorStop(0, '#7faed900');
ink.addColorStop(0.22, '#7faed9');
ink.addColorStop(0.5, '#326eb1');
ink.addColorStop(0.78, '#7faed9');
ink.addColorStop(1, '#7faed900');

function draw(turn) {
    ctx.setTransform(canvas.width / 280, 0, 0, canvas.height / 120, 0, 0);
    ctx.clearRect(0, 0, 280, 120);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1;
    ctx.beginPath();
    const particles = [];
    for (let y = -24; y <= 24; y += 6) {
        for (let x = -94; x <= 94; x++) {
            const angle = turn * Math.exp(-(x * x + y * y) / 1600);
            const px = 140 + 1.5 * (x * Math.cos(angle) - y * Math.sin(angle));
            const py = 60 + x * Math.sin(angle) + y * Math.cos(angle);
            if (x === -94) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
            if ((x === -59 && y === -12) || (x === 9 && y === -12) || (x === 61 && y === 12)) {
                particles.push([px, py]);
            }
        }
    }
    ctx.stroke();
    ctx.fillStyle = '#265f9c';
    for (const [x, y] of particles) {
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, 2 * Math.PI);
        ctx.fill();
    }
}

// One gentle turn on arrival. No animation loop while the page is idle.
const start = performance.now();
let frame;
function animate() {
    const t = motion.matches ? 1 : Math.min(1, (performance.now() - start) / 2000);
    draw(3.6 - 2 * (1 - t) ** 3);
    if (t < 1) frame = requestAnimationFrame(animate);
}

// Match the pixel grid so that thin lines stay sharp on small screens.
new ResizeObserver(([{ contentRect }]) => {
    canvas.width = Math.round(contentRect.width * devicePixelRatio);
    canvas.height = Math.round(contentRect.height * devicePixelRatio);
    cancelAnimationFrame(frame);
    animate();
}).observe(canvas);
