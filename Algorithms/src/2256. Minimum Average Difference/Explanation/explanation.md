# Minimum Average Difference - LeetCode 2256 Solution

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

You are given a 0-indexed integer array called `nums` of length `n`.  

For every index `i`, you need to find the average of the first `i + 1` elements and the average of the remaining `n - i - 1` elements. Both averages must be rounded down using integer division. Then take the absolute difference between those two averages.  

Your task is to return the index that produces the smallest average difference. If several indices give the same minimum difference, return the smallest index among them.  

This is a classic LeetCode array problem that appears frequently in coding interviews under the name Minimum Average Difference.

## Constraints

- `1 <= nums.length <= 10^5`
- `0 <= nums[i] <= 10^5`

The large upper bound on the array length means any solution slower than linear time will time out.

## Intuition

The first thing that stands out is that calculating averages from scratch for every index would cost O(n²) time, which is far too slow for n = 10⁵.  

I realized I only need two running pieces of information at every step: the sum of the left part and the sum of the right part. If I compute the total sum of the array once, then the right sum is simply total minus left sum. That single observation turns the whole problem into a clean O(n) pass.

## Approach

1. Calculate the total sum of the entire array in one pass.  
2. Walk from left to right while maintaining a running left sum.  
3. At each index `i`:
   - Left average = left sum divided by (i + 1)  
   - Right average = 0 if nothing is left on the right, otherwise (total − left sum) divided by the remaining count  
4. Compute the absolute difference of the two averages.  
5. Keep track of the smallest difference seen so far and the corresponding index.  
6. When the loop ends, return that index.

This approach uses only constant extra memory and a single linear scan after the initial sum calculation.

## Data Structures Used

- A simple integer array (the input itself).  
- A few scalar variables to store the total sum, running left sum, current minimum difference, and the answer index.  

No extra arrays, maps, or trees are required. The solution stays O(1) in extra space.

## Operations & Behavior Summary

- First, accumulate the total sum of every element.  
- Initialize left sum to zero and the best difference to a very large value.  
- For each index from 0 to n − 1:  
  – Add the current element to the left sum.  
  – Compute left average with integer division.  
  – Compute right average (or set it to zero when the right side is empty).  
  – Take the absolute difference.  
  – If the difference is strictly smaller than the best difference found so far, update both the best difference and the answer index.  
- After the final index is processed, the answer index holds the required result.

## Complexity

| Metric            | Value | Explanation |
|-------------------|-------|-------------|
| Time Complexity   | O(n)  | One pass to compute the total sum and one pass to evaluate every index. |
| Space Complexity  | O(1)  | Only a constant number of variables are used regardless of input size. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    int minimumAverageDifference(vector<int>& nums) {
        int n = nums.size();
        long long total = 0;
        for (int x : nums) total += x;
        long long left = 0;
        long long minDiff = LLONG_MAX;
        int ans = 0;
        for (int i = 0; i < n; ++i) {
            left += nums[i];
            long long leftAvg = left / (i + 1);
            long long rightAvg = 0;
            if (i != n - 1) {
                rightAvg = (total - left) / (n - i - 1);
            }
            long long diff = abs(leftAvg - rightAvg);
            if (diff < minDiff) {
                minDiff = diff;
                ans = i;
            }
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public int minimumAverageDifference(int[] nums) {
        int n = nums.length;
        long total = 0;
        for (int x : nums) total += x;
        long left = 0;
        long minDiff = Long.MAX_VALUE;
        int ans = 0;
        for (int i = 0; i < n; i++) {
            left += nums[i];
            long leftAvg = left / (i + 1);
            long rightAvg = 0;
            if (i != n - 1) {
                rightAvg = (total - left) / (n - i - 1);
            }
            long diff = Math.abs(leftAvg - rightAvg);
            if (diff < minDiff) {
                minDiff = diff;
                ans = i;
            }
        }
        return ans;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function(nums) {
    const n = nums.length;
    let total = 0;
    for (const x of nums) total += x;
    let left = 0;
    let minDiff = Infinity;
    let ans = 0;
    for (let i = 0; i < n; i++) {
        left += nums[i];
        const leftAvg = Math.floor(left / (i + 1));
        let rightAvg = 0;
        if (i !== n - 1) {
            rightAvg = Math.floor((total - left) / (n - i - 1));
        }
        const diff = Math.abs(leftAvg - rightAvg);
        if (diff < minDiff) {
            minDiff = diff;
            ans = i;
        }
    }
    return ans;
};
```

### TypeScript
```typescript
function minimumAverageDifference(nums: number[]): number {
    const n = nums.length;
    let total = 0;
    for (const x of nums) total += x;
    let left = 0;
    let minDiff = Infinity;
    let ans = 0;
    for (let i = 0; i < n; i++) {
        left += nums[i];
        const leftAvg = Math.floor(left / (i + 1));
        let rightAvg = 0;
        if (i !== n - 1) {
            rightAvg = Math.floor((total - left) / (n - i - 1));
        }
        const diff = Math.abs(leftAvg - rightAvg);
        if (diff < minDiff) {
            minDiff = diff;
            ans = i;
        }
    }
    return ans;
};
```

### Python3
```python
class Solution:
    def minimumAverageDifference(self, nums: list[int]) -> int:
        n = len(nums)
        total = sum(nums)
        left = 0
        min_diff = float('inf')
        ans = 0
        for i in range(n):
            left += nums[i]
            left_avg = left // (i + 1)
            right_avg = 0
            if i != n - 1:
                right_avg = (total - left) // (n - i - 1)
            diff = abs(left_avg - right_avg)
            if diff < min_diff:
                min_diff = diff
                ans = i
        return ans
```

### Go
```go
func minimumAverageDifference(nums []int) int {
    n := len(nums)
    var total int64
    for _, x := range nums {
        total += int64(x)
    }
    var left int64
    minDiff := int64(1<<63 - 1)
    ans := 0
    for i := 0; i < n; i++ {
        left += int64(nums[i])
        leftAvg := left / int64(i+1)
        var rightAvg int64
        if i != n-1 {
            rightAvg = (total - left) / int64(n-i-1)
        }
        diff := leftAvg - rightAvg
        if diff < 0 {
            diff = -diff
        }
        if diff < minDiff {
            minDiff = diff
            ans = i
        }
    }
    return ans
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

Across all six languages the logic is identical; only the syntax changes.

I start by storing the length of the array so I never have to look it up again.  

Next I compute the total sum. Because the maximum possible sum is 10⁵ × 10⁵ = 10¹⁰, I use a 64-bit integer type in every language (long long in C++, long in Java, number in JavaScript/TypeScript, int in Python which is arbitrary precision, and int64 in Go).  

I keep a running left sum that begins at zero. I also keep a variable that stores the smallest difference seen so far and another that stores the index that produced it.  

Inside the main loop I add the current element to the left sum. The left average is then simply left sum integer-divided by (i + 1). Integer division automatically floors the result, which matches the problem statement.  

For the right average I check whether any elements remain after the current index. If the index is the last one, the right average is defined as zero. Otherwise I subtract the left sum from the total and divide by the remaining count.  

I take the absolute value of the difference between the two averages. Whenever this difference is strictly smaller than the best difference recorded so far, I update both the best difference and the answer index. Because the update happens only on a strictly smaller value, the earliest index is automatically preferred when differences are equal.  

After the loop finishes I simply return the stored answer index. The same sequence of steps is followed in every language implementation.

## Examples

**Example 1**  
Input: `nums = [2, 5, 3, 9, 5, 3]`  
Output: `3`  

Trace:  
- Index 0 → |2 − 5| = 3  
- Index 1 → |3 − 5| = 2  
- Index 2 → |3 − 5| = 2  
- Index 3 → |4 − 4| = 0  ← minimum  
- Index 4 → |4 − 3| = 1  
- Index 5 → |4 − 0| = 4  

**Example 2**  
Input: `nums = [0]`  
Output: `0`  

Only one possible index exists, and the difference is |0 − 0| = 0.

**Example 3**  
Input: `nums = [1, 2, 3, 4, 5]`  
The algorithm evaluates every possible split and returns the index that yields the smallest absolute average difference.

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

Replace the empty function bodies with the code from the Multi-language Solutions section before compiling or running.

## Notes & Optimizations

- The solution already runs in optimal linear time and constant extra space.  
- Be careful with integer overflow; always use 64-bit integers for the sums.  
- The empty right-side case (when i equals n − 1) must be handled explicitly, otherwise a division by zero occurs.  
- Because we update the answer only when a strictly smaller difference is found, the smallest index is returned automatically on ties.  
- An alternative approach using two prefix-sum arrays is possible but uses more memory and is unnecessary.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
