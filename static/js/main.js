/* =========================================================
   Portfolio - main.js   (static/js/main.js)
   Scroll reveal, 3D tilt, typing effect, counters, cursor glow
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  /* 1. Scroll reveal */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  /* 2. 3D tilt on mouse move (only on devices with a mouse) */
  const hasMouse = window.matchMedia('(hover: hover)').matches;
  if (hasMouse) {
    document.querySelectorAll('[data-tilt]').forEach((el) => {
      const max = parseFloat(el.dataset.tilt) || 12;

      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * max;
        const rotateX = (0.5 - y) * max;
        el.style.transform =
          `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      });
    });
  }

  /* 3. Typing effect: <span id="typed" data-words='["a","b"]'></span> */
  const typedEl = document.getElementById('typed');
  if (typedEl) {
    let words = [];
    try { words = JSON.parse(typedEl.dataset.words || '[]'); } catch (err) { words = []; }
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const word = words[wordIndex];
      typedEl.textContent = word.slice(0, charIndex);

      if (!deleting && charIndex < word.length) {
        charIndex++;
        setTimeout(tick, 90);
      } else if (!deleting) {
        deleting = true;
        setTimeout(tick, 1400);
      } else if (charIndex > 0) {
        charIndex--;
        setTimeout(tick, 45);
      } else {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(tick, 300);
      }
    };
    if (words.length) tick();
  }

  /* 4. Number counters: <h3 data-count="10" data-suffix="+">0</h3> */
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || '';
    const counterObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      let n = 0;
      const step = Math.max(1, Math.ceil(target / 30));
      const timer = setInterval(() => {
        n += step;
        if (n >= target) { n = target; clearInterval(timer); }
        el.textContent = n + suffix;
      }, 45);
      counterObserver.disconnect();
    });
    counterObserver.observe(el);
  });

  /* 5. Soft glow that follows the mouse */
  const glow = document.querySelector('.cursor-glow');
  if (glow && hasMouse) {
    window.addEventListener('mousemove', (e) => {
      glow.classList.add('active');
      glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
    document.addEventListener('mouseleave', () => glow.classList.remove('active'));
  }
});
