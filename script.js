// TASK #1

class Product {
  // public
  name;
  price;
  category;

  // private
  #id;

  constructor(name, price, category) {
    this.#id = Product.generateId();
    this.name = name;
    this.price = price;
    this.category = category;
  }

  static counter = 0;
  static generateId() {
    return (Product.counter += 1);
  }

  get info() {
    return `${this.name} | ${this.category} | ${this.price}$`;
  }

  set newPrice(price) {
    if (price < 0) {
      console.warn("The price cannot be less than 0!");
    } else {
      this.price = price;
    }
  }
}

// TASK #2

class Order {
  // private
  #orderId;
  #products;

  constructor() {
    this.#orderId = Order.newId();
    this.#products = [];
    this.#logOrder();
  }

  static id = 0;
  static newId() {
    return (Order.id += 1);
  }

  addProduct(product) {
    this.#products.push(product);
  }

  getTotalPrice() {
    const totalPrice = this.#products.reduce((acc, products) => {
      return (acc += products.price);
    }, 0);

    return totalPrice;
  }

  getProductCount() {
    return this.#products.length;
  }

  get summary() {
    return `Order #${
      this.#orderId
    }: ${this.getProductCount()} items, total ${this.getTotalPrice()}$`;
  }

  #logOrder() {
    console.log(`Order created: ${this.#orderId}`);
  }
}

// TASK #3

class PremiumOrder extends Order {
  constructor(discount) {
    super();
    this.discount = discount;
  }

  getTotalPrice() {
    const baseTotal = super.getTotalPrice();
    return baseTotal - (baseTotal * this.discount) / 100;
  }
}

// TASK #4

class User {
  #orders;

  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.#orders = [];
  }

  addOrder(order) {
    return this.#orders.push(order);
  }

  getOrderCount() {
    return this.#orders.length;
  }

  listOrders() {
    const result = this.#orders.forEach(order => {
      console.log(order.summary);
    });
  }

  get lastOrder() {
    if (this.#orders.length <= 0) {
      return null;
    }
    return this.#orders[this.#orders.length - 1];
  }
}

console.log("#1 Cтворіть кілька товарів (Product):");

const phone = new Product("Iphone", 800, "Electronics");
const headphones = new Product("Airpods", 300, "Accessories");

console.log(phone.info);
console.log(headphones.info);

console.log("#2 Cтворіть звичайне замовлення (Order):");
console.log("#8 Перевірте виклик приватного методу #logOrder() у Order:");

const order = new Order();
console.log(order);

console.log("#3 Cтворіть преміум замовлення (PremiumOrder):");

const premiumOrder = new PremiumOrder(10);
console.log(premiumOrder);

console.log("#4 Cтворіть користувача (User):");

const eugene = new User("Eugene", "test@gmail.com");
console.log(eugene);

console.log("#5 Перевірте додавання товарів у замовлення:");

order.addProduct(phone);
order.addProduct(headphones);
console.log(order);

console.log("#6 Перевірте роботу геттера summary:");

console.log(order.summary);

console.log("#7 Перевірте працездатність сетера price:");

console.log("Від'ємне значення: ");
phone.newPrice = -10;
console.log(phone.info);

console.log("Значення більше 0: ");
phone.newPrice = 700;
console.log(phone.info);

console.log("#9 Перевірте роботу наслідування у PremiumOrder:");

console.log("Ціна навушників зі знижкою 10%, номер замовлення змінюється:");
premiumOrder.addProduct(headphones);
console.log(premiumOrder.summary);

console.log("#10 Перевірте додавання замовлень користувачеві:");

eugene.addOrder(premiumOrder);
eugene.addOrder(order);

console.log("Виклик getOrderCount():");
console.log(eugene.getOrderCount());

console.log("Виклик listOrders():");
eugene.listOrders();

console.log("#11 Перевірте геттер lastOrder:");

console.log(eugene.lastOrder);

console.log(
  "#12 Перевірте збільшення ID через статичний лічильник Product.counter:"
);

console.log(phone);
console.log(headphones);
