function createNotificationCenter(customerName) {
  let sentCount = 0;

  function setCustomerName(name) {
    customerName = name;
  }

  function prepare(orderId, status) {
    return function () {
      sentCount++;
      return `${customerName}: zamówienie #${orderId} - ${status}`;
    }
  }

  function getSentCount() {
    return sentCount;
  }

  return {
    setCustomerName,
    prepare,
    getSentCount,
  }
}

const center = createNotificationCenter("Ola");

const notifyCreated = center.prepare(101, "przyjęte");
const notifyReady = center.prepare(102, "gotowe do odbioru");

console.log(center.getSentCount()); // 0

center.setCustomerName("Jan");

console.log(notifyCreated());
// "Jan: zamówienie #101 — przyjęte"

center.setCustomerName("Ewa");

console.log(notifyReady());
// "Ewa: zamówienie #102 — gotowe do odbioru"

console.log(notifyCreated());
// "Ewa: zamówienie #101 — przyjęte"

console.log(center.getSentCount()); // 3

const otherCenter = createNotificationCenter("Tomek");
console.log(otherCenter.getSentCount()); // 0