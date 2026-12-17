# Longest Arithmetic Sequence After Changing At Most One Element - LeetCode 3872 Solution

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

You are given an integer array called `nums`.  

A subarray is called arithmetic when the difference between every pair of consecutive elements stays the same.  

You are allowed to change at most one element in the whole array to any integer you like. After that single change (or no change at all), you must pick the longest possible arithmetic subarray.  

Return the length of that longest arithmetic subarray.

This is a classic array problem that appears in coding interviews and online judges. The goal is to find the maximum length of an arithmetic progression subarray while using at most one replacement.

## Constraints

- 4 <= nums.length <= 10^5
- 1 <= nums[i] <= 10^5

Because the array can be as large as 100,000 elements, any solution that uses nested loops over the whole array will be too slow. We need a linear or near-linear approach.

## Intuition

When I first looked at the problem I realized two simple facts:

1. Without any change the longest arithmetic piece can be found with a single left-to-right scan that keeps track of the current common difference.
2. Changing one number can do two useful things: it can extend an already good run by one more element, or it can act as a bridge that joins a good run on the left with a good run on the right.

That observation led me to pre-compute, for every index, how far an arithmetic sequence can stretch ending at that index and how far it can stretch starting from that index. Once those two pieces of information are ready, checking every possible place where I might change a value becomes straightforward and fast.

## Approach

I build two helper arrays:

- `L[i]` stores the length of the longest arithmetic subarray that ends at index `i`.
- `R[i]` stores the length of the longest arithmetic subarray that starts at index `i`.

Both arrays are filled in a single pass. For `L` I walk from left to right and keep extending the run whenever the newest difference matches the previous one. For `R` I do the same walk from right to left.

After the two arrays exist I consider three kinds of answers:

- The best answer that needs zero changes (simply the maximum value stored in `L` or `R`).
- Answers obtained by extending a left run one step further by changing the next element.
- Answers obtained by extending a right run one step further by changing the previous element.
- Answers obtained by changing an interior element so that it becomes the perfect middle value between a left run and a right run. The forced common difference is `(nums[i+1] - nums[i-1]) / 2`. If that difference is an integer and both sides already use (or can safely use) the same difference, I can glue the two sides together.

I keep the largest length found among all these candidates.

## Data Structures Used

- Two ordinary integer arrays `L` and `R` of the same length as the input.  
  They store the longest arithmetic lengths ending at and starting from every index.  
  Plain arrays are enough because we only need constant-time access and a single linear fill.

No extra maps, sets or advanced structures are required. Everything stays O(n) in both time and memory.

## Operations & Behavior Summary

1. Fill `L` from left to right.  
   Start with `L[0] = 1`, `L[1] = 2`.  
   For every later index, if the newest difference equals the previous difference, extend the length; otherwise start a fresh length of 2.

2. Fill `R` from right to left using the same idea.

3. Record the maximum value already present in `L` (no change needed).

4. For every position that is not the last element, consider extending the left run by one (change the next element).

5. For every position that is not the first element, consider extending the right run by one (change the previous element).

6. For every interior index `i`:
   - Compute the candidate difference forced by the two neighbours.
   - If the difference is not an integer, skip.
   - Decide how much of the left run can be kept (the whole run only if its own difference already matches).
   - Decide how much of the right run can be kept the same way.
   - Add left length + 1 (the changed middle) + right length and keep the maximum.

7. Return the global maximum length.

## Complexity

| Complexity | Value | Explanation |
|------------|-------|-------------|
| Time       | O(n)  | Two linear passes to build `L` and `R`, plus one more linear pass over all possible change positions. |
| Space      | O(n)  | Two auxiliary arrays of size n. No other significant memory is used. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    int longestArithmetic(vector<int>& nums) {
        int n = nums.size();
        vector<int> L(n), R(n);
        L[0] = 1;
        L[1] = 2;
        for (int i = 2; i < n; i++) {
            if (nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2])
                L[i] = L[i - 1] + 1;
            else
                L[i] = 2;
        }
        R[n - 1] = 1;
        R[n - 2] = 2;
        for (int i = n - 3; i >= 0; i--) {
            if (nums[i + 1] - nums[i] == nums[i + 2] - nums[i + 1])
                R[i] = R[i + 1] + 1;
            else
                R[i] = 2;
        }
        int ans = 0;
        for (int i = 0; i < n; i++) ans = max(ans, L[i]);
        for (int i = 0; i < n - 1; i++) ans = max(ans, L[i] + 1);
        for (int i = 1; i < n; i++) ans = max(ans, R[i] + 1);
        for (int i = 1; i < n - 1; i++) {
            if ((nums[i + 1] - nums[i - 1]) % 2 != 0) continue;
            int d = (nums[i + 1] - nums[i - 1]) / 2;
            int left = 1;
            if (L[i - 1] >= 2 && nums[i - 1] - nums[i - 2] == d)
                left = L[i - 1];
            int right = 1;
            if (R[i + 1] >= 2 && nums[i + 2] - nums[i + 1] == d)
                right = R[i + 1];
            ans = max(ans, left + 1 + right);
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public int longestArithmetic(int[] nums) {
        int n = nums.length;
        int[] L = new int[n];
        int[] R = new int[n];
        L[0] = 1;
        L[1] = 2;
        for (int i = 2; i < n; i++) {
            if (nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2])
                L[i] = L[i - 1] + 1;
            else
                L[i] = 2;
        }
        R[n - 1] = 1;
        R[n - 2] = 2;
        for (int i = n - 3; i >= 0; i--) {
            if (nums[i + 1] - nums[i] == nums[i + 2] - nums[i + 1])
                R[i] = R[i + 1] + 1;
            else
                R[i] = 2;
        }
        int ans = 0;
        for (int i = 0; i < n; i++) ans = Math.max(ans, L[i]);
        for (int i = 0; i < n - 1; i++) ans = Math.max(ans, L[i] + 1);
        for (int i = 1; i < n; i++) ans = Math.max(ans, R[i] + 1);
        for (int i = 1; i < n - 1; i++) {
            if ((nums[i + 1] - nums[i - 1]) % 2 != 0) continue;
            int d = (nums[i + 1] - nums[i - 1]) / 2;
            int left = 1;
            if (L[i - 1] >= 2 && nums[i - 1] - nums[i - 2] == d)
                left = L[i - 1];
            int right = 1;
            if (R[i + 1] >= 2 && nums[i + 2] - nums[i + 1] == d)
                right = R[i + 1];
            ans = Math.max(ans, left + 1 + right);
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
var longestArithmetic = function(nums) {
    const n = nums.length;
    const L = new Array(n);
    const R = new Array(n);
    L[0] = 1;
    L[1] = 2;
    for (let i = 2; i < n; i++) {
        if (nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2])
            L[i] = L[i - 1] + 1;
        else
            L[i] = 2;
    }
    R[n - 1] = 1;
    R[n - 2] = 2;
    for (let i = n - 3; i >= 0; i--) {
        if (nums[i + 1] - nums[i] === nums[i + 2] - nums[i + 1])
            R[i] = R[i + 1] + 1;
        else
            R[i] = 2;
    }
    let ans = 0;
    for (let i = 0; i < n; i++) ans = Math.max(ans, L[i]);
    for (let i = 0; i < n - 1; i++) ans = Math.max(ans, L[i] + 1);
    for (let i = 1; i < n; i++) ans = Math.max(ans, R[i] + 1);
    for (let i = 1; i < n - 1; i++) {
        if ((nums[i + 1] - nums[i - 1]) % 2 !== 0) continue;
        const d = (nums[i + 1] - nums[i - 1]) / 2;
        let left = 1;
        if (L[i - 1] >= 2 && nums[i - 1] - nums[i - 2] === d)
            left = L[i - 1];
        let right = 1;
        if (R[i + 1] >= 2 && nums[i + 2] - nums[i + 1] === d)
            right = R[i + 1];
        ans = Math.max(ans, left + 1 + right);
    }
    return ans;
};
```

### TypeScript
```typescript
function longestArithmetic(nums: number[]): number {
    const n = nums.length;
    const L = new Array(n);
    const R = new Array(n);
    L[0] = 1;
    L[1] = 2;
    for (let i = 2; i < n; i++) {
        if (nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2])
            L[i] = L[i - 1] + 1;
        else
            L[i] = 2;
    }
    R[n - 1] = 1;
    R[n - 2] = 2;
    for (let i = n - 3; i >= 0; i--) {
        if (nums[i + 1] - nums[i] === nums[i + 2] - nums[i + 1])
            R[i] = R[i + 1] + 1;
        else
            R[i] = 2;
    }
    let ans = 0;
    for (let i = 0; i < n; i++) ans = Math.max(ans, L[i]);
    for (let i = 0; i < n - 1; i++) ans = Math.max(ans, L[i] + 1);
    for (let i = 1; i < n; i++) ans = Math.max(ans, R[i] + 1);
    for (let i = 1; i < n - 1; i++) {
        if ((nums[i + 1] - nums[i - 1]) % 2 !== 0) continue;
        const d = (nums[i + 1] - nums[i - 1]) / 2;
        let left = 1;
        if (L[i - 1] >= 2 && nums[i - 1] - nums[i - 2] === d)
            left = L[i - 1];
        let right = 1;
        if (R[i + 1] >= 2 && nums[i + 2] - nums[i + 1] === d)
            right = R[i + 1];
        ans = Math.max(ans, left + 1 + right);
    }
    return ans;
};
```

### Python3
```python
class Solution:
    def longestArithmetic(self, nums: List[int]) -> int:
        n = len(nums)
        L = [0] * n
        R = [0] * n
        L[0] = 1
        L[1] = 2
        for i in range(2, n):
            if nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2]:
                L[i] = L[i - 1] + 1
            else:
                L[i] = 2
        R[n - 1] = 1
        R[n - 2] = 2
        for i in range(n - 3, -1, -1):
            if nums[i + 1] - nums[i] == nums[i + 2] - nums[i + 1]:
                R[i] = R[i + 1] + 1
            else:
                R[i] = 2
        ans = 0
        for i in range(n):
            ans = max(ans, L[i])
        for i in range(n - 1):
            ans = max(ans, L[i] + 1)
        for i in range(1, n):
            ans = max(ans, R[i] + 1)
        for i in range(1, n - 1):
            if (nums[i + 1] - nums[i - 1]) % 2 != 0:
                continue
            d = (nums[i + 1] - nums[i - 1]) // 2
            left = 1
            if L[i - 1] >= 2 and nums[i - 1] - nums[i - 2] == d:
                left = L[i - 1]
            right = 1
            if R[i + 1] >= 2 and nums[i + 2] - nums[i + 1] == d:
                right = R[i + 1]
            ans = max(ans, left + 1 + right)
        return ans
```

### Go
```go
func longestArithmetic(nums []int) int {
    n := len(nums)
    L := make([]int, n)
    R := make([]int, n)
    L[0] = 1
    L[1] = 2
    for i := 2; i < n; i++ {
        if nums[i]-nums[i-1] == nums[i-1]-nums[i-2] {
            L[i] = L[i-1] + 1
        } else {
            L[i] = 2
        }
    }
    R[n-1] = 1
    R[n-2] = 2
    for i := n - 3; i >= 0; i-- {
        if nums[i+1]-nums[i] == nums[i+2]-nums[i+1] {
            R[i] = R[i+1] + 1
        } else {
            R[i] = 2
        }
    }
    ans := 0
    for i := 0; i < n; i++ {
        if L[i] > ans {
            ans = L[i]
        }
    }
    for i := 0; i < n-1; i++ {
        if L[i]+1 > ans {
            ans = L[i] + 1
        }
    }
    for i := 1; i < n; i++ {
        if R[i]+1 > ans {
            ans = R[i] + 1
        }
    }
    for i := 1; i < n-1; i++ {
        if (nums[i+1]-nums[i-1])%2 != 0 {
            continue
        }
        d := (nums[i+1] - nums[i-1]) / 2
        left := 1
        if L[i-1] >= 2 && nums[i-1]-nums[i-2] == d {
            left = L[i-1]
        }
        right := 1
        if R[i+1] >= 2 && nums[i+2]-nums[i+1] == d {
            right = R[i+1]
        }
        if left+1+right > ans {
            ans = left + 1 + right
        }
    }
    return ans
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The logic is identical in every language; only the syntax changes.

First I allocate two arrays of size n.  

I set the base cases for the leftmost two positions of `L` and the rightmost two positions of `R`.  

Then I walk forward for `L`. At each new index I look at the difference between the current element and the previous one. If that difference is the same as the difference used by the run that already ends at the previous index, I simply add one to the previous length. Otherwise the arithmetic property broke, so the longest run that can end here is just the two-element pair.

I do the symmetric walk for `R` starting from the right end of the array.

Once both arrays are ready I already know the best answer that needs no change at all. I also know that any good run can be extended by exactly one extra element if I am willing to change the next (or previous) value. Those candidates are checked with two simple loops.

The most interesting part is the interior loop. For every index that has both a left neighbour and a right neighbour I calculate the difference that the middle value would have to produce. If that difference is not an integer I cannot place an integer in the middle, so I move on. When the difference is valid I check whether the left run already uses exactly that difference. If it does I may keep the whole left length; if not I can still keep a single left element. The same test is performed on the right side. Adding the three pieces gives a possible answer that uses exactly one change.

Because every candidate is examined and the largest one is kept, the final returned value is optimal.

Edge cases such as the shortest allowed array (length 4) and arrays that are already fully arithmetic are handled naturally by the same logic.

## Examples

**Example 1**  
Input: `nums = [9, 7, 5, 10, 1]`  
Output: `5`  

Trace:  
- Without change the longest run is `[9, 7, 5]` (length 3).  
- Changing the value 10 to 3 produces the array `[9, 7, 5, 3, 1]`.  
- The whole array is now arithmetic with common difference -2, so the answer becomes 5.

**Example 2**  
Input: `nums = [1, 2, 6, 7]`  
Output: `3`  

Trace:  
- Changing the first element to -2 produces `[-2, 2, 6, 7]`.  
- The subarray `[-2, 2, 6]` has common difference 4 and length 3.  
- No longer arithmetic subarray can be obtained with a single change.

**Example 3**  
Input: `nums = [1, 3, 5, 7]`  
Output: `4`  

Trace:  
- The array is already arithmetic. No change is required and the answer is the full length 4.

## How to Use / Run Locally

**C++**  
```bash
g++ -std=c++17 -O2 solution.cpp -o solution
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

**Python 3**  
```bash
python3 solution.py
```

**Go**  
```bash
go run solution.go
```

Replace the empty function body with the code from the corresponding language section, add a small `main` that reads an example, and run the commands above.

## Notes & Optimizations

- The solution is already optimal in both time and space for the given constraints.
- Because we only store lengths and never the actual differences for every possible common difference, the memory stays linear.
- An alternative approach that tries every possible common difference would be slower and is unnecessary.
- When the forced middle difference is not an integer we correctly skip that position; trying to place a non-integer would violate the problem statement.
- The same code works for the smallest allowed arrays (n = 4) without any special handling.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
