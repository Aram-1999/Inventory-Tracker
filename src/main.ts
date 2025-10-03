import PhysicalProduct from "./models/PhysicalProduct";
import DigitalProduct from "./models/DigitalProduct";
import { calculateTax } from "./utils/taxCalculator";
import { sortByPrice } from "./utils/sortByPrice";
import type Product from "./models/Product";

const book = new PhysicalProduct('P120', 'The Fade', 20, 0.3);
const pumpkin = new PhysicalProduct('P317', 'Halloween Pumpkin', 9, 12)
const lamp = new PhysicalProduct('L182', 'Nightstand Lamp', 25, 3);

const ebook = new DigitalProduct('P1201', 'The Fade', 9, 324_000);
const onlineCourse = new DigitalProduct('O250', 'Scrimba', 180, 2_543_429);

const products: Product[] = [book, pumpkin, lamp, ebook, onlineCourse]
sortByPrice(products)

for (let product of products){
  if (product instanceof DigitalProduct) {
    if (product.sku === 'P1201') {
      product.applyDiscount(0.2)
    }
  }
  console.log(product.displayDetails() + ` The final price including taxes is $${calculateTax(product)}.`)
}