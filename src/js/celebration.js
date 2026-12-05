const launchConfetti = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const colors = ["#d4a857", "#f5f0e8", "#e5050f", "#8b0a1a", "#c9c9c9"];
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < 48; index += 1) {
    const piece = document.createElement("span");
    piece.className = "celebration-confetti";
    piece.setAttribute("aria-hidden", "true");
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[index % colors.length];
    piece.style.setProperty("--confetti-duration", `${2.8 + Math.random() * 2.2}s`);
    piece.style.setProperty("--confetti-delay", `${Math.random() * 0.45}s`);
    piece.style.setProperty("--confetti-drift", `${(Math.random() - 0.5) * 180}px`);
    piece.style.setProperty("--confetti-rotation", `${Math.random() * 180}deg`);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
    fragment.appendChild(piece);
  }

  document.body.appendChild(fragment);
};

window.addEventListener("load", () => {
  window.setTimeout(launchConfetti, 500);
});
