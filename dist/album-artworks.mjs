const grid = document.getElementById('artwork-grid');
const select = document.getElementById('artwork-set');
const error = document.getElementById('artwork-error');
const buttons = [...document.querySelectorAll('[data-album]')];
const cache = new Map();
const urls = {journey: new URL('./album-data/new-journey-artworks.json', import.meta.url), summer: new URL('./album-data/summer-bash-artworks.json', import.meta.url), autumn: new URL('./album-data/autumn-tales.json', import.meta.url), winter: new URL('./album-data/winter-artworks.json', import.meta.url)};
const rememberedSets = new Map();
let album, data, request = 0;
function renderSet() {
  rememberedSets.set(album, select.value);
  const cards = data.cards.filter(card => String(card.set) === select.value);
  grid.replaceChildren(...cards.map(card => {
    const figure = document.createElement('figure'); figure.className = 'artwork-card';
    const link = document.createElement('a'); link.href = new URL(card.image, urls[album]).href; link.target = '_blank'; link.rel = 'noopener'; link.setAttribute('aria-label', 'Open ' + card.name + ' artwork');
    const image = document.createElement('img'); image.src = link.href; image.alt = card.name; image.width = 241; image.height = 345; image.loading = 'lazy'; link.append(image);
    const caption = document.createElement('figcaption'); const number = document.createElement('small'); number.textContent = '#' + String(card.number).padStart(3, '0') + ' · ' + card.stars + '★' + (card.gold ? ' · Gold' : '');
    const name = document.createElement('strong'); name.textContent = card.name; caption.append(number, name); if (card.author) {const credit = document.createElement('small'); credit.textContent = 'Art by ' + card.author; if (card.authorHint) credit.title = card.authorHint; caption.append(credit);} figure.append(link, caption); return figure;
  }));
  const url = new URL(location.href); url.searchParams.set('album', album); url.searchParams.set('set', select.value); history.replaceState(null, '', url);
}
async function chooseAlbum(key, initialSet) {
  const token = ++request;
  select.disabled = true; error.hidden = true;
  try {
    if (!cache.has(key)) {const response = await fetch(urls[key]); if (!response.ok) throw Error('Could not load album artworks. Please try again.'); cache.set(key, await response.json());}
    if (token !== request) return;
    album = key; data = cache.get(key);
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.album === album));
    select.replaceChildren(...data.sets.map(set => new Option(String(set.number).padStart(2, '0') + ' · ' + set.name, String(set.number))));
    const target = initialSet || rememberedSets.get(album);
    if (data.sets.some(set => String(set.number) === target)) select.value = target;
    renderSet();
  } catch (failure) {if (token === request) {error.textContent = failure.message; error.hidden = false;}}
  finally {if (token === request) select.disabled = false;}
}
select.addEventListener('change', renderSet);
for (const button of buttons) button.addEventListener('click', () => chooseAlbum(button.dataset.album));
const params = new URL(location.href).searchParams;
chooseAlbum(Object.hasOwn(urls, params.get('album')) ? params.get('album') : 'autumn', params.get('set'));
