import { Product } from "./product";
import { Cart } from "./cart";

const product1 = new Product(1, "Laptop", 52000);
const product2 = new Product(2, "keyboard", 1500);
const product3 = new Product(3, "HDMICable", 500);

const cart =new Cart();
cart.additem(product1);
cart.additem(product2);
cart.additem(product3);

console.log("cart_items : ", cart.getItems());
console.log("Total : ", cart.gettotal());

