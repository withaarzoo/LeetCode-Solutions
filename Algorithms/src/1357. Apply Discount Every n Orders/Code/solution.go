type Cashier struct {
    n        int
    discount int
    cnt      int
    price    map[int]int
}


func Constructor(n int, discount int, products []int, prices []int) Cashier {
    p := make(map[int]int)
    for i := 0; i < len(products); i++ {
        p[products[i]] = prices[i]
    }
    return Cashier{n: n, discount: discount, cnt: 0, price: p}
}


func (this *Cashier) GetBill(product []int, amount []int) float64 {
    this.cnt++
    bill := 0.0
    for i := 0; i < len(product); i++ {
        bill += float64(amount[i]) * float64(this.price[product[i]])
    }
    if this.cnt%this.n == 0 {
        bill = bill * float64(100-this.discount) / 100.0
    }
    return bill
}


/**
 * Your Cashier object will be instantiated and called as such:
 * obj := Constructor(n, discount, products, prices);
 * param_1 := obj.GetBill(product,amount);
 */