const CURRENCY_KEY = 'ceci_currency';

function getCurrency() {
  return localStorage.getItem(CURRENCY_KEY) || 'USD';
}

function setCurrency(value) {
  localStorage.setItem(CURRENCY_KEY, value === 'PEN' ? 'PEN' : 'USD');
  document.dispatchEvent(new CustomEvent('ceci-currency-changed', { detail: { currency: getCurrency() } }));
}

function money(value) {
  const n = Number(value || 0);
  const c = getCurrency();
  if (c === 'PEN') {
    return new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(n);
  }
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);
}

function syncCurrencySelect(selectEl) {
  if (!selectEl) return;
  selectEl.value = getCurrency();
}

function currencyLabel() {
  return getCurrency();
}
