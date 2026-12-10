"use strict";

function Quote(client, hours, rate) {
  this.client = client;
  this.hours = hours;
  this.rate = rate;
  this.status = "draft";
}

Quote.prototype.getSummary = function () {
  return `${this.client}: ${this.hours * this.rate} PLN [${this.status}]`;
};

function createPreviewTask(quote) {
  return quote.getSummary.bind(quote);
}

function createPreviewQueue(quotes) {
  const summary = []

  for (const quote of quotes) {
    summary.push(createPreviewTask(quote));
  }

  return summary;
}

const firstQuote = new Quote("Studio Alfa", 2, 100);
const secondQuote = new Quote("Sklep Beta", 3, 80);

const firstPreview = createPreviewTask(firstQuote);
const secondPreview = createPreviewTask(secondQuote);

firstQuote.rate = 150;
secondQuote.status = "accepted";

console.log(firstPreview());
console.log(secondPreview());

firstQuote.hours = 4;

console.log(firstPreview());

const previews = createPreviewQueue([firstQuote, secondQuote]);

// previews[0] to funkcja podglądu pierwszej wyceny.
// previews[1] to funkcja podglądu drugiej wyceny.

console.log(previews[0]()); // tekst podsumowania pierwszej wyceny
console.log(previews[1]()); // tekst podsumowania drugiej wyceny