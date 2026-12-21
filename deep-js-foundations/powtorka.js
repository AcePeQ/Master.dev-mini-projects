class Product {
  constructor(id, quantity) {
    this.id = id;
    this.quantity = quantity;
  }
}

class Electronics extends Product { }

class Warehouse {
  constructor() {
    this.products = [];
  }

  addProduct(product) {
    if (!(product instanceof Product)) return false;
    if (this.products.some(productItem => productItem.id === product.id)) return false;
    if (!Number.isInteger(product.quantity)) return false;

    this.products.push(product);
    return true;
  }

  getAvailableProducts() {
    return this.products.filter(product => product.quantity > 0).map(product => {
      const { id, quantity } = product;
      return { id, quantity }
    })
  }
}