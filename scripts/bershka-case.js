(() => {
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    reveals.forEach(node => observer.observe(node));
  } else {
    reveals.forEach(node => node.classList.add('in'));
  }

  const viewport = document.getElementById('kioskViewport');
  const scaleNode = document.getElementById('kioskScale');
  const fitKiosk = () => {
    if (!viewport || !scaleNode) return;
    const scale = Math.min(1, viewport.clientWidth / 1024);
    scaleNode.style.transform = `scale(${scale})`;
    viewport.style.height = `${870 * scale}px`;
  };
  fitKiosk();
  addEventListener('resize', fitKiosk, { passive: true });

  const track = document.getElementById('hlTrack');
  const cards = track ? [...track.querySelectorAll('.hl-card')] : [];
  const dots = document.getElementById('hlDots');
  const controls = document.getElementById('hlControls');
  const play = document.getElementById('hlPlay');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration = 5000;
  let index = 0;
  let playing = !reduced;
  let timer;

  const step = () => cards[0] ? cards[0].offsetWidth + 20 : 0;
  const paint = () => {
    if (!dots) return;
    [...dots.children].forEach((dot, dotIndex) => {
      const active = dotIndex === index;
      dot.classList.toggle('active', active);
      dot.setAttribute('aria-selected', String(active));
      const fill = dot.querySelector('.hl-fill');
      fill.style.animation = 'none';
      if (active && playing && !reduced) {
        void fill.offsetWidth;
        fill.style.animation = `hlFill ${duration}ms linear forwards`;
      }
    });
  };
  const schedule = () => {
    clearTimeout(timer);
    if (playing && cards.length > 1 && !reduced) timer = setTimeout(() => go(index + 1), duration);
  };
  const go = next => {
    index = (next + cards.length) % cards.length;
    track.scrollTo({ left: index * step(), behavior: 'smooth' });
    paint();
    schedule();
  };

  cards.forEach((card, cardIndex) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'hl-dot';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Show highlight ${cardIndex + 1}`);
    dot.innerHTML = '<span class="hl-fill"></span>';
    dot.addEventListener('click', () => go(cardIndex));
    dots.appendChild(dot);
    card.addEventListener('click', () => go(cardIndex));
  });

  if (track) track.addEventListener('scroll', () => {
    const next = Math.round(track.scrollLeft / step());
    if (next !== index && next >= 0 && next < cards.length) {
      index = next;
      paint();
      schedule();
    }
  }, { passive: true });

  if (play) play.addEventListener('click', () => {
    playing = !playing;
    controls.classList.toggle('paused', !playing);
    play.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} highlights gallery`);
    paint();
    schedule();
  });

  if (reduced) controls?.classList.add('paused');
  paint();
  schedule();

  const rail = document.getElementById('ncRail');
  const previous = document.getElementById('ncPrev');
  const next = document.getElementById('ncNext');
  let railIndex = 0;
  const railStep = () => {
    const card = rail?.querySelector('.card');
    return card ? card.offsetWidth + (parseFloat(getComputedStyle(rail).columnGap) || 0) : 392;
  };
  const syncRail = () => {
    const count = rail?.querySelectorAll('.card').length || 0;
    railIndex = Math.max(0, Math.min(count - 1, Math.round((rail?.scrollLeft || 0) / railStep())));
    if (previous) previous.disabled = railIndex === 0;
    if (next) next.disabled = railIndex >= count - 1;
  };
  const moveRail = delta => {
    const count = rail?.querySelectorAll('.card').length || 0;
    railIndex = Math.max(0, Math.min(count - 1, railIndex + delta));
    rail?.scrollTo({ left: railIndex * railStep(), behavior: 'smooth' });
  };
  previous?.addEventListener('click', () => moveRail(-1));
  next?.addEventListener('click', () => moveRail(1));
  rail?.addEventListener('scroll', syncRail, { passive: true });
  setTimeout(syncRail, 300);
})();
