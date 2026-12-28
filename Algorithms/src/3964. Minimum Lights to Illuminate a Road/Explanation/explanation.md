# Minimum Lights to Illuminate a Road – LeetCode 3964 Solution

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

You are given a road represented by an integer array called `lights`. The array has length `n` and each index stands for a position on the road from 0 to n-1.

If `lights[i]` is greater than 0, there is already a working bulb at that position. That bulb lights up every position from `max(0, i - lights[i])` to `min(n-1, i + lights[i])`.

If `lights[i]` is 0, that position has no working bulb.

You are allowed to install extra bulbs at any positions. Each new bulb you install at position `j` lights up the range from `max(0, j-1)` to `min(n-1, j+1)`.

The goal is to find the smallest number of extra bulbs needed so that every single position on the road becomes visible (illuminated by at least one bulb).

This is a classic minimum lights to illuminate a road problem that combines range marking and a greedy placement strategy.

## Constraints

- 1 <= n == lights.length <= 10^5
- 0 <= lights[i] <= n

## Intuition

The existing bulbs already cover some parts of the road. The new bulbs are weak — each one only covers three consecutive positions. 

So the smart move is to first mark everything that is already lit, then walk from left to right. Whenever I hit a dark position I place a new bulb as far to the right as possible while still covering that dark spot. That way the new bulb pushes the darkness farther away and I need fewer bulbs overall.

## Approach

1. Use a difference array to quickly mark all positions already illuminated by the given bulbs.  
2. Convert the difference array into a boolean covered array with a single left-to-right pass.  
3. Walk the road from left to right with a pointer.  
4. When the pointer lands on a dark position, place a new bulb at `min(n-1, current + 1)`.  
5. Jump the pointer past the entire stretch that the new bulb just lit.  
6. Count every placement. When the pointer reaches the end of the road, that count is the answer.

This greedy left-to-right placement with maximum right reach gives the minimum number of additional bulbs.

## Data Structures Used

- Difference array – records the start and end of every existing bulb’s range in O(1) time per bulb.  
- Boolean covered array – stores the final illumination status of every position after the difference array is processed.  
- Simple integer variables – keep track of the running coverage sum, the answer, and the current pointer.

These structures keep both time and space linear, which is necessary because n can be up to 10^5.

## Operations & Behavior Summary

- Build the difference array by adding +1 at the left end and -1 just after the right end of every existing bulb range.  
- Sweep once from left to right, maintaining a running sum, to fill the covered boolean array.  
- Start a pointer at position 0.  
- Skip every already-covered position.  
- On the first dark position, place a bulb at the right-most legal location that still covers it.  
- Advance the pointer past the three positions that the new bulb covers.  
- Repeat until the pointer leaves the array.  
- Return the total number of bulbs placed.

## Complexity

| Complexity       | Value | Explanation                                                                 |
|------------------|-------|-----------------------------------------------------------------------------|
| Time Complexity  | O(n)  | One pass to build the difference array, one pass to build the covered array, and one final greedy scan. |
| Space Complexity | O(n)  | The difference array and the covered boolean array each need O(n) space.    |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    int minLights(vector<int>& lights) {
        int n = lights.size();
        vector<int> diff(n + 1, 0);
        for (int i = 0; i < n; ++i) {
            if (lights[i] > 0) {
                int L = max(0, i - lights[i]);
                int R = min(n - 1, i + lights[i]);
                diff[L]++;
                diff[R + 1]--;
            }
        }
        vector<bool> covered(n, false);
        int cur = 0;
        for (int i = 0; i < n; ++i) {
            cur += diff[i];
            covered[i] = cur > 0;
        }
        int ans = 0;
        int i = 0;
        while (i < n) {
            if (covered[i]) {
                ++i;
                continue;
            }
            int place = min(n - 1, i + 1);
            ++ans;
            int right = min(n - 1, place + 1);
            i = right + 1;
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public int minLights(int[] lights) {
        int n = lights.length;
        int[] diff = new int[n + 1];
        for (int i = 0; i < n; i++) {
            if (lights[i] > 0) {
                int L = Math.max(0, i - lights[i]);
                int R = Math.min(n - 1, i + lights[i]);
                diff[L]++;
                diff[R + 1]--;
            }
        }
        boolean[] covered = new boolean[n];
        int cur = 0;
        for (int i = 0; i < n; i++) {
            cur += diff[i];
            covered[i] = cur > 0;
        }
        int ans = 0;
        int i = 0;
        while (i < n) {
            if (covered[i]) {
                i++;
                continue;
            }
            int place = Math.min(n - 1, i + 1);
            ans++;
            int right = Math.min(n - 1, place + 1);
            i = right + 1;
        }
        return ans;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[]} lights
 * @return {number}
 */
var minLights = function(lights) {
    const n = lights.length;
    const diff = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        if (lights[i] > 0) {
            const L = Math.max(0, i - lights[i]);
            const R = Math.min(n - 1, i + lights[i]);
            diff[L]++;
            diff[R + 1]--;
        }
    }
    const covered = new Array(n).fill(false);
    let cur = 0;
    for (let i = 0; i < n; i++) {
        cur += diff[i];
        covered[i] = cur > 0;
    }
    let ans = 0;
    let i = 0;
    while (i < n) {
        if (covered[i]) {
            i++;
            continue;
        }
        const place = Math.min(n - 1, i + 1);
        ans++;
        const right = Math.min(n - 1, place + 1);
        i = right + 1;
    }
    return ans;
};
```

### TypeScript
```typescript
function minLights(lights: number[]): number {
    const n = lights.length;
    const diff = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        if (lights[i] > 0) {
            const L = Math.max(0, i - lights[i]);
            const R = Math.min(n - 1, i + lights[i]);
            diff[L]++;
            diff[R + 1]--;
        }
    }
    const covered = new Array(n).fill(false);
    let cur = 0;
    for (let i = 0; i < n; i++) {
        cur += diff[i];
        covered[i] = cur > 0;
    }
    let ans = 0;
    let i = 0;
    while (i < n) {
        if (covered[i]) {
            i++;
            continue;
        }
        const place = Math.min(n - 1, i + 1);
        ans++;
        const right = Math.min(n - 1, place + 1);
        i = right + 1;
    }
    return ans;
};
```

### Python3
```python
class Solution:
    def minLights(self, lights: list[int]) -> int:
        n = len(lights)
        diff = [0] * (n + 1)
        for i in range(n):
            if lights[i] > 0:
                L = max(0, i - lights[i])
                R = min(n - 1, i + lights[i])
                diff[L] += 1
                diff[R + 1] -= 1
        covered = [False] * n
        cur = 0
        for i in range(n):
            cur += diff[i]
            covered[i] = cur > 0
        ans = 0
        i = 0
        while i < n:
            if covered[i]:
                i += 1
                continue
            place = min(n - 1, i + 1)
            ans += 1
            right = min(n - 1, place + 1)
            i = right + 1
        return ans
```

### Go
```go
func minLights(lights []int) int {
    n := len(lights)
    diff := make([]int, n+1)
    for i := 0; i < n; i++ {
        if lights[i] > 0 {
            L := max(0, i-lights[i])
            R := min(n-1, i+lights[i])
            diff[L]++
            diff[R+1]--
        }
    }
    covered := make([]bool, n)
    cur := 0
    for i := 0; i < n; i++ {
        cur += diff[i]
        covered[i] = cur > 0
    }
    ans := 0
    i := 0
    for i < n {
        if covered[i] {
            i++
            continue
        }
        place := min(n-1, i+1)
        ans++
        right := min(n-1, place+1)
        i = right + 1
    }
    return ans
}

func max(a, b int) int {
    if a > b {
        return a
    }
    return b
}

func min(a, b int) int {
    if a < b {
        return a
    }
    return b
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

All six language versions follow the exact same logic. Only the syntax changes.

First I create a difference array of size n+1 filled with zeros. For every index that already has a working bulb I calculate its left and right reach, then I increment the difference at the left end and decrement it one past the right end. This marks the whole range in constant time.

Next I walk from left to right once, keeping a running sum. Whenever the running sum is positive the current position is covered, so I store true in the covered array. After this pass I know exactly which spots still need light.

I set the answer to zero and start a pointer at the beginning of the road. While the pointer is still inside the array I check the current position. If it is already covered I simply move one step forward. If it is dark I must place a new bulb. The farthest legal place that still covers the dark spot is `min(n-1, current + 1)`. I increase the answer by one and jump the pointer past the rightmost position that the new bulb lights. Because every new bulb covers a continuous segment and I always place it as far right as possible, the total number of placements stays minimal.

When the pointer finally leaves the array the answer already holds the fewest extra bulbs required. The same steps are written in C++, Java, JavaScript, TypeScript, Python3 and Go with only language-specific syntax differences.

## Examples

**Example 1**  
Input: lights = [0, 0, 0, 0]  
Output: 2  

Trace:  
No existing bulbs, so the whole road is dark.  
Place a bulb at position 1 (covers 0-2).  
Next dark position is 3.  
Place a bulb at position 3 (covers 2-3).  
Total = 2.

**Example 2**  
Input: lights = [0, 0, 0, 2, 0]  
Output: 1  

Trace:  
The bulb at index 3 already covers positions 1 through 4.  
Only position 0 is dark.  
Place one bulb at position 1 (covers 0-2).  
Everything is now lit.  
Total = 1.

**Example 3**  
Input: lights = [0]  
Output: 1  

Trace:  
Single dark position.  
Place a bulb at position 0.  
Total = 1.

## How to Use / Run Locally

**C++**  
1. Copy the C++ code into a file named `main.cpp`.  
2. Compile with `g++ -std=c++17 main.cpp -o main`.  
3. Run with `./main`.

**Java**  
1. Copy the Java code into a file named `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Run with `java Solution`.

**JavaScript**  
1. Copy the JavaScript code into a file named `solution.js`.  
2. Run with `node solution.js`.

**TypeScript**  
1. Copy the TypeScript code into a file named `solution.ts`.  
2. Compile with `tsc solution.ts`.  
3. Run the generated `solution.js` with `node solution.js`.

**Python3**  
1. Copy the Python code into a file named `solution.py`.  
2. Run with `python3 solution.py`.

**Go**  
1. Copy the Go code into a file named `main.go`.  
2. Run with `go run main.go`.

You can add a simple main function or test harness in each language to feed sample inputs and print the result.

## Notes & Optimizations

- The difference-array technique is essential. A naïve loop that marks each range would be O(n²) and would time out for n = 10^5.  
- Always placing the new bulb at `min(n-1, dark + 1)` is optimal because it maximises the right reach while still covering the current dark position.  
- Edge cases to watch: n = 1, all positions already covered, and the last position being the only dark one.  
- An alternative would be to collect the free intervals and solve each interval independently, but the single left-to-right greedy scan is simpler and equally efficient.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
