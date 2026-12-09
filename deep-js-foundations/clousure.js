function preparePriceReader() {
  let price = 100;
  const label = `Cena: ${price}`;

  function read() {
    return [price, label];
  }

  price = 120;

  return read;
}

const readPrice = preparePriceReader();

console.log(readPrice());

/*
Co zostanie wypisane? Wyjaśnij, dlaczego oba elementy wyniku mogą przedstawiać różne ceny.

Wynika to z live bindingu który zapewaniny jest przez Closure oraz lexical scope. Closure to funkcja która zapamiętuje otaczające je lexykalne środowisko. W momencie tworzenia mamy let price = 100 następnie zapisujemy Cena o odwołanie się do ceny odwołujemy się wtedy w tamtym momencie jaka wartość jest w zmiennej price. Ale w dalszej części kodu mam zmiane gdzie prcie = 120. W consol log dostajemy: 120, "Cena: 100" ponieważ closure nie robi snapshota wartości a dosłownie ma dostęp do "zywego" środowiska lexykalnego. 
*/

function createQuota(limit) {
  const publicAPI = {
    use,
    getRemaining
  }

  return publicAPI;

  function use(amount) {
    if (limit < amount) return false;
    limit = limit - amount;
    return true;
  }

  function getRemaining() {
    return limit;
  }
}

const first = createQuota(5);
const second = createQuota(5);

console.log(first.use(3));        // true
console.log(first.use(3));        // false
console.log(first.getRemaining()); // 2
console.log(second.getRemaining()); // 5


/*
Zadanie 3

Kolejność:

"Uruchomiono magazyn";
5,
4,
5,

Ostatnia linijka nie zadziała ponieważ stara się odwołać co zmiennej w swoim socpie który nie istnieje. To ze mamy importowanązmienną jest to jej referencja ale jest ona read-only












*/