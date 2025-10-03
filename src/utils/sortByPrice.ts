import Product from "../models/Product";

export function sortByPrice (products: Product[]): void {
    products.sort((product1: Product, product2: Product) => product1.price - product2.price)
}