function createShipment(id) {
  "use strict";

  return {
    id,
    status: "new",

    makePreview() {
      return () => `${this.id}: ${this.status}`;
    },
  };
}

const shipment = createShipment("PKG-104");
const preview = shipment.makePreview();

shipment.status = "sent";

console.log(preview());

console.log(
  preview.call({ id: "OTHER", status: "cancelled" })
);

shipment.status = "delivered";

console.log(preview());