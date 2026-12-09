const buttons = [...document.querySelectorAll('[data-difficulty]')];
const panels = [...document.querySelectorAll('[data-difficulty-panel]')];
function showDifficulty(value) {
  if (!buttons.some(button => button.dataset.difficulty === value)) value = '1';
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.difficulty === value));
  for (const panel of panels) panel.hidden = panel.dataset.difficultyPanel !== value;
}
for (const button of buttons) button.addEventListener('click', () => {
  showDifficulty(button.dataset.difficulty);
  const url = new URL(location.href);
  url.searchParams.set('difficulty', button.dataset.difficulty);
  history.replaceState(null, '', url);
});
showDifficulty(new URL(location.href).searchParams.get('difficulty') || '1');
