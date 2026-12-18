const cards = [...document.querySelectorAll('.card')];
const buttons = [...document.querySelectorAll('[data-group]')];
const simulator = document.querySelector('#sim');
const more = document.querySelector('.more');
let category = 'All';
let limit = 6;
function update() {
  const matches = cards.filter(card => (category === 'All' || category === card.dataset.category) && (!simulator.checked || card.dataset.simulator === '1'));
  const visible = new Set(matches.slice(0, limit));
  for (const card of cards) card.hidden = !visible.has(card);
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.group === category));
  more.hidden = matches.length <= limit;
  more.textContent = 'Show all ' + matches.length + ' instruments';
  document.querySelector('#status').textContent = 'Showing ' + visible.size + ' of ' + matches.length + ' instruments.';
}
for (const button of buttons) button.addEventListener('click', () => {
  category = button.dataset.group;
  limit = 6;
  update();
});
simulator.addEventListener('change', () => {limit = 6; update()});
more.addEventListener('click', () => {
  const previous = cards.filter(card => !card.hidden);
  limit = cards.length;
  update();
  cards.find(card => !card.hidden && !previous.includes(card))?.querySelector('a,summary')?.focus();
});
for (const link of document.querySelectorAll('[data-mode]')) link.addEventListener('click', () => {
  category = 'All';
  simulator.checked = link.dataset.mode === 'simulators';
  limit = 6;
  update();
});
document.querySelector('.controls').hidden = false;
update();
