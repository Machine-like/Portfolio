{
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- smooth scrolling (Lenis, if it loaded) ----------
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      const el = id === "#top" ? 0 : document.querySelector(id);
      if (el === null) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: id === "#top" ? 0 : -60 });
    }));
  }

  // ---------- theme toggle ----------
  const themeBtn = document.getElementById("themeBtn");
  const root = document.documentElement;
  const paintBtn = () => { themeBtn.querySelector(".lbl").textContent = root.dataset.theme === "dark" ? "Light" : "Dark"; };
  paintBtn();
  themeBtn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    paintBtn();
  });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    let saved = null; try { saved = localStorage.getItem("theme"); } catch (err) {}
    if (!saved) { root.dataset.theme = e.matches ? "dark" : "light"; paintBtn(); }
  });

  // ---------- top bar ----------
  const bar = document.getElementById("bar");
  const menu = document.getElementById("barMenu");
  const links = document.getElementById("barLinks");
  menu.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menu.setAttribute("aria-expanded", open);
    menu.textContent = open ? "Close" : "Menu";
  });
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    links.classList.remove("open"); menu.textContent = "Menu"; menu.setAttribute("aria-expanded", "false");
  }));

  // ---------- statement: split words ----------
  const ink = document.getElementById("ink");
  ink.innerHTML = ink.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</span>`).join(" ");
  const words = [...ink.querySelectorAll(".w")];

  // ---------- phone layout: put each picture inline above its caption ----------
  document.querySelectorAll(".chapter").forEach((ch) => {
    const imgs = [...ch.querySelectorAll(".stage img")];
    const steps = [...ch.querySelectorAll(".step")];
    imgs.forEach((img, k) => {
      const step = steps[k];
      if (!step) return;
      const copy = img.cloneNode();
      copy.className = "step-img " + img.className.replace(/\bon\b/, "").trim();
      copy.loading = "lazy";
      if (step.classList.contains("head")) step.appendChild(copy);
      else step.insertBefore(copy, step.firstChild);
    });
  });

  // ---------- chapters ----------
  const chapters = [...document.querySelectorAll(".chapter")].map((ch) => ({
    imgs: [...ch.querySelectorAll(".stage img")],
    steps: [...ch.querySelectorAll(".step")],
    count: ch.querySelector(".stage-count b"),
    active: 0,
  }));
  const stepObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const c = chapters.find((c) => c.steps.includes(e.target));
      const i = c.steps.indexOf(e.target);
      c.steps.forEach((s, k) => s.classList.toggle("on", k === i));
      if (i === c.active) return;
      c.active = i;
      c.imgs.forEach((img, k) => img.classList.toggle("on", k === Math.min(i, c.imgs.length - 1)));
      if (c.count) c.count.textContent = Math.min(i, c.imgs.length - 1) + 1;
    });
  }, { rootMargin: "-45% 0px -45% 0px" });
  chapters.forEach((c) => c.steps.forEach((s) => stepObserver.observe(s)));

  // nav highlight
  const navMap = {};
  links.querySelectorAll("a").forEach((a) => { navMap[a.getAttribute("href").slice(1)] = a; });
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      Object.values(navMap).forEach((a) => a.classList.remove("here"));
      if (navMap[e.target.id]) navMap[e.target.id].classList.add("here");
    });
  }, { rootMargin: "-50% 0px -50% 0px" });
  ["work", "experience", "skills", "offclock", "contact"].forEach((id) => { const el = document.getElementById(id); if (el) navObserver.observe(el); });

  // ---------- scroll-linked frame loop ----------
  const wheel = document.getElementById("heroWheel");
  const hero = document.getElementById("hero");
  const strip = document.getElementById("strip");
  const track = document.getElementById("stripTrack");
  let lastY = -1;

  function frame() {
    const y = window.scrollY;
    if (y !== lastY) {
      lastY = y;
      const vh = window.innerHeight;
      bar.classList.toggle("solid", y > 40);

      if (!reduce) {
        // hero wheel rolls forward and grows as you leave the hero
        const hp = Math.min(Math.max(y / hero.offsetHeight, 0), 1);
        wheel.style.transform = `translateY(${hp * -8}vh) scale(${1 + hp * 0.12}) rotate(${hp * -30}deg)`;
        wheel.style.opacity = 1 - hp * 0.7;

        // CAD strip slides sideways while pinned
        if (strip && track) {
        const r = strip.getBoundingClientRect();
        const travel = strip.offsetHeight - vh;
        const sp = Math.min(Math.max(-r.top / travel, 0), 1);
        const max = track.scrollWidth - window.innerWidth;
        track.style.transform = `translateX(${-sp * Math.max(max, 0)}px)`;
        }
      }

      // statement inks in word by word
      const ir = ink.getBoundingClientRect();
      const ip = Math.min(Math.max((vh * 0.85 - ir.top) / (ir.height + vh * 0.35), 0), 1);
      const n = Math.round(ip * words.length);
      words.forEach((w, k) => w.classList.toggle("lit", k < n));
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
