const search = document.getElementById('search');
const theme = document.getElementById('theme');
const cards = [...document.querySelectorAll('.project-card')];
const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const index = cards.map(card => ({ card, text: normalize(card.textContent), theme: card.dataset.theme }));

function filter() {
  const query = normalize(search.value.trim());
  let count = 0;
  for (const item of index) {
    const visible = item.text.includes(query) && (theme.value === 'all' || item.theme === theme.value);
    item.card.hidden = !visible;
    if (visible) count++;
  }
  document.getElementById('result-count').textContent = `${count} ${count === 1 ? 'projeto encontrado' : 'projetos encontrados'}`;
  document.getElementById('empty').hidden = count > 0;
}

search.addEventListener('input', filter);
theme.addEventListener('change', filter);
document.getElementById('clear').addEventListener('click', () => {
  search.value = '';
  theme.value = 'all';
  filter();
  search.focus();
});
document.getElementById('filters').hidden = false;
