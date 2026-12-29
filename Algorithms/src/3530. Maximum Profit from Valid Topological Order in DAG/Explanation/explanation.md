# Maximum Profit from Valid Topological Order in DAG - LeetCode 3530 Solution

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

You are given a Directed Acyclic Graph (DAG) with n nodes labeled from 0 to n-1. The graph is described by a list of directed edges, and every node has a score.

You must process the nodes in a valid topological order. In that order each node gets a 1-based position. The profit of an order is the sum of (score of node × its position).

Your task is to find the maximum profit you can achieve among all valid topological orders of the DAG.

In short: pick the best linear arrangement of the nodes that respects every edge and gives the highest weighted sum of scores times positions.

## Constraints

- 1 <= n == score.length <= 22
- 1 <= score[i] <= 10^5
- 0 <= edges.length <= n * (n - 1) / 2
- edges[i] = [u_i, v_i] means a directed edge from u_i to v_i
- 0 <= u_i, v_i < n
- u_i != v_i
- The input graph is guaranteed to be a DAG
- There are no duplicate edges

## Intuition

The first thing that stands out is the tiny upper limit on n: only 22 nodes. That means 2^22 is a little over four million, which is small enough for bitmask dynamic programming.

Because the graph is a DAG, every subset of nodes that can appear together in a topological order is reachable. I realized I only need to keep the best profit for each possible set of already-processed nodes. When I try to add a new node, I simply check that all of its prerequisites are already inside the current set. If they are, the new position is just the size of the current set plus one, and I update the profit for the enlarged set.

This way the DP automatically explores only legal orders and keeps the maximum profit for every reachable mask.

## Approach

1. Build a prerequisite bitmask for every node. For each edge u → v, turn on the u-th bit inside the mask of v.
2. Create a DP array of size 2^n. dp[mask] stores the highest profit obtainable by processing exactly the nodes whose bits are set in mask.
3. Initialize dp[0] = 0 (the empty set has zero profit).
4. Iterate over every mask. Skip any mask that is still unreachable.
5. For the current mask compute the next free position (number of set bits + 1).
6. Try every node that is not yet in the mask. If all of its prerequisite bits are already present, form the new mask and update its profit with the extra contribution score[node] × position.
7. After the loops finish, the answer is the value stored in the full mask (all bits set).

The algorithm never generates an illegal order because a node can be added only when its entire prerequisite mask is already satisfied.

## Data Structures Used

- Prerequisite array (int[n]): each entry is a bit-mask of the nodes that must appear before the current node. Chosen because bitwise AND and equality checks are O(1).
- DP array (int[2^n]): stores the best profit for every possible subset of processed nodes. Bitmasks map subsets to array indices naturally.
- A few scalar variables for the current mask, next position, and candidate node. No extra heavy structures are required.

## Operations & Behavior Summary

- Pre-process every edge into a prerequisite bit-mask.
- Start from the empty set with profit 0.
- For each reachable set of processed nodes:
  - Look at every missing node.
  - Accept the node only when all of its prerequisites are already processed.
  - Place it at the next position and record the new profit for the enlarged set.
- Continue until every possible legal subset has been considered.
- Return the profit of the full set of n nodes.

## Complexity

| Type              | Value          | Explanation |
|-------------------|----------------|-------------|
| Time Complexity   | O(2^n · n)     | There are 2^n masks and for each mask we examine up to n candidate nodes. |
| Space Complexity  | O(2^n)         | The DP table dominates. The prerequisite array uses only O(n) extra space. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    int maxProfit(int n, vector<vector<int>>& edges, vector<int>& score) {
        vector<int> pre(n, 0);
        for (auto& e : edges) {
            pre[e[1]] |= (1 << e[0]);
        }
        int N = 1 << n;
        vector<int> dp(N, -1);
        dp[0] = 0;
        for (int mask = 0; mask < N; mask++) {
            if (dp[mask] < 0) continue;
            int pos = __builtin_popcount(mask) + 1;
            for (int i = 0; i < n; i++) {
                if (mask & (1 << i)) continue;
                if ((pre[i] & mask) != pre[i]) continue;
                int nmask = mask | (1 << i);
                dp[nmask] = max(dp[nmask], dp[mask] + score[i] * pos);
            }
        }
        return dp[N - 1];
    }
};
```

### Java
```java
class Solution {
    public int maxProfit(int n, int[][] edges, int[] score) {
        int[] pre = new int[n];
        for (int[] e : edges) {
            pre[e[1]] |= (1 << e[0]);
        }
        int N = 1 << n;
        int[] dp = new int[N];
        java.util.Arrays.fill(dp, -1);
        dp[0] = 0;
        for (int mask = 0; mask < N; mask++) {
            if (dp[mask] < 0) continue;
            int pos = Integer.bitCount(mask) + 1;
            for (int i = 0; i < n; i++) {
                if ((mask & (1 << i)) != 0) continue;
                if ((pre[i] & mask) != pre[i]) continue;
                int nmask = mask | (1 << i);
                dp[nmask] = Math.max(dp[nmask], dp[mask] + score[i] * pos);
            }
        }
        return dp[N - 1];
    }
}
```

### JavaScript
```javascript
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function(n, edges, score) {
    let pre = new Array(n).fill(0);
    for (let e of edges) {
        pre[e[1]] |= (1 << e[0]);
    }
    let N = 1 << n;
    let dp = new Array(N).fill(-1);
    dp[0] = 0;
    for (let mask = 0; mask < N; mask++) {
        if (dp[mask] < 0) continue;
        let pos = 0;
        let m = mask;
        while (m) {
            pos += m & 1;
            m >>= 1;
        }
        pos++;
        for (let i = 0; i < n; i++) {
            if (mask & (1 << i)) continue;
            if ((pre[i] & mask) !== pre[i]) continue;
            let nmask = mask | (1 << i);
            dp[nmask] = Math.max(dp[nmask], dp[mask] + score[i] * pos);
        }
    }
    return dp[N - 1];
};
```

### TypeScript
```typescript
function maxProfit(n: number, edges: number[][], score: number[]): number {
    let pre: number[] = new Array(n).fill(0);
    for (let e of edges) {
        pre[e[1]] |= (1 << e[0]);
    }
    let N = 1 << n;
    let dp: number[] = new Array(N).fill(-1);
    dp[0] = 0;
    for (let mask = 0; mask < N; mask++) {
        if (dp[mask] < 0) continue;
        let pos = 0;
        let m = mask;
        while (m) {
            pos += m & 1;
            m >>= 1;
        }
        pos++;
        for (let i = 0; i < n; i++) {
            if (mask & (1 << i)) continue;
            if ((pre[i] & mask) !== pre[i]) continue;
            let nmask = mask | (1 << i);
            dp[nmask] = Math.max(dp[nmask], dp[mask] + score[i] * pos);
        }
    }
    return dp[N - 1];
};
```

### Python3
```python
class Solution:
    def maxProfit(self, n: int, edges: List[List[int]], score: List[int]) -> int:
        pre = [0] * n
        for u, v in edges:
            pre[v] |= (1 << u)
        N = 1 << n
        dp = [-1] * N
        dp[0] = 0
        for mask in range(N):
            if dp[mask] < 0:
                continue
            pos = bin(mask).count("1") + 1
            for i in range(n):
                if mask & (1 << i):
                    continue
                if (pre[i] & mask) != pre[i]:
                    continue
                nmask = mask | (1 << i)
                dp[nmask] = max(dp[nmask], dp[mask] + score[i] * pos)
        return dp[N - 1]
```

### Go
```go
func maxProfit(n int, edges [][]int, score []int) int {
    pre := make([]int, n)
    for _, e := range edges {
        pre[e[1]] |= 1 << e[0]
    }
    N := 1 << n
    dp := make([]int, N)
    for i := range dp {
        dp[i] = -1
    }
    dp[0] = 0
    for mask := 0; mask < N; mask++ {
        if dp[mask] < 0 {
            continue
        }
        pos := bits.OnesCount(uint(mask)) + 1
        for i := 0; i < n; i++ {
            if mask&(1<<i) != 0 {
                continue
            }
            if pre[i]&mask != pre[i] {
                continue
            }
            nmask := mask | (1 << i)
            if dp[nmask] < dp[mask]+score[i]*pos {
                dp[nmask] = dp[mask] + score[i]*pos
            }
        }
    }
    return dp[N-1]
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The core idea is identical in every language; only the syntax for bit operations and array handling changes.

First I allocate an array (or vector/slice) of size n called pre. While reading the edge list I set the corresponding bit in pre[v] for every edge u → v. After this step each pre[i] is a compact representation of the nodes that must finish before i.

Next I allocate a DP table of length 1 << n and fill it with a sentinel value that means “not reachable”. I set the entry for the empty mask to 0.

I then walk through every possible mask from 0 to (1 << n) - 1. If the current entry is still the sentinel I skip it. Otherwise I count how many bits are already set; that count plus one is the position the next node will receive.

For every node i whose bit is still off I test whether (pre[i] & mask) equals pre[i]. When the test succeeds I form the new mask by turning the i-th bit on and update its DP entry with the better of its current value and the newly computed profit.

Because a node is accepted only when its entire prerequisite mask is already present, every transition stays inside the set of valid topological prefixes. When the loops finish, the entry for the full mask holds the maximum profit among all legal orders.

The same logic appears in C++, Java, JavaScript, TypeScript, Python and Go; the only differences are how each language counts set bits and how arrays are declared and indexed.

## Examples

**Example 1**

Input: n = 2, edges = [[0,1]], score = [2,3]

- Only one legal order exists: 0 then 1.
- Positions: node 0 at position 1 → 2 × 1 = 2  
  node 1 at position 2 → 3 × 2 = 6  
- Total profit = 8.

**Example 2**

Input: n = 3, edges = [[0,1],[0,2]], score = [1,6,3]

- Node 0 must come first.
- After 0 I can place either 1 or 2.
- Trying 0 → 2 → 1 gives:  
  1 × 1 + 3 × 2 + 6 × 3 = 1 + 6 + 18 = 25  
- Trying 0 → 1 → 2 gives a smaller value, so the answer is 25.

**Example 3 (edge case)**

Input: n = 1, edges = [], score = [10]

- The single node is placed at position 1.
- Profit = 10 × 1 = 10.

## How to Use / Run Locally

1. Copy the code of the language you want into a file (for example solution.cpp, Solution.java, etc.).
2. Compile and run with the standard tools of that language:

- C++: `g++ -std=c++17 solution.cpp -o solution && ./solution`
- Java: `javac Solution.java && java Solution`
- JavaScript: `node solution.js`
- TypeScript: `tsc solution.ts && node solution.js`
- Python: `python3 solution.py`
- Go: `go run solution.go`

3. Feed the function the values of n, edges and score exactly as they appear in the problem statement. Print the returned integer to see the maximum profit.

## Notes & Optimizations

- Because n ≤ 22 the 2^n · n solution is fast enough for the time limits.
- Using a prerequisite bit-mask avoids maintaining an explicit degree array inside the DP, which keeps the inner loop simple and cache-friendly.
- If the graph contained cycles the DP would never reach the full mask; the problem guarantees a DAG so that never happens.
- An alternative recursive memoization with the same state works equally well; the iterative version is usually a bit faster and easier to debug.
- For languages that lack a built-in pop-count I count the bits with a short loop or a library function; the asymptotic complexity stays the same.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
