# Ugly Number III – LeetCode 1201 Solution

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

We are given four positive integers: n, a, b and c.  
An ugly number is any positive integer that is divisible by a or b or c (or any combination of them).  

The task is to return the nth ugly number in the sequence of all such numbers sorted in increasing order.

For example, if a = 2, b = 3, c = 5, the sequence of ugly numbers begins 2, 3, 4, 5, 6, 8, 9, 10 \ldots and the 3rd ugly number is 4.

Because n can be as large as one billion, we cannot generate the sequence one by one. We need a faster way to jump directly to the answer.

## Constraints

- 1 ≤ n, a, b, c ≤ 10⁹
- 1 ≤ a × b × c ≤ 10¹⁸
- It is guaranteed that the answer lies in the range [1, 2 × 10⁹]

## Intuition

The moment I saw the constraints I knew a linear scan would never finish in time.  
I needed a way to count how many ugly numbers exist up to any given value.  
Once I can answer that count question quickly, binary search becomes the obvious tool: I can search for the smallest number x such that the count of ugly numbers ≤ x is at least n.  

Counting multiples of a, b or c is a classic inclusion-exclusion problem, so that became the heart of the solution.

## Approach

I perform a binary search on the possible answer values.  
The search range starts at 1 and ends at 2 × 10⁹ (the upper bound given by the problem).

For any mid-point value I calculate how many numbers ≤ mid are divisible by a or b or c using the inclusion-exclusion principle:

count = mid/a + mid/b + mid/c  
  – mid/lcm(a,b) – mid/lcm(a,c) – mid/lcm(b,c)  
  + mid/lcm(a,b,c)

If the count is greater than or equal to n, I try a smaller candidate (move the right boundary).  
Otherwise I move the left boundary past mid.  

When the search ends, the left boundary is exactly the nth ugly number.

All LCM values are computed carefully with the GCD so that intermediate results never overflow a 64-bit integer.

## Data Structures Used

No extra data structures are required.  
I only keep a handful of 64-bit integers for the three numbers, their pairwise LCMs, the triple LCM, and the binary-search boundaries.  
Everything stays in constant extra space.

## Operations & Behavior Summary

1. Compute the greatest common divisors needed for the LCM calculations.  
2. Pre-calculate the four LCM values: lcm(a,b), lcm(a,c), lcm(b,c) and lcm(a,b,c).  
3. Set the binary-search range to [1, 2 × 10⁹].  
4. While the range still contains more than one value:  
   - Pick the middle value.  
   - Count how many ugly numbers are ≤ mid with inclusion-exclusion.  
   - If the count is large enough, shrink the upper half; otherwise shrink the lower half.  
5. When the loop finishes, the remaining value is the answer.

## Complexity

| Complexity       | Value              | Explanation                                                                 |
|------------------|--------------------|-----------------------------------------------------------------------------|
| Time Complexity  | O(log (2 × 10⁹))   | Binary search over a fixed range of size 2 × 10⁹. Each probe is pure arithmetic. |
| Space Complexity | O(1)               | Only a constant number of 64-bit integers are stored. No arrays or maps.    |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    long long gcd(long long x, long long y) {
        return y == 0 ? x : gcd(y, x % y);
    }
    long long lcm(long long x, long long y) {
        return x / gcd(x, y) * y;
    }
    int nthUglyNumber(int n, int a, int b, int c) {
        long long A = a, B = b, C = c;
        long long ab = lcm(A, B), ac = lcm(A, C), bc = lcm(B, C), abc = lcm(ab, C);
        long long lo = 1, hi = 2000000000;
        while (lo < hi) {
            long long mid = lo + (hi - lo) / 2;
            long long cnt = mid / A + mid / B + mid / C
                          - mid / ab - mid / ac - mid / bc
                          + mid / abc;
            if (cnt >= n) hi = mid;
            else lo = mid + 1;
        }
        return (int)lo;
    }
};
```

### Java
```java
class Solution {
    private long gcd(long x, long y) {
        return y == 0 ? x : gcd(y, x % y);
    }
    private long lcm(long x, long y) {
        return x / gcd(x, y) * y;
    }
    public int nthUglyNumber(int n, int a, int b, int c) {
        long A = a, B = b, C = c;
        long ab = lcm(A, B), ac = lcm(A, C), bc = lcm(B, C), abc = lcm(ab, C);
        long lo = 1, hi = 2000000000L;
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            long cnt = mid / A + mid / B + mid / C
                     - mid / ab - mid / ac - mid / bc
                     + mid / abc;
            if (cnt >= n) hi = mid;
            else lo = mid + 1;
        }
        return (int)lo;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var nthUglyNumber = function(n, a, b, c) {
    const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
    const lcm = (x, y) => x / gcd(x, y) * y;
    let A = a, B = b, C = c;
    let ab = lcm(A, B), ac = lcm(A, C), bc = lcm(B, C), abc = lcm(ab, C);
    let lo = 1, hi = 2000000000;
    while (lo < hi) {
        let mid = Math.floor(lo + (hi - lo) / 2);
        let cnt = Math.floor(mid / A) + Math.floor(mid / B) + Math.floor(mid / C)
                - Math.floor(mid / ab) - Math.floor(mid / ac) - Math.floor(mid / bc)
                + Math.floor(mid / abc);
        if (cnt >= n) hi = mid;
        else lo = mid + 1;
    }
    return lo;
};
```

### TypeScript
```typescript
function nthUglyNumber(n: number, a: number, b: number, c: number): number {
    const gcd = (x: number, y: number): number => y === 0 ? x : gcd(y, x % y);
    const lcm = (x: number, y: number): number => x / gcd(x, y) * y;
    let A = a, B = b, C = c;
    let ab = lcm(A, B), ac = lcm(A, C), bc = lcm(B, C), abc = lcm(ab, C);
    let lo = 1, hi = 2000000000;
    while (lo < hi) {
        let mid = Math.floor(lo + (hi - lo) / 2);
        let cnt = Math.floor(mid / A) + Math.floor(mid / B) + Math.floor(mid / C)
                - Math.floor(mid / ab) - Math.floor(mid / ac) - Math.floor(mid / bc)
                + Math.floor(mid / abc);
        if (cnt >= n) hi = mid;
        else lo = mid + 1;
    }
    return lo;
};
```

### Python3
```python
class Solution:
    def nthUglyNumber(self, n: int, a: int, b: int, c: int) -> int:
        def gcd(x, y):
            return x if y == 0 else gcd(y, x % y)
        def lcm(x, y):
            return x // gcd(x, y) * y
        A, B, C = a, b, c
        ab = lcm(A, B)
        ac = lcm(A, C)
        bc = lcm(B, C)
        abc = lcm(ab, C)
        lo, hi = 1, 2 * 10**9
        while lo < hi:
            mid = lo + (hi - lo) // 2
            cnt = (mid // A + mid // B + mid // C
                   - mid // ab - mid // ac - mid // bc
                   + mid // abc)
            if cnt >= n:
                hi = mid
            else:
                lo = mid + 1
        return lo
```

### Go
```go
func nthUglyNumber(n int, a int, b int, c int) int {
    gcd := func(x, y int64) int64 {
        for y != 0 {
            x, y = y, x%y
        }
        return x
    }
    lcm := func(x, y int64) int64 {
        return x / gcd(x, y) * y
    }
    A, B, C := int64(a), int64(b), int64(c)
    ab := lcm(A, B)
    ac := lcm(A, C)
    bc := lcm(B, C)
    abc := lcm(ab, C)
    lo, hi := int64(1), int64(2000000000)
    for lo < hi {
        mid := lo + (hi-lo)/2
        cnt := mid/A + mid/B + mid/C - mid/ab - mid/ac - mid/bc + mid/abc
        if cnt >= int64(n) {
            hi = mid
        } else {
            lo = mid + 1
        }
    }
    return int(lo)
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

I begin by writing two tiny helper functions.  
The first returns the greatest common divisor of two numbers using the Euclidean algorithm.  
The second returns their least common multiple. I always divide before multiplying so the intermediate product stays inside a 64-bit integer.

Next I convert a, b and c into 64-bit variables (or keep them as numbers in languages that already use big integers).  
I compute the four LCM values once, outside the main loop, so every binary-search probe stays cheap.

The binary search itself is straightforward.  
I keep a left pointer starting at 1 and a right pointer starting at two billion.  
While left is strictly less than right I calculate the middle value.  
I then apply the inclusion-exclusion formula to count how many ugly numbers exist up to that middle value.  
All divisions are integer divisions, which automatically give the correct floor counts.

If the count is already ≥ n, the answer cannot be larger than mid, so I pull the right pointer down to mid.  
Otherwise the answer must be larger, so I push the left pointer to mid + 1.  

When the two pointers finally meet, left holds the smallest number that has at least n ugly numbers ≤ itself.  
That number is exactly the nth ugly number, and I return it.

The same logic is used in every language. The only differences are the syntax for 64-bit integers and the way integer division is written.

## Examples

**Example 1**  
Input: n = 3, a = 2, b = 3, c = 5  
Ugly numbers: 2, 3, 4, 5, 6, 8, 9, 10 \ldots  
The 3rd number is 4.  

**Example 2**  
Input: n = 4, a = 2, b = 3, c = 4  
Ugly numbers: 2, 3, 4, 6, 8, 9, 10, 12 \ldots  
The 4th number is 6.  

**Example 3**  
Input: n = 5, a = 2, b = 11, c = 13  
Ugly numbers: 2, 4, 6, 8, 10, 11, 12, 13 \ldots  
The 5th number is 10.

In each case the binary search quickly homes in on the correct value by repeatedly counting how many multiples exist below the current mid-point.

## How to Use / Run Locally

**C++**  
```bash
g++ -std=c++17 solution.cpp -o solution
./solution
```

**Java**  
```bash
javac Solution.java
java Solution
```

**JavaScript**  
```bash
node solution.js
```

**TypeScript**  
```bash
tsc solution.ts
node solution.js
```

**Python3**  
```bash
python3 solution.py
```

**Go**  
```bash
go run solution.go
```

Replace the empty function bodies with the actual code, then compile and run as shown above.  
You can add a simple main function that reads four integers and prints the result to test the solution.

## Notes & Optimizations

- The upper bound of 2 × 10⁹ is safe because the problem statement guarantees the answer never exceeds it.  
- Overflow is the only real danger. Always compute LCM as (x / gcd) * y and use 64-bit integers.  
- An alternative approach is to generate the sequence with a min-heap, but that would be O(n log n) and far too slow for n = 10⁹.  
- The binary-search + inclusion-exclusion method is optimal for the given constraints and runs in well under a millisecond.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
