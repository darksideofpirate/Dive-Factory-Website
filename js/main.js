{
  // Mobile menu
  const top = document.querySelector(".top");
  const burger = document.querySelector(".burger");
  burger.addEventListener("click", () => {
    const open = top.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  document.querySelectorAll(".menu a").forEach((a) =>
    a.addEventListener("click", () => {
      top.classList.remove("open");
      burger.setAttribute("aria-expanded", false);
    })
  );

  // Work filters
  const filters = document.querySelectorAll(".filter");
  const items = document.querySelectorAll(".item");
  filters.forEach((btn) =>
    btn.addEventListener("click", () => {
      filters.forEach((b) => b.setAttribute("aria-pressed", b === btn));
      const cat = btn.dataset.filter;
      items.forEach((it) => (it.hidden = cat !== "all" && it.dataset.category !== cat));
    })
  );

  // Gentle reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            revealObserver.unobserve(e.target);
          }
        }),
      { threshold: 0.1 }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  // Bubbles: a stream up the right side that grows with depth,
  // plus a little trail that follows the mouse cursor
  const canvas = document.querySelector(".bubbles");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canvas && canvas.getContext && !calm) {
    const ctx = canvas.getContext("2d");
    const bubbles = [];
    const mouse = window.matchMedia("(pointer: fine)").matches;
    let W = 0, H = 0, strip = 0, last = performance.now(), spawnClock = 0;
    let px = null, py = null, trail = 0;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      strip = Math.min(220, Math.max(70, W * 0.14));
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    window.addEventListener("resize", size);

    // 0 at the surface (top of page), 1 at the sea floor (bottom)
    const depth = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };

    const add = (x, y, r, speed, life) =>
      bubbles.push({ x, y, r, speed, life, age: 0, phase: Math.random() * 6.3, sway: 3 + Math.random() * 9 });

    // Right-side stream
    const spawnSide = (d) => {
      const r = 2 + Math.random() * (4 + d * 9);
      add(W - strip * (0.1 + Math.random() * 0.75), H + r + Math.random() * 40, r, 28 + Math.random() * 40 + r * 2.5, Infinity);
    };

    // Cursor trail: a few bubbles for every bit of distance the mouse travels
    if (mouse) {
      window.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        if (px !== null) {
          trail += Math.hypot(e.clientX - px, e.clientY - py);
          while (trail > 22 && bubbles.length < 400) {
            trail -= 22;
            const r = 2 + Math.random() * 6;
            add(e.clientX + (Math.random() - 0.5) * 14, e.clientY + (Math.random() - 0.5) * 14, r, 30 + Math.random() * 45, 1.2 + Math.random() * 1.3);
          }
        }
        px = e.clientX;
        py = e.clientY;
      });
      document.addEventListener("pointerleave", () => { px = py = null; });
    }

    const draw = (b, x, alpha) => {
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
      ctx.fill();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = "rgba(42, 120, 134, 0.5)";
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.35, Math.PI, Math.PI * 1.6);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
      ctx.stroke();
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const d = depth();

      // side bubbles per second: a trickle near the top, a stream at the bottom
      spawnClock += dt * (0.6 + d * d * 14);
      while (spawnClock >= 1) { spawnSide(d); spawnClock -= 1; }

      ctx.clearRect(0, 0, W, H);
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.age += dt;
        b.y -= b.speed * dt;
        b.phase += dt * 2;
        if (b.y < -b.r * 2 || b.age > b.life) { bubbles.splice(i, 1); continue; }
        // trail bubbles pop in quickly and fade out at the end of their life
        const alpha = b.life === Infinity ? 1 : Math.min(1, b.age * 8, (b.life - b.age) * 2);
        draw(b, b.x + Math.sin(b.phase) * b.sway, alpha);
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
}
