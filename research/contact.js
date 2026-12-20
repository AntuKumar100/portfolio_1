(() => {
  'use strict';
  const section = document.getElementById('contact');
  const email = section.querySelector('#email');
  const copy = section.querySelector('#copyMail');
  const status = section.querySelector('#copyStatus');
  const mark = section.querySelector('.postmark');
  const print = section.querySelector('.riverLetter');
  const photo = print.querySelector('img');
  const waves = [...print.querySelectorAll('.riverLight > g:first-child path')];
  const birds = [...print.querySelectorAll('.swallows path')];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const wing = birds[0].getAttribute('d');
  const perches = birds.map(bird => bird.getAttribute('transform'));
  const positions = birds.map(bird => {
    const { a, e, f } = bird.transform.baseVal.consolidate().matrix;
    return [e, f, a];
  });
  let timer, impression, frame = 0, inView = false;

  function stamp() {
    if (still.matches || !mark.animate || !inView) return;
    impression?.cancel();
    impression = mark.animate([
      { opacity: .12, transform: 'translate(-3px,-5px) rotate(-13deg) scale(1.12)' },
      { opacity: .95, transform: 'rotate(-9deg) scale(.99)', offset: .7 },
      { opacity: 1, transform: 'rotate(-9deg) scale(1)' }
    ], { duration: 540, easing: 'cubic-bezier(.23,.65,.37,1)' });
  }

  // Leave the email selectable if a browser restricts the Clipboard API.
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    clearTimeout(timer);
    copy.classList.remove('copied');
    try {
      await navigator.clipboard.writeText(email.textContent);
      copy.classList.add('copied');
      status.textContent = 'Email address copied';
      stamp();
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Address selected. Use Copy to save it.';
    }
    clearTimeout(timer);
    timer = setTimeout(() => {
      copy.classList.remove('copied');
      status.textContent = '';
    }, 2500);
  });

  // Draw a short flight into the still print. No perpetual animation loop.
  function settle() {
    cancelAnimationFrame(frame);
    frame = 0;
    waves.forEach(path => path.style.removeProperty('opacity'));
    birds.forEach((path, i) => {
      path.setAttribute('d', wing);
      path.setAttribute('transform', perches[i]);
    });
  }
  function play() {
    if (frame || !inView || !photo.naturalWidth || still.matches || document.hidden) return;
    const start = performance.now();
    const duration = 4600;
    function draw(now) {
      const p = Math.max(0, (now - start) / duration);
      if (p >= 1) return settle();
      const t = p * 4.6;
      const ease = 1 - Math.pow(1 - p, 1.55);
      const envelope = Math.sin(Math.PI * p);
      birds.forEach((path, i) => {
        const [x, y, scale] = positions[i];
        const phase = 5.8 * t + 1.45 * i;
        const lift = Math.sin(phase) * envelope;
        const tip = -22 + 29 * lift;
        const bend = -23 + 18 * lift;
        const ox = (ease - 1) * (262 + i * 19);
        const oy = (1 - ease) * (127 - i * 12) + 10 * envelope * Math.cos(2.05 * t + i);
        path.setAttribute('transform', 'translate(' + (x + ox) + ' ' + (y + oy) + ') scale(' + scale + ')');
        path.setAttribute('d', 'M-54 ' + tip + 'Q-20 ' + bend + ' 0-4Q17 ' + (bend - 1) + ' 50 ' + (tip + 1) +
          'Q17 ' + (bend + 8) + ' 1 9Q-15 ' + (bend + 12) + ' -54 ' + tip + 'Z');
      });
      waves.forEach((path, i) => {
        const glow = Math.sin(3.6 * t - i * 1.39);
        path.style.opacity = (.94 * envelope * Math.max(0, glow) ** 2).toFixed(3);
      });
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
  }
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    const entry = entries[entries.length - 1];
    inView = entry.isIntersecting && entry.intersectionRatio >= .45;
    if (inView) play();
    else { settle(); impression?.cancel(); }
  }, { threshold: .45 });
  observer.observe(print);
  photo.addEventListener('load', play, {once:true});
  still.addEventListener('change', () => { settle(); impression?.cancel(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) settle(); });
})();
