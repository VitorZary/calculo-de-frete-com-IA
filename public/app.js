const form = document.querySelector('#shipping-form');
const weightInput = document.querySelector('#weight');
const weightError = document.querySelector('#weight-error');
const regionInput = document.querySelector('#region');
const regionError = document.querySelector('#region-error');
const resultEmpty = document.querySelector('#result-empty');
const resultDetails = document.querySelector('#result-details');
const resultKicker = document.querySelector('#result-kicker');

const regions = {
  sul: { name: 'Sul', price: 10 },
  sudeste: { name: 'Sudeste', price: 10 },
  'centro-oeste': { name: 'Centro-Oeste', price: 15 },
  norte: { name: 'Norte', price: 20 },
  nordeste: { name: 'Nordeste', price: 20 },
};
const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

function displayMoney(value) {
  return currency.format(value);
}

function clearErrors() {
  weightError.textContent = '';
  regionError.textContent = '';
  weightInput.removeAttribute('aria-invalid');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  clearErrors();

  const weight = Number(weightInput.value.replace(',', '.'));
  const regionKey = form.elements.region.value;
  const delivery = form.elements.delivery.value;
  let isValid = true;

  if (!weightInput.value || !Number.isFinite(weight) || weight <= 0) {
    weightError.textContent = 'Informe um peso válido, maior que zero.';
    weightInput.setAttribute('aria-invalid', 'true');
    isValid = false;
  }
  if (!regionKey || !regions[regionKey]) {
    regionError.textContent = 'Escolha uma região de destino.';
    isValid = false;
  }
  if (!isValid) {
    resultKicker.textContent = 'VERIFIQUE OS DADOS';
    if (weightInput.getAttribute('aria-invalid') === 'true') weightInput.focus();
    return;
  }

  const region = regions[regionKey];
  const extraKilos = Math.max(0, weight - 5);
  const weightCharge = extraKilos * 2;
  const subtotal = region.price + weightCharge;
  const expressCharge = delivery === 'expressa' ? subtotal * 0.5 : 0;
  const total = subtotal + expressCharge;

  document.querySelector('#total-value').textContent = displayMoney(total);
  document.querySelector('#total-description').textContent = `Entrega ${delivery} para ${region.name}`;
  document.querySelector('#base-region').textContent = region.name;
  document.querySelector('#base-value').textContent = displayMoney(region.price);
  document.querySelector('#weight-detail').textContent = `${new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 }).format(extraKilos)} kg excedentes`;
  document.querySelector('#weight-value').textContent = displayMoney(weightCharge);
  document.querySelector('#express-value').textContent = displayMoney(expressCharge);
  document.querySelector('#express-row').hidden = delivery !== 'expressa';

  resultEmpty.hidden = true;
  resultDetails.hidden = false;
  resultKicker.textContent = 'CÁLCULO CONCLUÍDO';
});

weightInput.addEventListener('input', () => {
  if (weightError.textContent) clearErrors();
});
regionInput.addEventListener('change', () => { regionError.textContent = ''; });
