// function createPrice(amount, currency = "PLN") {
//   const object = Object.create(priceMethods);

//   object.amount = amount;
//   object.currency = currency;

//   return object;
// }

// const priceMethods = {
//   [Symbol.toPrimitive](hint) {
//     if (hint === "string") {
//       return `${this.amount.toFixed(2)} ${this.currency}`
//     }

//     if (hint === "number") {
//       return this.amount;
//     }

//     return this.amount;
//   }
// }

// const price = createPrice(50);

// Number(price); // 50
// String(price); // "50.00 PLN"
// `${price}`;    // "50.00 PLN"
// price + 10;    // 60
// price + "";    // "50"

function createEventBus() {
  const events = new Map();

  function on(eventName, callback) {
    const subscription = Symbol(eventName);
    events.set(subscription, {
      eventName,
      callback,
    });

    return subscription;
  }

  function off(token) {
    return events.delete(token)
  }

  function emit(eventName, payload) {
    let count = 0;

    for (const subscription of events.values()) {
      if (subscription.eventName === eventName) {
        subscription.callback(payload);
        count++;
      }
    }
    return count;
  }

  return {
    on,
    off,
    emit,
  }
}

const events = createEventBus();

const first = events.on("order:paid", amount => {
  console.log("E-mail:", amount);
});

const second = events.on("order:paid", amount => {
  console.log("Statystyki:", amount);
});

console.log(first === second); // false

console.log(events.emit("order:paid", 50))
events.emit("order:paid", 50);
// Wypisuje oba komunikaty. Zwraca 2.

events.off(first); // true

events.emit("order:paid", 80);
// Wypisuje tylko „Statystyki: 80”. Zwraca 1.

events.off(first); // false