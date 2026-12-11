/* Animationen starter først, når pausefunktionen og de originale fonte er klar. */
const marquee = document.querySelector('.marquee');
if (marquee) {
  const button = marquee.querySelector('button');
  const group = marquee.querySelector('.marquee-group');
  button.hidden = false;
  button.addEventListener('click', () => {
    const paused = marquee.classList.toggle('is-paused');
    button.textContent = paused ? 'Genoptag' : 'Pause';
    button.setAttribute('aria-label', paused ? 'Genoptag tekstbånd' : 'Sæt tekstbånd på pause');
  });
  const measure = () => {
    const width = group.getBoundingClientRect().width;
    marquee.style.setProperty('--travel', `-${width}px`);
    marquee.style.setProperty('--duration', `${width / 56}s`);
  };
  document.fonts.ready.then(() => {
    measure();
    marquee.classList.add('is-ready');
    new ResizeObserver(measure).observe(group);
  });
}
