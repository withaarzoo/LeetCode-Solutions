# Bulb Switcher Solution – LeetCode 319 Solution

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

There are n bulbs lined up in a row. All of them start turned off.

You go through n rounds. In the i-th round you toggle every i-th bulb. That means if a bulb is off you turn it on, and if it is on you turn it off.

After you finish all n rounds, you need to return how many bulbs are still on.

The classic “bulb switcher” problem asks for a fast way to count the final on bulbs without simulating every toggle, especially when n can be as large as one billion.

## Constraints

- 0 <= n <= 10^9

Because n can reach one billion, any solution that loops over all bulbs or all rounds will be too slow.

## Intuition

I started by looking at a single bulb and asking how many times it gets toggled.  
Bulb number k is toggled once for every divisor it has.  

Most numbers have divisors that come in pairs, so they are toggled an even number of times and end up off.  
Perfect squares are different. One of their divisors is repeated (the square root), so they are toggled an odd number of times and stay on.

That single observation is enough. The number of bulbs that remain on is exactly the number of perfect squares that are less than or equal to n.

## Approach

Instead of simulating the whole process I only need to count how many perfect squares exist up to n.  
That count is simply the largest integer whose square is still ≤ n, which is floor(sqrt(n)).

So the entire solution reduces to one square-root calculation and a conversion back to an integer.  
No arrays, no loops over the bulbs, no extra memory.

## Data Structures Used

None.  
The solution is pure arithmetic. It does not allocate any arrays, maps, or other containers.

## Operations & Behavior Summary

1. Receive the integer n.  
2. Compute the square root of n.  
3. Convert the floating-point result to an integer by truncating toward zero (or using floor).  
4. Return that integer.  

That integer is the answer.

## Complexity

| Complexity       | Value | Explanation |
|------------------|-------|-------------|
| Time Complexity  | O(1)  | Square-root is a constant-time math operation regardless of the size of n. |
| Space Complexity | O(1)  | Only a few local variables are used; no extra data structures. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    int bulbSwitch(int n) {
        return (int)sqrt(n);
    }
};
```

### Java
```java
class Solution {
    public int bulbSwitch(int n) {
        return (int)Math.sqrt(n);
    }
}
```

### JavaScript
```javascript
/**
 * @param {number} n
 * @return {number}
 */
var bulbSwitch = function(n) {
    return Math.floor(Math.sqrt(n));
};
```

### TypeScript
```typescript
function bulbSwitch(n: number): number {
    return Math.floor(Math.sqrt(n));
};
```

### Python3
```python
class Solution:
    def bulbSwitch(self, n: int) -> int:
        return int(n ** 0.5)
```

### Go
```go
func bulbSwitch(n int) int {
    return int(math.Sqrt(float64(n)))
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

In every language the idea is the same.

I take the square root of n.  
Most languages return a floating-point value, so I convert it back to an integer by casting or flooring.  
That integer is exactly the count of perfect squares ≤ n.

For edge cases:

- When n = 0 the square root is 0, so the answer is 0.  
- When n = 1 the square root is 1, so the answer is 1.  
- For any larger n the same formula works because the mathematical observation never changes.

There is no difference in logic across the six languages; only the syntax for obtaining the integer square root changes.

## Examples

**Example 1**  
Input: n = 3  
Output: 1  

Trace:  
- Perfect squares ≤ 3 → only 1  
- floor(sqrt(3)) ≈ floor(1.73) = 1  

**Example 2**  
Input: n = 0  
Output: 0  

Trace:  
- No bulbs exist, so the answer is zero.  
- floor(sqrt(0)) = 0  

**Example 3**  
Input: n = 1  
Output: 1  

Trace:  
- The single bulb is toggled once and stays on.  
- floor(sqrt(1)) = 1  

## How to Use / Run Locally

**C++**  
1. Save the code in a file named `main.cpp`.  
2. Compile: `g++ -std=c++17 main.cpp -o bulb`  
3. Run: `./bulb` (add a small driver that reads n and prints the result if you want interactive testing).

**Java**  
1. Save the code in `Solution.java`.  
2. Compile: `javac Solution.java`  
3. Run with a simple main method that calls `bulbSwitch(n)`.

**JavaScript**  
1. Save the code in `bulbSwitch.js`.  
2. Run with Node: `node bulbSwitch.js` (wrap the function in a short test script).

**TypeScript**  
1. Save the code in `bulbSwitch.ts`.  
2. Compile: `tsc bulbSwitch.ts`  
3. Run the generated JavaScript with Node.

**Python3**  
1. Save the code in `solution.py`.  
2. Run: `python3 solution.py` (add a few print statements to test different values of n).

**Go**  
1. Save the code in `main.go` (remember to import `"math"`).  
2. Run: `go run main.go`

## Notes & Optimizations

The mathematical insight makes the solution optimal.  
Any simulation that walks through the rounds would be O(n) or worse and would time out for n = 10^9.  

The only possible floating-point concern is precision for very large n, but the constraint is 10^9, which is well inside the safe range of double-precision square roots.  

No further optimizations are needed; the constant-time solution is already the best possible.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
