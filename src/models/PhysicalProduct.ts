import Product from "./Product";

export default class PhysicalProduct extends Product {
    weight: number;
    constructor(sku: string, name: string, price: number, weight: number) {
        super(sku, name, price);
        this.weight = weight;
    }

    getPriceWithTax(): number {
        return Number((this.price * 1.1).toFixed(2));
    }

    displayDetails(): string {
        return super.displayDetails() + ` and weighs ${this.weightInKg}.`
    }

    get weightInKg (): string {
        //convert pounds into kilograms
        return `${(this.weight * 0.453592).toFixed(1)} kg`
    }
}