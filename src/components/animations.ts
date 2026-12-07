/** Animaciones que necesitan JS. Con "reducir movimiento" no se activa ninguna. */
export function initAnimations() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  airflow();
  tiltCards();
  drawProcess();
}

/** Aire frío saliendo del equipo; el puntero lo desvía. */
function airflow() {
  const unit = document.querySelector<HTMLElement>(".unit")!;
  const canvas = unit.querySelector("canvas")!;
  const g = canvas.getContext("2d")!;
  // El dibujo fijo del SVG queda solo como respaldo sin animación.
  unit.querySelectorAll<SVGElement>(".still").forEach((el) => (el.style.display = "none"));

  // En pantallas 3x el canvas a DPR completo cuesta 2,25 veces más y no se nota: tope en 2.
  const dpr = () => Math.min(devicePixelRatio, 2);
  const pointer = { x: -999, y: -999 };
  unit.addEventListener("pointermove", (e) => {
    const r = unit.getBoundingClientRect();
    // coordenadas del viewBox (440×300)
    pointer.x = ((e.clientX - r.left) / r.width) * 440;
    pointer.y = ((e.clientY - r.top) / r.height) * 300;
  });
  unit.addEventListener("pointerleave", () => (pointer.x = pointer.y = -999));

  const parts: { x: number; y: number; vx: number; vy: number; t: number; a: number }[] = [];
  let frame = 0;

  function tick() {
    const width = Math.round(canvas.clientWidth * dpr());
    if (canvas.width !== width) {
      canvas.width = width;
      canvas.height = Math.round(canvas.clientHeight * dpr());
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.scale(canvas.width / 440, canvas.height / 300);
    g.lineWidth = 2.5;

    for (let i = 0; i < 3; i++)
      parts.push({ x: 60 + Math.random() * 320, y: 172, vx: (Math.random() - 0.5) * 0.8, vy: 1.4 + Math.random() * 1.4, t: 0, a: Math.random() * 6 });

    for (let i = parts.length; i--; ) {
      const p = parts[i];
      p.t++;
      const dx = p.x - pointer.x;
      const dy = p.y - pointer.y;
      const d = Math.hypot(dx, dy);
      if (d > 0 && d < 80) {
        p.vx += (dx / d) * 0.7;
        p.vy += (dy / d) * 0.25;
      }
      const { x, y } = p;
      p.x += p.vx + Math.sin(p.t / 12 + p.a) * 1.2;
      p.y += p.vy;
      g.strokeStyle = `rgba(90,230,238,${Math.max(0, 0.8 - p.t / 70)})`;
      g.beginPath();
      g.moveTo(x, y - 8);
      g.lineTo(p.x, p.y);
      g.stroke();
      if (p.t > 56) parts.splice(i, 1);
    }
    frame = requestAnimationFrame(tick);
  }

  // Solo dibuja mientras el equipo está a la vista y la pestaña está activa.
  let onScreen = false;
  const sync = () => {
    cancelAnimationFrame(frame);
    if (onScreen && !document.hidden) frame = requestAnimationFrame(tick);
  };
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    sync();
  }).observe(unit);
  document.addEventListener("visibilitychange", sync);
}

/** La tarjeta se inclina y un brillo sigue al puntero. Solo mouse: al tocar estorba el scroll. */
function tiltCards() {
  document.querySelectorAll<HTMLElement>("#servicios .card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--x", `${x * 100}%`);
      card.style.setProperty("--y", `${y * 100}%`);
      card.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
      card.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
    });
    card.addEventListener("pointerleave", () => card.removeAttribute("style"));
  });
}

/** Dibuja la línea de "Cómo trabajamos" al llegar a la sección. */
function drawProcess() {
  const proc = document.querySelector<HTMLElement>(".proc")!;
  proc.querySelectorAll("div").forEach((step, i) => step.style.setProperty("--i", String(i)));
  proc.classList.add("anim");
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      proc.classList.add("go");
      observer.disconnect();
    },
    { threshold: 0.4 },
  );
  observer.observe(proc);
}
