# Apply Discount Every n Orders - LeetCode 1357 Solution

## Table of Contents
- [Problem Summary](#problem-summary)
- [Constraints](#constraints)
- [Intuition](#intuition)
- [Approach](#approach)
- [Data Structures Used](#data-structures-used)
- [Operations & Behavior Summary](#operations--behavior-summary)
- [Complexity](#complexity)
- [Multi-language Solutions](#multi-language-solutions)
  - [C++](#c)
  - [Java](#java)
  - [JavaScript](#javascript)
  - [TypeScript](#typescript)
  - [Python3](#python3)
  - [Go](#go)
- [Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)](#step-by-step-detailed-explanation-c-java-javascript-typescript-python3-go)
- [Examples](#examples)
- [How to Use / Run Locally](#how-to-use--run-locally)
- [Notes & Optimizations](#notes--optimizations)
- [Author](#author)

## Problem Summary

This problem asks you to design a Cashier class for a supermarket that gives a percentage discount to every nth customer.

You are given the list of product IDs and their prices when the cashier is created. Later, each customer brings a list of product IDs and the quantities they bought. You must calculate the total bill. If the current customer is the nth, 2nth, 3nth customer and so on, you apply the given discount percentage on the entire bill.

The main methods you need to implement are the constructor that stores the discount rules and product prices, and the getBill method that returns the final amount the customer has to pay (with or without discount).

## Constraints

- 1 <= n <= 10^4
- 0 <= discount <= 100
- 1 <= products.length <= 200
- prices.length == products.length
- 1 <= products[i] <= 200
- 1 <= prices[i] <= 1000
- The elements in products are unique
- 1 <= product.length <= products.length
- amount.length == product.length
- product[j] exists in products
- 1 <= amount[j] <= 1000
- The elements of product are unique
- At most 1000 calls will be made to getBill
- Answers within 10^-5 of the actual value will be accepted

## Intuition

The first thing I noticed is that we need to count customers one by one. Every time getBill is called, a new customer is paying, so a simple counter is enough.

The second observation is that product IDs are small (only up to 200) and unique. That means looking up the price of any product can be done very fast if we store the prices in a map or a fixed-size array.

Once I have the total bill, checking whether the current customer number is divisible by n tells me whether to apply the discount formula or not. The discount formula itself is straightforward: multiply the bill by (100 - discount) / 100.

## Approach

I store three pieces of information when the Cashier is created: the value of n, the discount percentage, and a mapping from product ID to its price.

I also keep a customer counter that starts at zero.

Every time getBill is called I do the following:

1. Increase the customer counter by one.
2. Walk through the products the customer bought and calculate the full bill using the stored prices.
3. Check if the current customer number is a multiple of n.
4. If it is, apply the discount by multiplying the bill by (100 - discount) / 100.
5. Return the final amount as a floating-point number.

This keeps every operation simple and efficient.

## Data Structures Used

- A hash map (or dictionary) from product ID to price. I chose a map because product IDs are not guaranteed to be consecutive, and looking up a price must be O(1).
- A few integer variables to store n, discount, and the running customer count. These take almost no extra space.

## Operations & Behavior Summary

1. Constructor receives n, discount, products array, and prices array.
2. Store n and discount.
3. Build a price lookup table from the two parallel arrays.
4. Set customer counter to 0.
5. When getBill is called:
   - Increment the customer counter.
   - Calculate the full bill by multiplying each amount with its price.
   - If customer counter is divisible by n, scale the bill by the discount factor.
   - Return the result.

## Complexity

| Type              | Complexity | Explanation |
|-------------------|------------|-----------|
| Time Complexity   | O(m) per getBill call | m is the number of items the current customer bought. Price lookup is O(1), so the cost is linear in the size of the bill. |
| Space Complexity  | O(p)       | p is the number of products given in the constructor (at most 200). Only the price map and a few integers are stored. |

## Multi-language Solutions

### C++
```cpp
class Cashier {
public:
    int n, discount, cnt;
    unordered_map<int, int> price;
    Cashier(int n, int discount, vector<int>& products, vector<int>& prices) {
        this->n = n;
        this->discount = discount;
        cnt = 0;
        for (int i = 0; i < products.size(); i++) {
            price[products[i]] = prices[i];
        }
    }
    
    double getBill(vector<int> product, vector<int> amount) {
        cnt++;
        double bill = 0;
        for (int i = 0; i < product.size(); i++) {
            bill += (double)amount[i] * price[product[i]];
        }
        if (cnt % n == 0) {
            bill = bill * (100 - discount) / 100.0;
        }
        return bill;
    }
};

/**
 * Your Cashier object will be instantiated and called as such:
 * Cashier* obj = new Cashier(n, discount, products, prices);
 * double param_1 = obj->getBill(product,amount);
 */
```

### Java
```java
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
```

### JavaScript
```javascript
/**
 * @param {number} n
 * @param {number} discount
 * @param {number[]} products
 * @param {number[]} prices
 */
var Cashier = function(n, discount, products, prices) {
    this.n = n;
    this.discount = discount;
    this.cnt = 0;
    this.price = new Map();
    for (let i = 0; i < products.length; i++) {
        this.price.set(products[i], prices[i]);
    }
};

/** 
 * @param {number[]} product 
 * @param {number[]} amount
 * @return {number}
 */
Cashier.prototype.getBill = function(product, amount) {
    this.cnt++;
    let bill = 0;
    for (let i = 0; i < product.length; i++) {
        bill += amount[i] * this.price.get(product[i]);
    }
    if (this.cnt % this.n === 0) {
        bill = bill * (100 - this.discount) / 100;
    }
    return bill;
};

/** 
 * Your Cashier object will be instantiated and called as such:
 * var obj = new Cashier(n, discount, products, prices)
 * var param_1 = obj.getBill(product,amount)
 */
```

### TypeScript
```typescript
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
```

### Python3
```python
class Cashier:

    def __init__(self, n: int, discount: int, products: list[int], prices: list[int]):
        self.n = n
        self.discount = discount
        self.cnt = 0
        self.price = {}
        for i in range(len(products)):
            self.price[products[i]] = prices[i]

    def getBill(self, product: list[int], amount: list[int]) -> float:
        self.cnt += 1
        bill = 0.0
        for i in range(len(product)):
            bill += amount[i] * self.price[product[i]]
        if self.cnt % self.n == 0:
            bill = bill * (100 - self.discount) / 100
        return bill


# Your Cashier object will be instantiated and called as such:
# obj = Cashier(n, discount, products, prices)
# param_1 = obj.getBill(product,amount)
```

### Go
```go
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
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

In every language the idea stays the same. I create a class (or struct in Go) that holds the necessary state.

In the constructor I copy n and discount into member variables. Then I loop over the products and prices arrays and insert each pair into a map. This map becomes the only place I ever look up prices later.

The getBill method always starts by increasing the customer counter. This makes the first customer number 1, the second number 2, and so on.

Next I calculate the bill. I walk through the product array that the customer brought, look up each product’s price in the map, multiply by the amount, and keep adding to a running total. I use floating-point arithmetic so that the discount can produce a fractional result.

After the bill is ready I check whether the current customer number modulo n equals zero. If it does, I multiply the bill by (100 - discount) / 100.0. This is exactly the formula required by the problem.

Finally I return the bill. Because the problem allows a small floating-point error (10^-5), the simple double or float64 calculation is accurate enough.

The same logic works in all six languages. The only differences are syntax details: how maps are declared, how floating-point division is written, and whether the class methods are defined inside or outside the class body.

## Examples

**Example 1**

Input:  
Cashier created with n = 3, discount = 50, products = [1,2,3,4,5,6,7], prices = [100,200,300,400,300,200,100]

Calls:  
getBill([1,2], [1,2]) → 500.0 (1st customer, no discount)  
getBill([3,7], [10,10]) → 4000.0 (2nd customer, no discount)  
getBill([1,2,3,4,5,6,7], [1,1,1,1,1,1,1]) → 800.0 (3rd customer, 50% discount applied on 1600)

**Example 2**

Suppose n = 1 and discount = 100. Every customer gets a full discount, so every getBill call returns 0.0.

**Example 3**

If discount is 0, the bill is never changed. The counter still increases, but the final amount stays equal to the original subtotal.

## How to Use / Run Locally

**C++**  
Compile with g++ -std=c++17 main.cpp -o main and run ./main. Make sure the Cashier class is in the same file or properly included.

**Java**  
Save the class in Cashier.java, compile with javac Cashier.java, and run with java Main (or whatever driver class you write).

**JavaScript**  
Run with Node.js: node main.js. You can paste the Cashier constructor and methods directly into a script.

**TypeScript**  
Compile with tsc main.ts and then run the generated JavaScript with node, or use ts-node for direct execution.

**Python3**  
Simply run python3 main.py. No extra compilation step is needed.

**Go**  
Save the code in a file, then run go run main.go. Make sure the package name and function signatures match what the problem expects.

In all cases you will need a small driver that creates a Cashier object and calls getBill with sample inputs so you can verify the output.

## Notes & Optimizations

Because product IDs are limited to 200, an array of size 201 could replace the hash map and give slightly faster constant-time access. The map version is still perfectly fine given the constraints and is easier to read.

The customer counter can grow without bound, but since there are at most 1000 calls it never becomes large. Using a 64-bit integer is safe in every language.

If you want to avoid floating-point precision questions, you can keep the bill as an integer until the very end and only divide by 100 when applying the discount. The current approach is simpler and accepted by the judge.

No special handling is required for the case when discount is 0 or 100; the same formula works correctly.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
