function createPrice(amount, currency = "PLN") {
  const object = Object.create(priceMethods);

  object.amount = amount;
  object.currency = currency;

  return object;
}

const priceMethods = {
  [Symbol.toPrimitive](hint) {
    if (hint === "string") {
      return `${this.amount.toFixed(2)} ${this.currency}`
    }

    if (hint === "number") {
      return this.amount;
    }

    return this.amount;
  }
}

const price = createPrice(50);

Number(price); // 50
String(price); // "50.00 PLN"
`${price}`;    // "50.00 PLN"
price + 10;    // 60
price + "";    // "50"