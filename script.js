const btn = document.getElementById("revealBtn");
const msg = document.getElementById("message");
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];
btn.addEventListener("click", () => {
  msg.classList.remove("hidden");
  btn.style.display = "none";

  const subtitle = document.getElementById("subtitle");
  if (subtitle) subtitle.style.display = "none";
   // 🎵 Play music after user interaction
  const music = document.getElementById("bg-music");
  if (music) {
    music.volume = 0.5; // adjust volume (0.0 to 1.0)
    music.play().catch(err => {
      console.log("Music play blocked:", err);
    });
  }

  burstFromSides();
  animate();
});


function burstFromSides() {
  const colors = ["#FFD700", "#FF6B6B", "#4D96FF", "#6BCB77", "#FFFFFF"];

  for (let i = 0; i < 120; i++) {
    // LEFT SIDE
    confetti.push({
      x: 0,
      y: canvas.height / 2,
      vx: Math.random() * 6 + 4,
      vy: (Math.random() - 0.5) * 8,
      r: Math.random() * 5 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 120
    });

    // RIGHT SIDE
    confetti.push({
      x: canvas.width,
      y: canvas.height / 2,
      vx: -(Math.random() * 6 + 4),
      vy: (Math.random() - 0.5) * 8,
      r: Math.random() * 5 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 120
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confetti.forEach((p, index) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.15; // gravity
    p.life--;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();

    if (p.life <= 0) {
      confetti.splice(index, 1);
    }
  });

  if (confetti.length > 0) {
    requestAnimationFrame(animate);
  }
}

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
