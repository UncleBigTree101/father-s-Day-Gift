const form = document.getElementById('surveyForm');
const resultSection = document.getElementById('result');
const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * window.devicePixelRatio;
  canvas.height = rect.height * window.devicePixelRatio;
  ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function createFirework(x, y, color) {
  const sparks = [];
  const count = 28;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    sparks.push({
      x,
      y,
      vx: Math.cos(angle) * (Math.random() * 3 + 1.5),
      vy: Math.sin(angle) * (Math.random() * 3 + 1.5),
      alpha: 1,
      life: Math.random() * 40 + 40,
      color
    });
  }
  return sparks;
}

let particles = [];
let frameId = null;

function animate() {
  ctx.fillStyle = 'rgba(17, 26, 71, 0.2)';
  ctx.fillRect(0, 0, canvas.width / window.devicePixelRatio, canvas.height / window.devicePixelRatio);

  if (Math.random() < 0.05) {
    const x = Math.random() * (canvas.width / window.devicePixelRatio);
    const y = Math.random() * (canvas.height / window.devicePixelRatio) * 0.5 + 30;
    const hue = Math.floor(Math.random() * 360);
    const color = `hsl(${hue}, 92%, 65%)`;
    particles = particles.concat(createFirework(x, y, color));
  }

  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.05;
    p.life -= 1;
    p.alpha = p.life / 80;
    ctx.save();
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
  particles = particles.filter((p) => p.life > 0);
  frameId = requestAnimationFrame(animate);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  resultSection.classList.remove('hidden');
  if (!frameId) {
    animate();
  }
});
