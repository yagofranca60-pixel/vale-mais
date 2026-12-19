const measures = [
  { base: 'kg', factors: { g: 0.001, kg: 1 }, example: [['12,90', '500', 'g'], ['21,90', '1', 'kg']] },
  { base: 'L', factors: { mL: 0.001, L: 1 }, example: [['4,50', '600', 'mL'], ['8,00', '1', 'L']] },
  { base: 'unidade', factors: { un: 1 }, example: [['9,00', '6', 'un'], ['15,00', '12', 'un']] }
];

function parseValue(text) {
  const value = text.trim().replace(',', '.');
  return /^\d*\.?\d+$/.test(value) && Number(value) > 0 ? Number(value) : null;
}

function compare(a, b) {
  const saving = 1 - Math.min(a, b) / Math.max(a, b);
  if (saving < 1e-12) return { winner: null, saving: 0 };
  return { winner: a < b ? 'A' : 'B', saving };
}

if (typeof document !== 'undefined') start();
if (typeof module !== 'undefined') module.exports = { parseValue, compare };

function start() {
  const tabs = [...document.querySelectorAll('.tabs button')];
  const result = document.querySelector('aside');
  const money = new Intl.NumberFormat('pt-BR', {
    style: 'currency', currency: 'BRL', maximumFractionDigits: 4
  });
  let mode = 0;

  const cards = ['A', 'B'].map(letter => {
    const card = document.querySelector('template').content.firstElementChild.cloneNode(true);
    card.querySelector('span').textContent = letter;
    card.querySelector('h2').append(letter);
    card.setAttribute('aria-label', 'Opção ' + letter);
    document.querySelector('.cards').append(card);
    const [price, amount] = card.querySelectorAll('input');
    return { price, amount, unit: card.querySelector('select'), rate: card.querySelector('.rate') };
  });

  function show(symbol, title, detail) {
    result.querySelector('b').textContent = symbol;
    result.querySelector('h2').textContent = title;
    result.querySelector('small').textContent = detail;
  }

  function update() {
    const { factors, base } = measures[mode];
    const rates = cards.map(({ price, amount, unit, rate }) => {
      const cost = parseValue(price.value);
      const count = parseValue(amount.value);
      const valid = cost && count && (mode !== 2 || Number.isInteger(count));
      const value = valid ? cost / (count * factors[unit.value]) : null;
      rate.textContent = (value ? money.format(value) : '—') + ' / ' + base;
      return value;
    });
    if (rates.includes(null)) {
      return show('?', 'Confira os valores', 'Use preços e quantidades maiores que zero.' +
        (mode === 2 ? ' Informe unidades inteiras.' : ''));
    }
    const { winner, saving } = compare(...rates);
    if (!winner) return show('=', 'Empate', 'As duas opções custam o mesmo por ' + base + '.');
    const percent = saving < 0.001 ? 'menos de 0,1%' :
      saving > 0.999 ? 'mais de 99,9%' :
      saving.toLocaleString('pt-BR', { style: 'percent', maximumFractionDigits: 1 });
    show('✓', 'A opção ' + winner + ' compensa mais', 'Você economiza ' + percent + ' por ' + base + ' em relação à outra opção.');
  }

  function loadExample(index) {
    mode = index;
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', i === mode));
    const { factors, example } = measures[mode];
    cards.forEach(({ price, amount, unit }, i) => {
      unit.replaceChildren(...Object.keys(factors).map(name => new Option(name, name)));
      unit.disabled = mode === 2;
      [price.value, amount.value, unit.value] = example[i];
    });
    update();
  }

  tabs.forEach((tab, i) => tab.onclick = () => {
    if (mode !== i) loadExample(i);
  });
  document.querySelector('#reset').onclick = () => loadExample(mode);
  document.querySelector('.cards').oninput = update;
  loadExample(0);
}
