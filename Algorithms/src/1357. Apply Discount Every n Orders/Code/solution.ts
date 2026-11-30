class Cashier {
    private n: number;
    private discount: number;
    private cnt: number;
    private price: Map<number, number>;
    constructor(n: number, discount: number, products: number[], prices: number[]) {
        this.n = n;
        this.discount = discount;
        this.cnt = 0;
        this.price = new Map();
        for (let i = 0; i < products.length; i++) {
            this.price.set(products[i], prices[i]);
        }
    }

    getBill(product: number[], amount: number[]): number {
        this.cnt++;
        let bill = 0;
        for (let i = 0; i < product.length; i++) {
            bill += amount[i] * this.price.get(product[i])!;
        }
        if (this.cnt % this.n === 0) {
            bill = bill * (100 - this.discount) / 100;
        }
        return bill;
    }
}

/**
 * Your Cashier object will be instantiated and called as such:
 * var obj = new Cashier(n, discount, products, prices)
 * var param_1 = obj.getBill(product,amount)
 */