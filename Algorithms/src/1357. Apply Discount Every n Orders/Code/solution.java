class Cashier {
    int n, discount, cnt;
    Map<Integer, Integer> price;
    public Cashier(int n, int discount, int[] products, int[] prices) {
        this.n = n;
        this.discount = discount;
        cnt = 0;
        price = new HashMap<>();
        for (int i = 0; i < products.length; i++) {
            price.put(products[i], prices[i]);
        }
    }
    
    public double getBill(int[] product, int[] amount) {
        cnt++;
        double bill = 0;
        for (int i = 0; i < product.length; i++) {
            bill += (double)amount[i] * price.get(product[i]);
        }
        if (cnt % n == 0) {
            bill = bill * (100 - discount) / 100.0;
        }
        return bill;
    }
}

/**
 * Your Cashier object will be instantiated and called as such:
 * Cashier obj = new Cashier(n, discount, products, prices);
 * double param_1 = obj.getBill(product,amount);
 */