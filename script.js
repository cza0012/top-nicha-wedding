// ── Countdown ──
(function () {
  const target = new Date('2027-01-31T00:00:00');

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick() {
    const now      = new Date();
    const monthsEl = document.getElementById('cd-months');
    const daysEl   = document.getElementById('cd-days');

    if (target - now <= 0) {
      monthsEl.textContent = '00';
      daysEl.textContent   = '00';
      return;
    }

    // Calendar-aware month diff
    let months = (target.getFullYear() - now.getFullYear()) * 12
               + (target.getMonth()   - now.getMonth());
    if (now.getDate() > target.getDate()) months -= 1;
    if (months < 0) months = 0;

    // Days remaining after subtracting whole months
    const anchor = new Date(now.getFullYear(), now.getMonth() + months, now.getDate());
    const days   = Math.floor((target - anchor) / 86400000);

    monthsEl.textContent = pad(months);
    daysEl.textContent   = pad(days);
  }

  tick();
  setInterval(tick, 60000);
})();

// ── Slideshow ──
(function () {
  // Auto-remove any slide whose image fails to load (missing file)
  document.querySelectorAll('.slide img').forEach(img => {
    img.addEventListener('error', () => {
      const slide = img.closest('.slide');
      if (slide) slide.remove();
    });
  });

  const slides   = Array.from(document.querySelectorAll('.slide'));
  const dotsEl   = document.getElementById('dots');
  const prevBtn  = document.getElementById('prev-btn');
  const nextBtn  = document.getElementById('next-btn');
  let current    = 0;
  let timer;

  // Build dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Go to photo ' + (i + 1));
    dot.addEventListener('click', () => goTo(i));
    dotsEl.appendChild(dot);
  });

  function goTo(index) {
    slides[current].classList.remove('active', 'fade-in');
    dotsEl.children[current].classList.remove('active');

    current = (index + slides.length) % slides.length;

    slides[current].classList.add('active', 'fade-in');
    dotsEl.children[current].classList.add('active');

    resetTimer();
  }

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 5000);
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  // Swipe support
  let touchStartX = 0;
  const wrapper = document.getElementById('slides-wrapper');
  wrapper.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  wrapper.addEventListener('touchend',   e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) goTo(dx < 0 ? current + 1 : current - 1);
  });

  resetTimer();
})();
