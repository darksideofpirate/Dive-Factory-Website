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

  // Footer year
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
}
