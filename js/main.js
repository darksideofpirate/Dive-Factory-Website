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

  // Bubbles: the deeper you scroll, the more rise up the right side
  const canvas = document.querySelector(".bubbles");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canvas && canvas.getContext && !calm) {
    const ctx = canvas.getContext("2d");
    const bubbles = [];
    let W = 0, H = 0, dpr = 1, last = performance.now(), spawnClock = 0;

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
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

    const spawn = (d) => {
      const r = 2 + Math.random() * (4 + d * 9);
      bubbles.push({
        x: W * (0.15 + Math.random() * 0.75),
        y: H + r + Math.random() * 40,
        r,
        speed: 28 + Math.random() * 40 + r * 2.5,
        phase: Math.random() * Math.PI * 2,
        sway: 4 + Math.random() * 10,
      });
    };

    const draw = (b, x) => {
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

      // bubbles per second grows with depth: a trickle near the top, a stream at the bottom
      const rate = 0.6 + d * d * 14;
      spawnClock += dt * rate;
      while (spawnClock >= 1) { spawn(d); spawnClock -= 1; }

      ctx.clearRect(0, 0, W, H);
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.y -= b.speed * dt;
        b.phase += dt * 2;
        if (b.y < -b.r * 2) { bubbles.splice(i, 1); continue; }
        draw(b, b.x + Math.sin(b.phase) * b.sway);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
}
