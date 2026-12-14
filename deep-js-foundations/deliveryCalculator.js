class Delivery {
  constructor(id, recipient, weightKg) {
    if (typeof weightKg !== "number" || !Number.isFinite(weightKg) || weightKg <= 0) {
      throw new Error("Invalid weight value!")
    }

    this.id = id;
    this.recipient = recipient;
    this.weight = weightKg;
    this.status = "pending";
    this.cost = 10 + (2 * this.weight);
  }

  setStatus(status) {
    if (status === "pending" || status === "shipped" || status === "delivered") {
      this.status = status;
      return true;
    }

    return false;
  }

  getSummary(deliveryType, destination) {
    return `
      [${this.id}] ${deliveryType} shipment
      ${destination ? `Destination: ${destination}` : ""}
      Recipient: ${this.recipient}
      Weight: ${this.weight} kg
      Cost: ${this.cost}
      Status: ${this.status}
    `
  }
}

class StandardDelivery extends Delivery {
  getSummary() {
    return super.getSummary("Standard")
  }
}

class ExpressDelivery extends Delivery {
  constructor(id, recipient, weight) {
    super(id, recipient, weight);
    this.cost = this.cost + 15;
  }

  getSummary() {
    return super.getSummary("Express")
  }
}

class InternationalDelivery extends Delivery {
  constructor(id, recipient, weight, destination) {
    if (typeof destination !== "string" || destination.trim().length <= 0) {
      throw new Error("Invalid destination value")
    }

    super(id, recipient, weight);
    this.cost = this.cost + 30 + (5 * this.weight);
    this.destination = destination
  }

  getSummary() {
    return super.getSummary("International", this.destination);
  }
}


const standard = new StandardDelivery("S001", "Jan Kowalski", 5);

const express = new ExpressDelivery("E001", "Anna Nowak", 5);

const international = new InternationalDelivery(
  "I001",
  "John Smith",
  5,
  "United Kingdom"
);

function expectError(callback, description) {
  try {
    callback();
    console.error(`FAIL: ${description}`);
  } catch (error) {
    console.log(`PASS: ${description} - ${error.message}`);
  }
}

const invalidWeights = [
  0, -5, NaN, Infinity, "5", undefined, null
];

invalidWeights.forEach((weight) => {
  expectError(
    () => new StandardDelivery("S002", "Jan", weight),
    `Invalid weight: ${weight}`
  );
});

const invalidDestinations = [
  "", "   ", undefined, null, 123
];

invalidDestinations.forEach((destination) => {
  expectError(
    () => new InternationalDelivery("I002", "Jan", 5, destination),
    `Invalid destination: ${destination}`
  );
});

console.assert(
  new StandardDelivery("S003", "Jan", 0.5).cost === 11
);

console.assert(
  new ExpressDelivery("E003", "Jan", 10).cost === 45
);

console.assert(
  new InternationalDelivery("I003", "Jan", 10, "Germany").cost === 110
);