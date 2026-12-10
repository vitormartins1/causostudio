import { initLanguages } from './languages.js';

const art = document.querySelector('.art');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

art.addEventListener("pointermove", (event) => {
  if (motion.matches || event.pointerType === "touch") return;
  const frame = art.getBoundingClientRect();
  art.style.setProperty("--x", ((event.clientX - frame.left) / frame.width - .5) * 22 + "px");
  art.style.setProperty("--y", ((event.clientY - frame.top) / frame.height - .5) * 22 + "px");
});

function resetDrift() {
  art.style.removeProperty("--x");
  art.style.removeProperty("--y");
}

art.addEventListener("pointerleave", resetDrift);
motion.addEventListener("change", resetDrift);

initLanguages();
