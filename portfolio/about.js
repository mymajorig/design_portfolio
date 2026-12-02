import { initDirectionalCursor } from './cursor.js';

initDirectionalCursor();

// Fade the page in on load, and fade it out before navigating away — matching
// the page transition used on the other pages.
requestAnimationFrame(() => document.body.classList.add('page-loaded'));

// If the browser restores this page from bfcache (e.g. hitting Back after a
// same-tab navigation away), re-add page-loaded so it doesn't stay stuck
// invisible at the opacity:0 it was faded out to before leaving.
window.addEventListener('pageshow', (e) => {
  if (e.persisted) document.body.classList.add('page-loaded');
});

// "when I'm not designing" mode switcher — swaps which of the 3 layout
// panels (offset shelf / scrapbook / stubs & spines) is visible
const modeButtons = document.querySelectorAll('.mode-button');
const modePanels = document.querySelectorAll('.mode-panel');
const MODE_FADE_MS = 220;

modeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (button.classList.contains('is-active')) return;

    const mode = button.dataset.mode;
    const nextPanel = document.querySelector(`.mode-panel[data-panel="${mode}"]`);
    const currentPanel = document.querySelector('.mode-panel.is-active');

    modeButtons.forEach((b) => b.classList.toggle('is-active', b === button));
    if (currentPanel) currentPanel.classList.remove('is-visible');

    setTimeout(() => {
      modePanels.forEach((p) => p.classList.toggle('is-active', p === nextPanel));
      requestAnimationFrame(() => nextPanel.classList.add('is-visible'));
    }, MODE_FADE_MS);
  });
});

// Stubs & Spines mode: clicking a book spine swaps the cover/author/blurb
// shown in the reveal panel above the shelf
const spines = document.querySelectorAll('.spine');
const shelfImg = document.getElementById('shelf-reveal-img');
const shelfCard = shelfImg ? shelfImg.closest('.shelf-reveal-card') : null;
const shelfTitle = document.getElementById('shelf-reveal-title');
const shelfAuthor = document.getElementById('shelf-reveal-author');
const shelfBlurb = document.getElementById('shelf-reveal-blurb');

spines.forEach((spine) => {
  spine.addEventListener('click', () => {
    spines.forEach((s) => s.classList.toggle('is-active', s === spine));
    shelfImg.src = spine.dataset.img;
    shelfImg.alt = `${spine.dataset.title} book cover`;
    shelfTitle.textContent = spine.dataset.title;
    shelfAuthor.textContent = spine.dataset.author;
    shelfBlurb.textContent = spine.dataset.blurb;
    shelfCard.style.setProperty('--favorite-color', getComputedStyle(spine).getPropertyValue('--favorite-color'));
  });
});

document.querySelectorAll('a[href]').forEach((link) => {
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('http') || link.target === '_blank') return;

  link.addEventListener('click', (e) => {
    e.preventDefault();
    document.body.classList.remove('page-loaded');
    setTimeout(() => {
      window.location.href = href;
    }, 400);
  });
});
