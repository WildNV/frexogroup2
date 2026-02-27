document.addEventListener("DOMContentLoaded", () => {
  /* ── 1. Dynamic Background Orbs ────────────────── */
  const orbsContainer = document.createElement("div");
  orbsContainer.className = "bg-orbs";
  orbsContainer.innerHTML = `
    <div class="orb orb-c"></div>
    <div class="orb orb-m"></div>
    <div class="orb orb-y"></div>
  `;
  document.body.prepend(orbsContainer);

  // Animate Orbs gracefully
  anime({
    targets: '.orb',
    translateX: () => anime.random(-30, 30) + 'vw',
    translateY: () => anime.random(-30, 30) + 'vh',
    scale: () => anime.random(1, 1.3),
    easing: 'easeInOutQuad',
    duration: 12000,
    direction: 'alternate',
    loop: true
  });

  /* ── 2. Active Link Highlighting ───────────────── */
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".menu a").forEach((link) => {
    if (link.getAttribute("href") === path) link.classList.add("active");
  });

  /* ── 3. Mobile Menu Toggle ─────────────────────── */
  const hamburger = document.getElementById("hamburgerBtn");
  const menu = document.getElementById("mainMenu");
  if (hamburger && menu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("open");
      menu.classList.toggle("open");
      document.body.style.overflow = menu.classList.contains("open") ? "hidden" : "";
    });
  }

  /* ── 4. Scroll Header Shadow ───────────────────── */
  const topbar = document.querySelector(".topbar");
  window.addEventListener("scroll", () => {
    if (topbar) topbar.classList.toggle("scrolled", window.scrollY > 10);
  }, { passive: true });

  /* ── 5. Page Load Animations (Hero) ────────────── */

  // Split hero titles into words for staggered animation
  const heroTitle = document.querySelector(".hero h1");
  if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.innerHTML = '';
    text.split(' ').forEach(word => {
      const span = document.createElement('span');
      span.className = 'word';
      span.innerHTML = `<span>${word}</span>&nbsp;`;
      heroTitle.appendChild(span);
    });

    const tlHero = anime.timeline({ easing: 'easeOutElastic(1, .8)' });

    tlHero
      .add({
        targets: '.hero h1 .word span',
        translateY: ['110%', '0%'],
        duration: 1200,
        delay: anime.stagger(100, { start: 300 })
      })
      .add({
        targets: '.hero .kicker, .hero p, .hero-buttons, .hero aside',
        translateY: [40, 0],
        opacity: [0, 1],
        duration: 1000,
        delay: anime.stagger(150)
      }, '-=800');
  }

  /* ── 6. Scroll Reveals (Staggered Cards) ───────── */
  const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {

        // Single elements
        if (entry.target.classList.contains('reveal')) {
          anime({
            targets: entry.target,
            translateY: [40, 0],
            opacity: [0, 1],
            easing: 'easeOutCubic',
            duration: 800
          });
          entry.target.classList.remove('reveal'); // Prevent re-triggering
          observer.unobserve(entry.target);
        }

        // Staggered Groups
        if (entry.target.classList.contains('stagger')) {
          const children = entry.target.children;
          anime({
            targets: children,
            translateY: [60, 0],
            opacity: [0, 1],
            scale: [0.95, 1],
            easing: 'easeOutBack',
            duration: 900,
            delay: anime.stagger(150)
          });
          entry.target.classList.remove('stagger');
          observer.unobserve(entry.target);
        }
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal, .stagger').forEach(el => observer.observe(el));
  /* ── 7. Hover-Linked Image Compare Slider ──────── */
  const compareContainer = document.getElementById("bellissimaCompare");
  const compareOverlay = document.getElementById("compareOverlay");
  const compareHandle = document.getElementById("compareHandle");

  if (compareContainer && compareOverlay && compareHandle) {
    // Initial state: 50% split
    compareOverlay.style.width = "50%";
    compareHandle.style.left = "50%";

    // Function to update position based on mouse X
    const updateCompare = (e) => {
      const rect = compareContainer.getBoundingClientRect();

      // Calculate mouse position relative to container
      // Use clientX for mouse events, touches[0].clientX for touch events
      let clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
      let x = clientX - rect.left;

      // Convert to percentage
      let progress = (x / rect.width) * 100;

      // Clamp between 0 and 100
      if (progress < 0) progress = 0;
      if (progress > 100) progress = 100;

      requestAnimationFrame(() => {
        compareOverlay.style.width = `${progress}%`;
        compareHandle.style.left = `${progress}%`;
      });
    };

    // Tracking mouse movement over the container (No click needed)
    compareContainer.addEventListener('mousemove', updateCompare);

    // Touch support for mobile devices
    compareContainer.addEventListener('touchmove', (e) => {
      // Prevent scrolling while interacting with the slider
      e.preventDefault();
      updateCompare(e);
    }, { passive: false });
  }
  /* ── 8. Simple Auto Carousel (Clichés) ─────────── */
  const slides = document.querySelectorAll(".carousel-slide");
  if (slides.length > 0) {
    let currentSlide = 0;
    setInterval(() => {
      slides[currentSlide].style.opacity = 0;
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].style.opacity = 1;
    }, 3500); // Change image every 3.5 seconds
  }

});
