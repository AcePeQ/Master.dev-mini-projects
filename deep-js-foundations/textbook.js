const defaultCurrency = "PLN";

function chooseCurrency(useEuro) {
  let currency = defaultCurrency;

  if (useEuro) {
    currency = "EUR";
  }

  return currency;
}

console.log(chooseCurrency(true))
console.log(chooseCurrency(false))