const CartBehaviour = {
  init(customer) {
    this.customer = customer;
    this.cart = [];
  },
  addItem(name, price) {
    this.cart.push({ name, price })
  },
  getTotal() {
    return this.cart.reduce((acc, item) => acc + item.price, 0);
  }
}

const client1 = Object.create(CartBehaviour);
const client2 = Object.create(CartBehaviour);

client1.init("Maciek");
client2.init("Jacek");

console.log(client1);