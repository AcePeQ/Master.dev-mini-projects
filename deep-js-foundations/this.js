const company = {
  name: "Firma",
  team: {
    name: "Zespół",
    readName() {
      return this.name;
    },
  },
};

const partner = {
  name: "Partner",
  readName: company.team.readName,
};

console.log(company.team.readName());
console.log(partner.readName());
console.log(partner.readName.call(company));


/*
Czy miejsce pierwotnego zapisania readName wiąże tę funkcję na stałe z company.team?
Nie, wszystko zależy w jaki sposób wywołamy daną funkcję

ConsoleLogi:
1. "Zespół"
2. "Partner"
3. "Firma"
*/

function changeStock(amount) {
  const nextStock = this.stock + amount;

  if (nextStock < 0) return false;

  this.stock = nextStock;
  return nextStock;
}


const cables = {
  stock: 10,
  changeStock,
};

const chargers = {
  stock: 3,
  changeStock,
};

const keyboards = {
  stock: 5,
};

console.log(cables.changeStock(-2));           // 8
console.log(chargers.changeStock(-4));         // false
console.log(changeStock.call(keyboards, 2));   // 7


"use strict";

function runOperation(operation) {
  return operation();
}

const account = {
  balance: 100,

  getBalance() {
    return this.balance;
  },
};

console.log(runOperation(function () {
  const result = account.getBalance.call(account);
  return result;
}));

/*
  Wyjaśnij przyczynę błędu i napraw ostatnią linię, zmieniając wyłącznie argument przekazywany do runOperation.

  Błąd jest taki że jeżeli funkcje przekazemy jako callback to gubi ona swoj context this
*/