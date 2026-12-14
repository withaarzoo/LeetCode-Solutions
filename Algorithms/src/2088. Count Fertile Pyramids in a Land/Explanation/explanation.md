# Count Fertile Pyramids in a Land – LeetCode 2088 Solution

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

You are given a rectangular grid of land with m rows and n columns. Every cell is either fertile (1) or barren (0). Cells outside the grid are treated as barren.

A pyramidal plot is a set of fertile cells that forms a pyramid shape. The topmost cell is called the apex. From the apex the shape grows wider by one cell on each side in every lower row. The number of cells in the pyramid must be greater than 1.

An inverse pyramidal plot works the same way but is upside-down: the apex is the bottommost cell and the shape grows wider as you move upward.

Your task is to count the total number of valid pyramidal plots plus inverse pyramidal plots that exist inside the given grid.

This is a classic dynamic programming problem that appears in many competitive programming contests and LeetCode hard-level matrix questions.

## Constraints

- 1 <= m, n <= 1000
- 1 <= m * n <= 10^5
- grid[i][j] is either 0 or 1
- The grid is 0-indexed

## Intuition

When I first read the problem I realized that every valid pyramid is completely decided by its apex cell and its height. Once you pick the top cell, the rest of the shape is forced. The same idea works for the upside-down version.

That observation immediately suggested a dynamic programming approach. If I can quickly find the tallest pyramid that can start from any cell, then I can count all smaller heights for free. The tallest height for a cell depends only on the three cells directly below it, which is a perfect fit for bottom-up DP.

## Approach

I create a helper function that counts only the normal (pointing-up) pyramids.

Inside the helper I build a DP table of the same size as the grid.  
dp[i][j] stores the maximum height of a pyramid whose apex is at cell (i, j).

I fill the table from the bottom row upward:

- A barren cell gets height 0.
- A fertile cell on the last row gets height 1.
- For any other fertile cell I look at the three cells one row below (left, middle, right). The height I can achieve is 1 plus the minimum of those three values.

Whenever the computed height is at least 2, I add (height - 1) to the answer because every height from 2 up to the maximum forms a valid pyramid.

After counting the normal pyramids I reverse the order of the rows and run the same helper again. Reversing turns every inverse pyramid into a normal pyramid, so the second call counts all the upside-down shapes. Adding both results gives the final answer.

This approach solves the LeetCode 2088 Count Fertile Pyramids in a Land problem in linear time relative to the size of the grid.

## Data Structures Used

- 2D DP array (vector / array / list of lists) – stores the maximum pyramid height for every cell. Chosen because each cell’s answer depends only on the three cells below it.
- The original grid itself – used as input and temporarily reversed for the inverse-pyramid pass.

No extra complex data structures are needed.

## Operations & Behavior Summary

1. Create a helper that receives a grid and returns the number of upward pyramids.
2. Allocate a DP table filled with zeros.
3. Walk every row from bottom to top.
4. For each fertile cell compute the tallest possible height using the three supporting cells below.
5. If height >= 2, add (height - 1) to the running total.
6. Call the helper on the original grid.
7. Reverse the rows of the grid.
8. Call the helper again on the reversed grid.
9. Return the sum of both results.

## Complexity

| Complexity       | Value     | Explanation                                                                 |
|------------------|-----------|-----------------------------------------------------------------------------|
| Time Complexity  | O(m * n)  | We visit every cell a constant number of times while filling the DP table. We do this twice (once for each orientation). |
| Space Complexity | O(m * n)  | Extra space is used only for the DP table of the same size as the input grid. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    int countPyramids(vector<vector<int>>& grid) {
        auto count = [](vector<vector<int>> g) {
            int m = g.size(), n = g[0].size();
            vector<vector<int>> dp(m, vector<int>(n, 0));
            int res = 0;
            for (int i = m - 1; i >= 0; --i) {
                for (int j = 0; j < n; ++j) {
                    if (g[i][j] == 0) continue;
                    if (i == m - 1) {
                        dp[i][j] = 1;
                    } else {
                        int left = (j - 1 >= 0) ? dp[i + 1][j - 1] : 0;
                        int mid = dp[i + 1][j];
                        int right = (j + 1 < n) ? dp[i + 1][j + 1] : 0;
                        dp[i][j] = 1 + min({left, mid, right});
                    }
                    if (dp[i][j] >= 2) res += dp[i][j] - 1;
                }
            }
            return res;
        };
        int ans = count(grid);
        reverse(grid.begin(), grid.end());
        ans += count(grid);
        return ans;
    }
};
```

### Java
```java
class Solution {
    public int countPyramids(int[][] grid) {
        int ans = count(grid);
        reverse(grid);
        ans += count(grid);
        return ans;
    }
    private int count(int[][] g) {
        int m = g.length, n = g[0].length;
        int[][] dp = new int[m][n];
        int res = 0;
        for (int i = m - 1; i >= 0; i--) {
            for (int j = 0; j < n; j++) {
                if (g[i][j] == 0) continue;
                if (i == m - 1) {
                    dp[i][j] = 1;
                } else {
                    int left = (j - 1 >= 0) ? dp[i + 1][j - 1] : 0;
                    int mid = dp[i + 1][j];
                    int right = (j + 1 < n) ? dp[i + 1][j + 1] : 0;
                    dp[i][j] = 1 + Math.min(left, Math.min(mid, right));
                }
                if (dp[i][j] >= 2) res += dp[i][j] - 1;
            }
        }
        return res;
    }
    private void reverse(int[][] grid) {
        int i = 0, j = grid.length - 1;
        while (i < j) {
            int[] tmp = grid[i];
            grid[i] = grid[j];
            grid[j] = tmp;
            i++;
            j--;
        }
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[][]} grid
 * @return {number}
 */
var countPyramids = function(grid) {
    const count = (g) => {
        const m = g.length, n = g[0].length;
        const dp = Array.from({length: m}, () => Array(n).fill(0));
        let res = 0;
        for (let i = m - 1; i >= 0; i--) {
            for (let j = 0; j < n; j++) {
                if (g[i][j] === 0) continue;
                if (i === m - 1) {
                    dp[i][j] = 1;
                } else {
                    const left = j - 1 >= 0 ? dp[i + 1][j - 1] : 0;
                    const mid = dp[i + 1][j];
                    const right = j + 1 < n ? dp[i + 1][j + 1] : 0;
                    dp[i][j] = 1 + Math.min(left, mid, right);
                }
                if (dp[i][j] >= 2) res += dp[i][j] - 1;
            }
        }
        return res;
    };
    let ans = count(grid);
    grid.reverse();
    ans += count(grid);
    return ans;
};
```

### TypeScript
```typescript
function countPyramids(grid: number[][]): number {
    const count = (g: number[][]): number => {
        const m = g.length, n = g[0].length;
        const dp: number[][] = Array.from({length: m}, () => Array(n).fill(0));
        let res = 0;
        for (let i = m - 1; i >= 0; i--) {
            for (let j = 0; j < n; j++) {
                if (g[i][j] === 0) continue;
                if (i === m - 1) {
                    dp[i][j] = 1;
                } else {
                    const left = j - 1 >= 0 ? dp[i + 1][j - 1] : 0;
                    const mid = dp[i + 1][j];
                    const right = j + 1 < n ? dp[i + 1][j + 1] : 0;
                    dp[i][j] = 1 + Math.min(left, mid, right);
                }
                if (dp[i][j] >= 2) res += dp[i][j] - 1;
            }
        }
        return res;
    };
    let ans = count(grid);
    grid.reverse();
    ans += count(grid);
    return ans;
};
```

### Python3
```python
class Solution:
    def countPyramids(self, grid: list[list[int]]) -> int:
        def count(g):
            m, n = len(g), len(g[0])
            dp = [[0] * n for _ in range(m)]
            res = 0
            for i in range(m - 1, -1, -1):
                for j in range(n):
                    if g[i][j] == 0:
                        continue
                    if i == m - 1:
                        dp[i][j] = 1
                    else:
                        left = dp[i + 1][j - 1] if j - 1 >= 0 else 0
                        mid = dp[i + 1][j]
                        right = dp[i + 1][j + 1] if j + 1 < n else 0
                        dp[i][j] = 1 + min(left, mid, right)
                    if dp[i][j] >= 2:
                        res += dp[i][j] - 1
            return res
        ans = count(grid)
        ans += count(grid[::-1])
        return ans
```

### Go
```go
func countPyramids(grid [][]int) int {
    count := func(g [][]int) int {
        m, n := len(g), len(g[0])
        dp := make([][]int, m)
        for i := range dp {
            dp[i] = make([]int, n)
        }
        res := 0
        for i := m - 1; i >= 0; i-- {
            for j := 0; j < n; j++ {
                if g[i][j] == 0 {
                    continue
                }
                if i == m-1 {
                    dp[i][j] = 1
                } else {
                    left := 0
                    if j-1 >= 0 {
                        left = dp[i+1][j-1]
                    }
                    mid := dp[i+1][j]
                    right := 0
                    if j+1 < n {
                        right = dp[i+1][j+1]
                    }
                    dp[i][j] = 1 + min(left, min(mid, right))
                }
                if dp[i][j] >= 2 {
                    res += dp[i][j] - 1
                }
            }
        }
        return res
    }
    ans := count(grid)
    for i, j := 0, len(grid)-1; i < j; i, j = i+1, j-1 {
        grid[i], grid[j] = grid[j], grid[i]
    }
    ans += count(grid)
    return ans
}
func min(a, b int) int {
    if a < b {
        return a
    }
    return b
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The core logic is identical across all six languages. Only syntax and small language-specific details change.

We start by writing a helper that works on one orientation of the grid.  
Inside the helper we create a DP table of size m by n.  

We iterate rows from the last row up to the first row. This order is important because each cell needs the already-computed values from the row below it.

For a cell that contains 0 we simply leave the DP value at 0 and continue.  
For a fertile cell on the bottom row we set height = 1.  

For any other fertile cell we safely read the three possible supporting heights (handling out-of-bounds as 0). We take the minimum of those three numbers and add 1. That becomes the maximum height for the current cell.

If the height is greater than or equal to 2 we add (height - 1) to the answer. This single addition counts every possible smaller pyramid that shares the same apex.

After the helper finishes we reverse the rows of the original grid. Reversing turns every inverse pyramid into an ordinary upward pyramid, so a second call to the same helper counts them.  

Finally we add the two numbers and return the total.

Edge cases such as a single-row grid, a grid full of zeros, or a completely fertile grid are handled automatically by the same rules: the bottom-row rule and the minimum-of-three calculation never produce an invalid height.

## Examples

**Example 1**  
Input: grid = [[0,1,1,0],[1,1,1,1]]  
Output: 2  

Trace:  
- Bottom row heights are all 1.  
- Top-row cell (0,1) gets height 2 → contributes 1.  
- Top-row cell (0,2) gets height 2 → contributes 1.  
- No inverse pyramids exist.  
Total = 2.

**Example 2**  
Input: grid = [[1,1,1],[1,1,1]]  
Output: 2  

Trace:  
- One upward pyramid of height 2 in the middle.  
- After reversing rows, one inverse pyramid of height 2 appears.  
Total = 2.

**Example 3**  
Input: grid = [[1,1,1,1,0],[1,1,1,1,1],[1,1,1,1,1],[0,1,0,0,1]]  
Output: 13  

The algorithm finds 7 ordinary pyramids and 6 inverse pyramids, giving the expected total of 13.

## How to Use / Run Locally

1. Copy the code for your preferred language into a file (for example Solution.cpp, Solution.java, etc.).
2. Make sure the main function or the LeetCode-style class is present if you want to test with custom input.
3. Compile and run:

- C++: `g++ -std=c++17 Solution.cpp -o solution && ./solution`
- Java: `javac Solution.java && java Solution`
- JavaScript: `node solution.js`
- TypeScript: `tsc solution.ts && node solution.js`
- Python3: `python3 solution.py`
- Go: `go run solution.go`

Feed the grid as a 2-D array according to the language’s syntax and print the returned integer.

## Notes & Optimizations

- The solution already runs in optimal O(m * n) time, which is necessary because we may need to look at every cell.
- Space can be reduced to O(n) by keeping only the previous row of DP values, but the simple 2-D table is clearer and still fits easily under the memory limits.
- Mutating the original grid by reversing it is safe for this problem; if the caller needs the original order preserved, make a deep copy before reversing.
- Single-row or single-column grids correctly return 0 because no pyramid of height ≥ 2 can exist.
- The same DP idea can be reused for many other “pyramid / triangle counting on a matrix” problems.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
