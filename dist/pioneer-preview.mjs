// Keep every comparison available without JavaScript; show one at a time when enhanced.
for (const view of document.querySelectorAll('[data-odds-view]')) {
  const select = view.querySelector('[data-odds-select]');
  const panels = [...view.querySelectorAll('[data-odds-panel]')];
  const update = () => {
    for (const panel of panels) panel.hidden = panel.dataset.oddsPanel !== select.value;
  };
  select.addEventListener('change', update);
  update();
}
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
for (const img of document.querySelectorAll('img[data-still-src]')) {
  const animated = img.getAttribute('src');
  const toggle = img.closest('figure').querySelector('[data-animation-toggle]');
  let paused = reducedMotion.matches;
  const update = () => {
    img.src = paused ? img.dataset.stillSrc : animated;
    toggle.textContent = paused ? 'Play animation' : 'Pause animation';
    toggle.setAttribute('aria-pressed', String(paused));
  };
  toggle.addEventListener('click', () => { paused = !paused; update(); });
  reducedMotion.addEventListener('change', () => { paused = reducedMotion.matches; update(); });
  update();
}

const movingForms = [...document.querySelectorAll('img[data-motion-still]')];
const motionButton = document.querySelector('[data-form-motion-toggle]');
if (motionButton && movingForms.length) {
  const originals = new Map(movingForms.map(img => [img, img.getAttribute('src')]));
  let paused = reducedMotion.matches;
  const renderMotion = () => {
    for (const img of movingForms) img.src = paused ? img.dataset.motionStill : originals.get(img);
    motionButton.textContent = paused ? 'Play moving previews' : 'Pause moving previews';
    motionButton.setAttribute('aria-pressed', String(paused));
  };
  motionButton.addEventListener('click', () => { paused = !paused; renderMotion(); });
  reducedMotion.addEventListener('change', () => { paused = reducedMotion.matches; renderMotion(); });
  renderMotion();
}

// Retain all difficulty comparisons without JavaScript; enhance to one selected view.
const difficultyButtons = [...document.querySelectorAll('[data-difficulty]')];
const scalingPanels = [...document.querySelectorAll('[data-scaling-panel]')];
const selectDifficulty = value => {
  for (const button of difficultyButtons) button.setAttribute('aria-pressed', String(button.dataset.difficulty === value));
  for (const panel of scalingPanels) panel.hidden = panel.dataset.scalingPanel !== value;
};
for (const button of difficultyButtons) button.addEventListener('click', () => selectDifficulty(button.dataset.difficulty));
if (difficultyButtons.length) selectDifficulty('1');

const winterSetSelect = document.querySelector('[data-winter-set-select]');
const winterSetPanels = [...document.querySelectorAll('[data-winter-set]')];
if (winterSetSelect) {
  const selectWinterSet = () => {
    for (const panel of winterSetPanels) panel.hidden = panel.dataset.winterSet !== winterSetSelect.value;
  };
  winterSetSelect.addEventListener('change', selectWinterSet);
  selectWinterSet();
}

const traitSelect = document.querySelector('[data-trait-select]');
if (traitSelect) {
  const traitPanels = [...document.querySelectorAll('[data-trait-panel]')];
  const selectTraitDifficulty = () => { for (const panel of traitPanels) panel.hidden = panel.dataset.traitPanel !== traitSelect.value; };
  traitSelect.addEventListener('change', selectTraitDifficulty);
  selectTraitDifficulty();
}
