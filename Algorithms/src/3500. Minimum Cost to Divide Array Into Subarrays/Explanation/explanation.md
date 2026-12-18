# Minimum Cost to Divide Array Into Subarrays - LeetCode 3500 Solution

## Table of Contents
- [Problem Summary](#problem-summary)
- [Constraints](#constraints)
- [Intuition](#intuition)
- [Approach](#approach)
- [Data Structures Used](#data-structures-used)
- [Operations & Behavior Summary](#operations--behavior-summary)
- [Complexity](#complexity)
- [Multi-language Solutions](#multi-language-solutions)
- [Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)](#step-by-step-detailed-explanation-c-java-javascript-typescript-python3-go)
- [Examples](#examples)
- [How to Use / Run Locally](#how-to-use--run-locally)
- [Notes & Optimizations](#notes--optimizations)
- [Author](#author)

## Problem Summary

You are given two integer arrays `nums` and `cost` of the same length, along with an integer `k`. Your task is to divide the array `nums` into one or more contiguous subarrays.

The cost of the i-th subarray that covers indices from `l` to `r` is calculated as:

(sum of nums from the start of the entire array up to index `r` + `k * i`) multiplied by (sum of cost values from `l` to `r`).

You need to find a way to split the array so that the total cost of all subarrays is as small as possible. Return that minimum total cost.

This is a classic dynamic programming array partition problem that appears in contests and interviews under the name Minimum Cost to Divide Array Into Subarrays.

## Constraints

- 1 <= nums.length <= 1000
- cost.length == nums.length
- 1 <= nums[i], cost[i] <= 1000
- 1 <= k <= 1000

These limits make an O(n²) dynamic programming solution practical and efficient.

## Intuition

The first thing that stood out is that the nums contribution is always a prefix sum from the beginning of the whole array, not just the current subarray. That changes how we think about the cost of later pieces.

I also noticed that every time a new subarray is placed in front of an existing division, every later subarray index increases by one. That simply adds `k` times the total remaining cost sum.  

These two observations naturally point toward a suffix-style dynamic programming approach. If I already know the cheapest way to finish the array from any later starting point, I can try every possible place to end the first subarray of the current suffix and pick the best one.

## Approach

Build two prefix arrays: one for the nums values and one for the cost values. These let me answer any range sum in constant time.

Define `dp[i]` as the minimum cost needed to divide the suffix that starts at index `i`, assuming that suffix is numbered starting from 1.

Fill the dp table from right to left. The base case is `dp[n] = 0` (an empty suffix costs nothing).

For every starting position `i`, try every possible end position `j` of the first subarray. After a short algebraic simplification the recurrence becomes:

`dp[i] = k * (total cost sum from i to the end) + min over j of (prefix_nums[j] * (cost sum from i to j-1) + dp[j])`

Once the table is complete, `dp[0]` holds the answer for the entire array.

This approach uses only simple prefix sums and a straightforward O(n²) loop, which is fast enough under the given constraints.

## Data Structures Used

- Two one-dimensional prefix-sum arrays (one for nums, one for cost). They give O(1) range queries and keep the inner loop clean.
- One dp array of size n+1 that stores the best cost for every suffix. This is the classic dynamic programming table for array partition problems.

No advanced structures such as segment trees or Li Chao trees are required because n is at most 1000.

## Operations & Behavior Summary

1. Compute prefix sums for both arrays in a single left-to-right pass.
2. Initialize the dp array with zeros; only the final entry needs to stay zero.
3. Walk the starting index i from n-1 down to 0.
4. For each i, compute the constant term `k * remaining cost sum`.
5. Try every possible cut j > i, evaluate the candidate cost, and keep the minimum.
6. Store the best value plus the constant term into `dp[i]`.
7. After the loops finish, return `dp[0]`.

The algorithm never revisits a suffix once it has been solved, so every decision is final.

## Complexity

| Type              | Complexity | Explanation |
|-------------------|------------|-------------|
| Time Complexity   | O(n²)      | Two nested loops each running up to n times. Prefix construction is O(n). |
| Space Complexity  | O(n)       | Only the two prefix arrays and the dp array are needed. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    long long minimumCost(vector<int>& nums, vector<int>& cost, int k) {
        int n = nums.size();
        vector<long long> P(n + 1), SC(n + 1);
        for (int i = 0; i < n; i++) {
            P[i + 1] = P[i] + nums[i];
            SC[i + 1] = SC[i] + cost[i];
        }
        vector<long long> dp(n + 1, 0);
        for (int i = n - 1; i >= 0; i--) {
            long long best = LLONG_MAX;
            long long add = k * 1LL * (SC[n] - SC[i]);
            for (int j = i + 1; j <= n; j++) {
                long long cand = P[j] * (SC[j] - SC[i]) + dp[j];
                if (cand < best) best = cand;
            }
            dp[i] = best + add;
        }
        return dp[0];
    }
};
```

### Java
```java
class Solution {
    public long minimumCost(int[] nums, int[] cost, int k) {
        int n = nums.length;
        long[] P = new long[n + 1];
        long[] SC = new long[n + 1];
        for (int i = 0; i < n; i++) {
            P[i + 1] = P[i] + nums[i];
            SC[i + 1] = SC[i] + cost[i];
        }
        long[] dp = new long[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            long best = Long.MAX_VALUE;
            long add = (long) k * (SC[n] - SC[i]);
            for (int j = i + 1; j <= n; j++) {
                long cand = P[j] * (SC[j] - SC[i]) + dp[j];
                if (cand < best) best = cand;
            }
            dp[i] = best + add;
        }
        return dp[0];
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
var minimumCost = function(nums, cost, k) {
    const n = nums.length;
    const P = new Array(n + 1).fill(0);
    const SC = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        P[i + 1] = P[i] + nums[i];
        SC[i + 1] = SC[i] + cost[i];
    }
    const dp = new Array(n + 1).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        let best = Number.MAX_SAFE_INTEGER;
        const add = k * (SC[n] - SC[i]);
        for (let j = i + 1; j <= n; j++) {
            const cand = P[j] * (SC[j] - SC[i]) + dp[j];
            if (cand < best) best = cand;
        }
        dp[i] = best + add;
    }
    return dp[0];
};
```

### TypeScript
```typescript
function minimumCost(nums: number[], cost: number[], k: number): number {
    const n = nums.length;
    const P = new Array(n + 1).fill(0);
    const SC = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        P[i + 1] = P[i] + nums[i];
        SC[i + 1] = SC[i] + cost[i];
    }
    const dp = new Array(n + 1).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        let best = Number.MAX_SAFE_INTEGER;
        const add = k * (SC[n] - SC[i]);
        for (let j = i + 1; j <= n; j++) {
            const cand = P[j] * (SC[j] - SC[i]) + dp[j];
            if (cand < best) best = cand;
        }
        dp[i] = best + add;
    }
    return dp[0];
};
```

### Python3
```python
class Solution:
    def minimumCost(self, nums: List[int], cost: List[int], k: int) -> int:
        n = len(nums)
        P = [0] * (n + 1)
        SC = [0] * (n + 1)
        for i in range(n):
            P[i + 1] = P[i] + nums[i]
            SC[i + 1] = SC[i] + cost[i]
        dp = [0] * (n + 1)
        for i in range(n - 1, -1, -1):
            best = float('inf')
            add = k * (SC[n] - SC[i])
            for j in range(i + 1, n + 1):
                cand = P[j] * (SC[j] - SC[i]) + dp[j]
                if cand < best:
                    best = cand
            dp[i] = best + add
        return dp[0]
```

### Go
```go
func minimumCost(nums []int, cost []int, k int) int64 {
    n := len(nums)
    P := make([]int64, n+1)
    SC := make([]int64, n+1)
    for i := 0; i < n; i++ {
        P[i+1] = P[i] + int64(nums[i])
        SC[i+1] = SC[i] + int64(cost[i])
    }
    dp := make([]int64, n+1)
    for i := n - 1; i >= 0; i-- {
        best := int64(1 << 62)
        add := int64(k) * (SC[n] - SC[i])
        for j := i + 1; j <= n; j++ {
            cand := P[j]*(SC[j]-SC[i]) + dp[j]
            if cand < best {
                best = cand
            }
        }
        dp[i] = best + add
    }
    return dp[0]
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

All six implementations follow exactly the same logic. The only differences are syntax and type handling (long long / long / number / int64).

First create two prefix arrays of size n+1. Set both [0] entries to zero. Then walk through the input once, adding each nums value to the nums prefix and each cost value to the cost prefix. After this step any subarray sum can be obtained by a simple subtraction.

Next allocate the dp array of size n+1. The last entry stays zero because an empty suffix has zero cost.

Now process the array from the right. For a fixed starting index i the constant part of the answer is always `k` multiplied by the total cost sum of the suffix that begins at i. This value can be calculated once outside the inner loop.

Inside the inner loop try every possible right endpoint j. The expression `prefix_nums[j] * (cost_prefix[j] - cost_prefix[i]) + dp[j]` gives the variable part of the cost for that particular cut. Keep the smallest value seen.

When the inner loop ends, add the constant term and store the result in `dp[i]`. Because every larger index has already been solved, the recurrence is safe.

After the outer loop finishes, `dp[0]` contains the minimum cost for the whole array and is returned.

Edge cases are handled automatically: a single-element array produces only one candidate, and the full-array-as-one-subarray option is always considered when j equals n.

## Examples

**Example 1**

Input: nums = [3,1,4], cost = [4,6,6], k = 1  
Output: 110  

Trace:  
- The optimal split is [3,1] and [4].  
- First subarray ends at index 1 → contribution 50.  
- Second subarray ends at index 2 → contribution 60.  
- Total 110. The dp table also evaluates the single-subarray option (144) and the other split (118) and correctly discards them.

**Example 2**

Input: nums = [4,8,5,1,14,2,2,12,1], cost = [7,2,8,4,2,2,1,1,2], k = 7  
Output: 985  

Trace:  
- Optimal split into three pieces.  
- The suffix DP evaluates every possible first cut, re-uses the already-computed costs of the remaining suffixes, and selects the combination that yields 985.

**Example 3 (single element)**

Input: nums = [5], cost = [3], k = 2  
Output: 21  

Trace:  
- Only one possible subarray.  
- Cost = (5 + 2*1) * 3 = 21.  
- dp[0] receives exactly this value.

## How to Use / Run Locally

**C++**  
Save the code as `main.cpp`.  
Compile: `g++ -std=c++17 main.cpp -o main`  
Run: `./main`  
(You will need to add a simple main function that reads input and calls the solution method.)

**Java**  
Save as `Solution.java`.  
Compile: `javac Solution.java`  
Run: `java Solution`  
(Add a main method that creates a Solution object and prints the result.)

**JavaScript**  
Save as `solution.js`.  
Run: `node solution.js`  
(Add a small test harness at the bottom that calls the function and logs the answer.)

**TypeScript**  
Save as `solution.ts`.  
Compile: `tsc solution.ts`  
Run: `node solution.js`  
(Or use ts-node for direct execution.)

**Python3**  
Save as `solution.py`.  
Run: `python3 solution.py`  
(Add a few print statements that call the method with the sample inputs.)

**Go**  
Save as `main.go`.  
Run: `go run main.go`  
(Add a main function that invokes minimumCost and prints the returned int64.)

## Notes & Optimizations

The O(n²) solution is already optimal for the given constraints. Because nums values are positive, the prefix sums are strictly increasing; this property can be used to replace the inner loop with a convex-hull optimization or a Li Chao tree if n ever becomes larger than a few thousand.

All intermediate results fit inside 64-bit signed integers, so no overflow handling beyond using long / long long / int64 is required.

The empty-array case never occurs because the length is at least 1. The single-subarray case is automatically considered when the inner loop chooses j = n.

If you need a faster solution for a harder variant of the same problem, the same recurrence can be optimized with the convex hull trick because the slopes are monotonic.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
