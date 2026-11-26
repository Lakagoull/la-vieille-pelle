// Delivery menu (Uber Eats): photos and recipes, shown without prices
const OUT = [
  ['armenienne', 'L’Arménienne', 'viande hachée, oignons, poivrons', true],
  ['tartiflette', 'La Tartiflette', 'pommes de terre, lardons, oignons, reblochon', true],
  ['royale', 'La Royale', 'jambon, champignons, fromage, mozzarella'],
  ['quatre-fromages', '4 Fromages', 'roquefort, chèvre, brousse, fromage'],
  ['mozza-jambon', 'Mozzarella jambon', 'mozzarella, jambon, fromage'],
  ['champignons', 'Champignons', 'champignons, fromage, olives'],
  ['thon', 'Thon fromage', 'thon, fromage, olives'],
];

// Dine-in menu: the restaurant's printed menu, with its prices
const CARTE = [
  { id: 'pizzas', name: 'Les Pizzas', color: '#c8442f', note: 'cuites au feu de bois', snaps: [['pizza-table', 'la mozza saucisse']], items: [
    ['Anchois', '15 / 18 €', 'Sauce tomate, ail, anchois, huile d’olive, olives noires'],
    ['Fromage', '15 / 18 €', 'Sauce tomate, emmental, olives noires'],
    ['Supions', '18 / 22 €', ''],
    ['Mozzarella', '16 / 20 €', ''],
    ['Mozzarella Saucisse', '16 / 20 €', 'Sauce tomate, mozzarella, saucisse, olives noires'],
    ['Figatelli Ricotta', '16 / 20 €', 'Sauce tomate, figatelli, ricotta, olives noires'],
    ['Royale', '16 / 20 €', 'Sauce tomate, champignons, jambon, fromage, olives noires'],
    ['4 fromages', '16 / 20 €', 'Sauce tomate, gorgonzola, mozzarella, ricotta, emmental, olives noires'],
    ['Crudaïole', '16 / 20 €', 'Tomates fraîches, ail, huile d’olive, basilic, olives noires'],
    ['Calzone', '18 €', 'Sauce tomate, emmental, jambon, champignons, olives noires'],
  ]},
  { id: 'pates', name: 'Les Pâtes', color: '#a8673a', note: 'à l’italienne', snaps: [['vongole', 'alle vongole'], ['penne', 'arrabiata']], items: [
    ['Penne à l’Arrabiata', '18 €', 'Sauce tomate pimentée'],
    ['Penne à la Saucisse', '20 €', 'Sauce tomate'],
    ['Farfalles aux 3 fromages', '20 €', 'Gorgonzola, parmesan, mozzarella et crème'],
    ['Calamarata à la Truffe', '25 €', 'Crème de truffe, burrata et parmesan'],
    ['Gnocchi à l’italienne', '20 €', 'Sauce tomate, basilic et parmesan'],
    ['Linguine alle Vongole', '24 €', 'Palourdes, ail, piment, huile d’olive, persil'],
  ]},
  { id: 'salades', name: 'Les Salades', color: '#5d7a3a', note: 'pour commencer ou partager', snaps: [], items: [
    ['Aubergines Parmesane', '20 €', ''], ['Antipasti du Chef', '25 €', ''], ['Burrata', '25 €', ''],
    ['Fritto di Mozza', '18 €', ''], ['Salade italienne', '20 €', ''], ['Salade de chèvre avec jambon cru', '18 €', ''],
  ]},
  { id: 'viandes', name: 'Viandes & Poissons', color: '#3f5626', note: 'grillés au feu de bois', snaps: [['calamars', 'calamars ail & persil']], items: [
    ['Entrecôte grillée au feu de bois', '25 €', 'Environ 250 g'],
    ['Magret de canard', '25 €', 'Environ 400 g'],
    ['Escalope Milanaise', '24 €', ''],
    ['Saucisse italienne grillée au feu de bois', '20 €', ''],
    ['Sauce au choix', '+ 3 €', 'Gorgonzola, poivre ou pizzaïole'],
    ['Saumon au four', '20 €', ''],
    ['Calamars à l’ail et au persil', '22 €', ''],
    ['Gambas à la Provençale', '25 €', 'Ail, persil, huile d’olive'],
  ]},
  { id: 'desserts', name: 'Les Desserts', color: '#8b5a7a', note: 'tous à 8 €', snaps: [['cassate', 'la cassate']], items: [
    ['Fondant au chocolat', '8 €', ''], ['Baba au Limoncello', '8 €', ''], ['Tiramisu traditionnel', '8 €', ''],
    ['Crème brûlée', '8 €', ''], ['Brioche perdue au Nutella', '8 €', ''],
    ['Cassate sicilienne', '8 €', 'Glace fleur de lait et pistache, fruits confits'],
    ['Coupe Montblanc', '8 €', ''], ['Coupe de glace', '8 €', ''],
  ]},
];

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tilt = i => [-2.5, 1.8, -1.2, 2.4, -1.8, 1.2, -2.2][i % 7];

/* recipe cards */
$('#cards').innerHTML = OUT.map(([img, name, desc, spe], i) => `
  <article class="card${spe ? ' spe' : ''} reveal" style="--r:${tilt(i)}deg">
    ${spe ? '<span class="stamp">Spécialité</span>' : ''}
    <img src="img/${img}.jpg" alt="Pizza ${esc(name.replace(/^L[’a] ?/, ''))}" loading="lazy">
    <h3>${esc(name)}</h3>
    <p>${esc(desc)}</p>
  </article>`).join('');

/* notebook menu with side tabs */
const tabs = $('.tabs'), page = $('#page');
tabs.innerHTML = CARTE.map((c, i) =>
  `<button class="tab" type="button" role="tab" id="tab-${c.id}" aria-controls="page" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" style="--c:${c.color}">${esc(c.name.replace(/^Les /, ''))}</button>`).join('');
const tabBtns = [...tabs.children];

function showPage(i) {
  const c = CARTE[i];
  tabBtns.forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
  page.setAttribute('aria-labelledby', tabBtns[i].id);
  page.innerHTML = `
    <div class="page-head"><h2>${esc(c.name)}</h2><span>${esc(c.note)}</span></div>
    <div class="page-body">
      <ul class="dishes">${c.items.map(([n, p, d]) => `
        <li class="dish"><div class="dish-line"><span>${esc(n)}</span><span class="dots"></span><span class="p">${esc(p)}</span></div>${d ? `<small>${esc(d)}</small>` : ''}</li>`).join('')}
      </ul>
      <div class="side-snaps">
        ${c.snaps.map(([img, cap], k) => `<figure class="snap" style="--r:${k ? -3 : 3}deg"><img src="img/${img}.jpg" alt="${esc(cap)}" loading="lazy"><figcaption class="hand">${esc(cap)}</figcaption></figure>`).join('')}
      </div>
    </div>`;
  if (!reduced) { page.classList.remove('turn'); void page.offsetWidth; page.classList.add('turn'); }
}
tabBtns.forEach((b, i) => b.addEventListener('click', () => showPage(i)));
tabs.addEventListener('keydown', e => {
  const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
  if (!step) return;
  e.preventDefault();
  const cur = tabBtns.findIndex(b => b.getAttribute('aria-selected') === 'true');
  const n = (cur + step + tabBtns.length) % tabBtns.length;
  showPage(n); tabBtns[n].focus();
});
showPage(0);

/* reveal: paint washes spread, blocks slide in */
document.querySelectorAll('.four-text, .oo-head, .info-text, .four-photos, .notebook').forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('on'); io.unobserve(en.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal, .wash').forEach(el => io.observe(el));
