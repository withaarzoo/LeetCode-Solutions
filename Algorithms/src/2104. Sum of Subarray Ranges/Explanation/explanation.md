# Sum of Subarray Ranges – LeetCode 2104 Solution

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

You are given an integer array called `nums`. For every possible contiguous subarray, you calculate its range, which is simply the difference between the largest and the smallest number inside that subarray. The task is to return the sum of all these ranges.

A subarray is any non-empty sequence of consecutive elements. The problem asks for the total of (max – min) across every possible subarray of the given array. This is a classic LeetCode medium problem that tests understanding of subarray contribution techniques and monotonic stacks.

## Constraints

- 1 <= nums.length <= 1000
- -10^9 <= nums[i] <= 10^9

These limits mean an O(n²) solution is acceptable, but a linear-time approach is preferred and achievable.

## Intuition

The first thing that stands out is that the required answer is exactly equal to the sum of every subarray maximum minus the sum of every subarray minimum.  

Instead of generating every subarray, I can calculate how many times each element becomes the maximum and how many times it becomes the minimum. Multiplying the element by those two counts and subtracting gives the final result. This contribution idea immediately points toward using monotonic stacks to find, for every index, the farthest left and right positions where it remains the extreme value.

## Approach

I treat the problem as two separate contribution problems: one for maxima and one for minima.

For each index i I need two pieces of information:
- How far left I can go while nums[i] is still the largest (or smallest) value.
- How far right I can go while the same condition holds.

I use a monotonic stack to compute four boundary arrays:
- previous greater (or equal) and next greater for the maximum contribution
- previous smaller and next smaller (or equal) for the minimum contribution

Once the boundaries are known, the number of subarrays where nums[i] is the maximum is simply (i – leftBoundary) × (rightBoundary – i). The same formula with the smaller boundaries gives the minimum count.  

I accumulate  
sumMax += nums[i] × maxCount  
sumMin += nums[i] × minCount  

and return sumMax – sumMin. Handling equal values with a strict comparison on one side and a non-strict comparison on the other side guarantees every subarray is counted exactly once.

## Data Structures Used

- Monotonic stack (array-based or language-native stack) – keeps indices in decreasing or increasing order so that nearest greater/smaller elements can be found in amortized constant time.
- Four integer arrays of size n – store the left and right boundaries for maxima and minima.
- A simple integer or long accumulator – holds the running sum of ranges.

These structures keep the whole algorithm linear in both time and space.

## Operations & Behavior Summary

1. Initialize four boundary arrays: left sides to –1, right sides to n.
2. Scan left to right with a decreasing stack to fill previous-greater boundaries.
3. Scan right to left with a similar stack to fill next-greater boundaries (slightly different comparison to handle equals correctly).
4. Repeat the two scans with reversed comparisons to obtain previous-smaller and next-smaller boundaries.
5. Walk the array once more. For every index compute the two contribution counts, multiply by the value, and update the answer.
6. Return the final accumulated difference.

## Complexity

| Type              | Value | Explanation |
|-------------------|-------|-------------|
| Time Complexity   | O(n)  | Each element is pushed and popped from a stack at most once across four linear passes. The final accumulation is also O(n). |
| Space Complexity  | O(n)  | Four boundary arrays of size n plus the temporary stack. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    long long subArrayRanges(vector<int>& nums) {
        int n = nums.size();
        vector<int> prevG(n, -1), nextG(n, n), prevS(n, -1), nextS(n, n);
        stack<int> st;
        for (int i = 0; i < n; ++i) {
            while (!st.empty() && nums[st.top()] < nums[i]) st.pop();
            if (!st.empty()) prevG[i] = st.top();
            st.push(i);
        }
        while (!st.empty()) st.pop();
        for (int i = n - 1; i >= 0; --i) {
            while (!st.empty() && nums[st.top()] <= nums[i]) st.pop();
            if (!st.empty()) nextG[i] = st.top();
            st.push(i);
        }
        while (!st.empty()) st.pop();
        for (int i = 0; i < n; ++i) {
            while (!st.empty() && nums[st.top()] > nums[i]) st.pop();
            if (!st.empty()) prevS[i] = st.top();
            st.push(i);
        }
        while (!st.empty()) st.pop();
        for (int i = n - 1; i >= 0; --i) {
            while (!st.empty() && nums[st.top()] >= nums[i]) st.pop();
            if (!st.empty()) nextS[i] = st.top();
            st.push(i);
        }
        long long ans = 0;
        for (int i = 0; i < n; ++i) {
            long long maxCnt = (long long)(i - prevG[i]) * (nextG[i] - i);
            long long minCnt = (long long)(i - prevS[i]) * (nextS[i] - i);
            ans += nums[i] * maxCnt - nums[i] * minCnt;
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public long subArrayRanges(int[] nums) {
        int n = nums.length;
        int[] prevG = new int[n];
        int[] nextG = new int[n];
        int[] prevS = new int[n];
        int[] nextS = new int[n];
        Arrays.fill(prevG, -1);
        Arrays.fill(nextG, n);
        Arrays.fill(prevS, -1);
        Arrays.fill(nextS, n);
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && nums[st.peek()] < nums[i]) st.pop();
            if (!st.isEmpty()) prevG[i] = st.peek();
            st.push(i);
        }
        st.clear();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.isEmpty() && nums[st.peek()] <= nums[i]) st.pop();
            if (!st.isEmpty()) nextG[i] = st.peek();
            st.push(i);
        }
        st.clear();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && nums[st.peek()] > nums[i]) st.pop();
            if (!st.isEmpty()) prevS[i] = st.peek();
            st.push(i);
        }
        st.clear();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.isEmpty() && nums[st.peek()] >= nums[i]) st.pop();
            if (!st.isEmpty()) nextS[i] = st.peek();
            st.push(i);
        }
        long ans = 0;
        for (int i = 0; i < n; i++) {
            long maxCnt = (long)(i - prevG[i]) * (nextG[i] - i);
            long minCnt = (long)(i - prevS[i]) * (nextS[i] - i);
            ans += nums[i] * maxCnt - nums[i] * minCnt;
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
var subArrayRanges = function(nums) {
    const n = nums.length;
    const prevG = new Array(n).fill(-1);
    const nextG = new Array(n).fill(n);
    const prevS = new Array(n).fill(-1);
    const nextS = new Array(n).fill(n);
    const st = [];
    for (let i = 0; i < n; i++) {
        while (st.length && nums[st[st.length - 1]] < nums[i]) st.pop();
        if (st.length) prevG[i] = st[st.length - 1];
        st.push(i);
    }
    st.length = 0;
    for (let i = n - 1; i >= 0; i--) {
        while (st.length && nums[st[st.length - 1]] <= nums[i]) st.pop();
        if (st.length) nextG[i] = st[st.length - 1];
        st.push(i);
    }
    st.length = 0;
    for (let i = 0; i < n; i++) {
        while (st.length && nums[st[st.length - 1]] > nums[i]) st.pop();
        if (st.length) prevS[i] = st[st.length - 1];
        st.push(i);
    }
    st.length = 0;
    for (let i = n - 1; i >= 0; i--) {
        while (st.length && nums[st[st.length - 1]] >= nums[i]) st.pop();
        if (st.length) nextS[i] = st[st.length - 1];
        st.push(i);
    }
    let ans = 0;
    for (let i = 0; i < n; i++) {
        const maxCnt = (i - prevG[i]) * (nextG[i] - i);
        const minCnt = (i - prevS[i]) * (nextS[i] - i);
        ans += nums[i] * maxCnt - nums[i] * minCnt;
    }
    return ans;
};
```

### TypeScript
```typescript
function subArrayRanges(nums: number[]): number {
    const n = nums.length;
    const prevG = new Array(n).fill(-1);
    const nextG = new Array(n).fill(n);
    const prevS = new Array(n).fill(-1);
    const nextS = new Array(n).fill(n);
    const st: number[] = [];
    for (let i = 0; i < n; i++) {
        while (st.length && nums[st[st.length - 1]] < nums[i]) st.pop();
        if (st.length) prevG[i] = st[st.length - 1];
        st.push(i);
    }
    st.length = 0;
    for (let i = n - 1; i >= 0; i--) {
        while (st.length && nums[st[st.length - 1]] <= nums[i]) st.pop();
        if (st.length) nextG[i] = st[st.length - 1];
        st.push(i);
    }
    st.length = 0;
    for (let i = 0; i < n; i++) {
        while (st.length && nums[st[st.length - 1]] > nums[i]) st.pop();
        if (st.length) prevS[i] = st[st.length - 1];
        st.push(i);
    }
    st.length = 0;
    for (let i = n - 1; i >= 0; i--) {
        while (st.length && nums[st[st.length - 1]] >= nums[i]) st.pop();
        if (st.length) nextS[i] = st[st.length - 1];
        st.push(i);
    }
    let ans = 0;
    for (let i = 0; i < n; i++) {
        const maxCnt = (i - prevG[i]) * (nextG[i] - i);
        const minCnt = (i - prevS[i]) * (nextS[i] - i);
        ans += nums[i] * maxCnt - nums[i] * minCnt;
    }
    return ans;
};
```

### Python3
```python
class Solution:
    def subArrayRanges(self, nums: list[int]) -> int:
        n = len(nums)
        prevG = [-1] * n
        nextG = [n] * n
        prevS = [-1] * n
        nextS = [n] * n
        st = []
        for i in range(n):
            while st and nums[st[-1]] < nums[i]:
                st.pop()
            if st:
                prevG[i] = st[-1]
            st.append(i)
        st.clear()
        for i in range(n - 1, -1, -1):
            while st and nums[st[-1]] <= nums[i]:
                st.pop()
            if st:
                nextG[i] = st[-1]
            st.append(i)
        st.clear()
        for i in range(n):
            while st and nums[st[-1]] > nums[i]:
                st.pop()
            if st:
                prevS[i] = st[-1]
            st.append(i)
        st.clear()
        for i in range(n - 1, -1, -1):
            while st and nums[st[-1]] >= nums[i]:
                st.pop()
            if st:
                nextS[i] = st[-1]
            st.append(i)
        ans = 0
        for i in range(n):
            maxCnt = (i - prevG[i]) * (nextG[i] - i)
            minCnt = (i - prevS[i]) * (nextS[i] - i)
            ans += nums[i] * maxCnt - nums[i] * minCnt
        return ans
```

### Go
```go
func subArrayRanges(nums []int) int64 {
    n := len(nums)
    prevG := make([]int, n)
    nextG := make([]int, n)
    prevS := make([]int, n)
    nextS := make([]int, n)
    for i := range prevG {
        prevG[i] = -1
        nextG[i] = n
        prevS[i] = -1
        nextS[i] = n
    }
    st := []int{}
    for i := 0; i < n; i++ {
        for len(st) > 0 && nums[st[len(st)-1]] < nums[i] {
            st = st[:len(st)-1]
        }
        if len(st) > 0 {
            prevG[i] = st[len(st)-1]
        }
        st = append(st, i)
    }
    st = st[:0]
    for i := n - 1; i >= 0; i-- {
        for len(st) > 0 && nums[st[len(st)-1]] <= nums[i] {
            st = st[:len(st)-1]
        }
        if len(st) > 0 {
            nextG[i] = st[len(st)-1]
        }
        st = append(st, i)
    }
    st = st[:0]
    for i := 0; i < n; i++ {
        for len(st) > 0 && nums[st[len(st)-1]] > nums[i] {
            st = st[:len(st)-1]
        }
        if len(st) > 0 {
            prevS[i] = st[len(st)-1]
        }
        st = append(st, i)
    }
    st = st[:0]
    for i := n - 1; i >= 0; i-- {
        for len(st) > 0 && nums[st[len(st)-1]] >= nums[i] {
            st = st[:len(st)-1]
        }
        if len(st) > 0 {
            nextS[i] = st[len(st)-1]
        }
        st = append(st, i)
    }
    var ans int64
    for i := 0; i < n; i++ {
        maxCnt := int64(i-prevG[i]) * int64(nextG[i]-i)
        minCnt := int64(i-prevS[i]) * int64(nextS[i]-i)
        ans += int64(nums[i])*maxCnt - int64(nums[i])*minCnt
    }
    return ans
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The core logic is identical across all six languages; only syntax and type declarations differ.

I first allocate four arrays that will hold the nearest useful boundaries for every index. Left boundaries start at –1 and right boundaries start at the array length so that an element with no restricting neighbor automatically uses the whole remaining segment.

I then perform a left-to-right pass with a monotonic stack. While the value at the top of the stack is strictly smaller than the current value I pop it. After the loop the new top (if any) is the nearest index that is greater than or equal to the current one; that index becomes the previous-greater boundary. I push the current index so later elements can see it.

A second pass runs from right to left. This time I pop while the top is smaller than or equal to the current value. The remaining top becomes the next-greater boundary. Using a strict comparison on one side and a non-strict comparison on the other side ensures that when two equal maxima appear, exactly one of them claims the subarrays that contain both.

I repeat the exact same two passes for minima, only the comparison operators are flipped: I look for previous smaller and next smaller-or-equal. After these four linear scans every index knows the farthest left and right positions where it remains the extreme value.

Finally I walk the array one last time. For each index the number of subarrays in which it is the maximum is the product of the two distances to its greater boundaries. The same product with the smaller boundaries gives the minimum count. I add the element multiplied by its max count and subtract the element multiplied by its min count. The running total is the answer.

Because the stack operations are amortized constant time, the whole process stays O(n) regardless of the language.

## Examples

**Example 1**  
Input: nums = [1, 2, 3]  
Output: 4  

All six subarrays and their ranges:  
[1] → 0  
[2] → 0  
[3] → 0  
[1,2] → 1  
[2,3] → 1  
[1,2,3] → 2  
Sum = 4. The contribution method correctly attributes each maximum and minimum to the proper indices.

**Example 2**  
Input: nums = [1, 3, 3]  
Output: 4  

Even with equal values the mixed strict/non-strict boundaries make sure the two 3’s do not double-count or miss any subarray. The final sum is still 4.

**Example 3**  
Input: nums = [4, –2, –3, 4, 1]  
Output: 59  

The algorithm processes the negative numbers without any special handling; the same contribution formulas work for both positive and negative values.

## How to Use / Run Locally

**C++**  
1. Save the code in a file named `main.cpp`.  
2. Compile: `g++ -std=c++17 main.cpp -o main`  
3. Run: `./main` (add a small driver that reads an array and prints the result if needed).

**Java**  
1. Save the class in `Solution.java`.  
2. Compile: `javac Solution.java`  
3. Run with a simple main method that creates an instance and calls `subArrayRanges`.

**JavaScript**  
1. Save the function in `solution.js`.  
2. Run with Node: `node solution.js` after adding a few console.log test cases.

**TypeScript**  
1. Save the function in `solution.ts`.  
2. Compile: `tsc solution.ts`  
3. Run the generated JavaScript with Node.

**Python3**  
1. Save the class in `solution.py`.  
2. Run: `python3 solution.py` after adding a short test harness under `if __name__ == "__main__"`.

**Go**  
1. Save the function in `main.go`.  
2. Run: `go run main.go` (add a main function that calls `subArrayRanges` with sample input).

## Notes & Optimizations

- The mixed strict / non-strict comparisons are essential. Using the same comparison on both sides either under-counts or double-counts subarrays that contain equal extreme values.
- Because the absolute values can reach 10⁹ and the number of subarrays is O(n²), the answer must be stored in a 64-bit integer (long long in C++, long in Java, int64 in Go, native int in Python, Number in JavaScript/TypeScript is safe for this constraint).
- An O(n²) nested-loop solution also works under the given constraints and is easier to implement, but the monotonic-stack contribution technique is the optimal linear solution requested by the follow-up.
- The same contribution idea can be reused for many other “sum of subarray something” problems (sum of mins, sum of maxes, sum of products, etc.).

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
