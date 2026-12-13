/*
 * The hero field: a lattice of arrows under a shear, x' = x + k·y.
 * Every arrow turns except the horizontal row, which is the shear's
 * eigenvector. Arrows are the middle bar of the Eigen logo.
 */
(() => {
  const canvas = document.getElementById("field");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const REST = 0.5;

  let w = 0, h = 0, cols = 0, rows = 0, cell = 0;
  let shear = [], speed = [];
  let target = REST;
  let origin = 0;      // column the latest change spreads from
  let changedAt = 0;   // when it started
  let previous = REST; // what the other columns still follow until it arrives
  let frame = 0, last = 0, visible = true;
  const colour = {};

  function size() {
    const box = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = box.width;
    h = box.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rows = h < 300 ? 5 : 7;
    cell = h / rows;
    cols = Math.ceil(w / cell) + 1;
    const start = shear.length ? shear[0] : still.matches ? REST : -1.5;
    shear = Array.from({ length: cols }, (_, c) => shear[c] ?? start);
    speed = Array.from({ length: cols }, (_, c) => speed[c] ?? 0);
    const css = getComputedStyle(canvas);
    colour.ink = css.getPropertyValue("--ink").trim();
    colour.hold = css.getPropertyValue("--hold").trim();
    draw();
  }

  function arrow(x, y, angle, length) {
    const t = cell * 0.13, tip = t * 1.15, half = length / 2;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-angle);
    ctx.beginPath();
    ctx.moveTo(-half, -t);
    ctx.lineTo(half - tip, -t);
    ctx.lineTo(half, 0);
    ctx.lineTo(half - tip, t);
    ctx.lineTo(-half, t);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const mid = (rows - 1) / 2;
    const left = (w - (cols - 1) * cell) / 2;
    for (let r = 0; r < rows; r++) {
      const base = ((mid - r) / mid) * 1.3;
      ctx.fillStyle = r === mid ? colour.hold : colour.ink;
      for (let c = 0; c < cols; c++) {
        const vx = Math.cos(base) + shear[c] * Math.sin(base);
        const vy = Math.sin(base);
        const stretch = Math.min(1.12, Math.max(0.72, Math.hypot(vx, vy)));
        arrow(left + c * cell, (r + 0.5) * cell, Math.atan2(vy, vx), cell * 0.74 * stretch);
      }
    }
  }

  function step(now) {
    const dt = Math.min(0.032, (now - last) / 1000 || 0.016);
    last = now;
    let moving = false;
    for (let c = 0; c < cols; c++) {
      const arrived = now - changedAt > Math.abs(c - origin) * 28;
      const goal = arrived ? target : previous;
      speed[c] += ((goal - shear[c]) * 70 - speed[c] * 9) * dt;
      shear[c] += speed[c] * dt;
      if (!arrived || Math.abs(goal - shear[c]) > 0.002 || Math.abs(speed[c]) > 0.002) moving = true;
    }
    draw();
    frame = moving && visible ? requestAnimationFrame(step) : 0;
  }

  function run() {
    if (frame || !visible || still.matches) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  }

  function send(value, column) {
    const now = performance.now();
    // Let a wave travel before another replaces it, so the field sways rather than jitters.
    if (now - changedAt > 120) {
      previous = target;
      changedAt = now;
      origin = column;
    }
    target = value;
    run();
  }

  canvas.addEventListener("pointermove", (e) => {
    const x = e.clientX - canvas.getBoundingClientRect().left;
    send(1.7 - (x / w) * 3.4, Math.round(x / cell));
  }, { passive: true });
  canvas.addEventListener("pointerleave", () => send(REST, origin));

  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) run();
  }).observe(canvas);

  size();
  // One gust on arrival, from the left edge.
  previous = shear[0];
  changedAt = performance.now();
  run();
})();
