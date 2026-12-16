(() => {
  const lb = document.getElementById('lightbox');
  const figures = [...document.querySelectorAll('#article-body .figure')];

  if (!lb || figures.length === 0) return;

  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbCounter = document.getElementById('lightbox-counter');
  let idx = 0;

  lb.classList.toggle('single', figures.length <= 1);

  function show(i) {
    idx = (i + figures.length) % figures.length;
    const figure = figures[idx];
    const img = figure.querySelector('img');
    if (!img || !lbImg) return;

    lbImg.src = img.src;
    lbImg.alt = img.alt;
    if (lbCaption) {
      lbCaption.textContent = figure.querySelector('figcaption')?.textContent || img.alt;
    }
    if (lbCounter) {
      lbCounter.textContent = `${idx + 1} / ${figures.length}`;
    }
  }

  document.addEventListener('click', (e) => {
    if (!(e.target instanceof Element)) return;

    const fig = e.target.closest('#article-body figure');
    if (fig) {
      const figIndex = figures.indexOf(fig);
      if (figIndex !== -1) {
        show(figIndex);
        lb.showModal();
      }
    } else if (e.target === lb || e.target.closest('#lightbox-btn-close')) {
      lb.close();
    } else if (e.target.closest('#lightbox-btn-prev')) {
      show(idx - 1);
    } else if (e.target.closest('#lightbox-btn-next')) {
      show(idx + 1);
    }
  });

  lb.addEventListener('click', (e) => {
    if (!(e.target instanceof Element)) return;
    if (e.target.closest('header, footer')) return;
    lb.close();
  });

  lb.addEventListener('keydown', (e) => {
    if (figures.length <= 1) return;
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
})();
