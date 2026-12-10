# Replace Elements in an Array - LeetCode 2295 Solution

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

You are given a 0-indexed array called `nums` that contains `n` distinct positive integers. You also receive a list of `m` operations. In each operation you must replace one existing number in the array with a new number that is not already present.

Specifically, the `i`-th operation tells you to replace the value `operations[i][0]` with the value `operations[i][1]`. The problem guarantees that the old value always exists in the current array and the new value does not.

After performing every operation in order, return the final state of the array.

This is a classic LeetCode medium problem that tests efficient array updates under tight constraints. A naive linear scan for every replacement would be too slow, so the key is finding a fast way to locate each number that needs to be changed.

## Constraints

- `n == nums.length`
- `m == operations.length`
- `1 <= n, m <= 10^5`
- All values in `nums` are distinct
- `operations[i].length == 2`
- `1 <= nums[i], operations[i][0], operations[i][1] <= 10^6`
- `operations[i][0]` is guaranteed to exist in `nums` when the `i`-th operation is applied
- `operations[i][1]` is guaranteed not to exist in `nums` when the `i`-th operation is applied

## Intuition

The first thing that stands out is the size of the input. Both the array and the list of operations can be as large as 100,000. Scanning the entire array for every single replacement would cost roughly `n * m` operations, which is far too slow.

Because every number stays unique at every moment, each value can appear in only one place. That observation immediately suggests keeping a direct mapping from value to its current index. Once you know the index of the number you want to replace, the rest of the work becomes a constant-time update.

## Approach

1. Build a hash map that records the current index of every number in `nums`.
2. Walk through the operations one by one.
3. For each pair `(oldValue, newValue)`:
   - Look up the index of `oldValue` in the map.
   - Write `newValue` into that same position in the array.
   - Remove the old key from the map and insert the new key with the same index.
4. After all operations finish, the array already holds the correct final values, so simply return it.

This keeps every replacement O(1) on average and produces an overall linear solution.

## Data Structures Used

- **Hash Map (value → index)**  
  Chosen because it gives average O(1) lookup, insertion, and deletion. It is the only extra structure needed to avoid repeated linear scans of the array.

- **The original array itself**  
  We update it in place. No second copy is required.

## Operations & Behavior Summary

- Initialize an empty map.
- Fill the map with every number from the input array and its index.
- For each operation:
  - Retrieve the current index of the old value.
  - Overwrite that array slot with the new value.
  - Delete the old mapping and create a new mapping for the replacement value.
- Return the modified array.

The map always stays synchronized with the array, so every future lookup remains correct.

## Complexity

| Metric            | Value     | Explanation |
|-------------------|-----------|-------------|
| Time Complexity   | O(n + m)  | Building the map costs O(n). Each of the m operations performs a constant number of map operations. |
| Space Complexity  | O(n)      | The map stores at most n entries (one for each distinct number currently in the array). |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    vector<int> arrayChange(vector<int>& nums, vector<vector<int>>& operations) {
        unordered_map<int, int> pos;
        for (int i = 0; i < nums.size(); ++i) {
            pos[nums[i]] = i;
        }
        for (auto& op : operations) {
            int oldVal = op[0];
            int newVal = op[1];
            int idx = pos[oldVal];
            nums[idx] = newVal;
            pos.erase(oldVal);
            pos[newVal] = idx;
        }
        return nums;
    }
};
```

### Java
```java
class Solution {
    public int[] arrayChange(int[] nums, int[][] operations) {
        Map<Integer, Integer> pos = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            pos.put(nums[i], i);
        }
        for (int[] op : operations) {
            int oldVal = op[0];
            int newVal = op[1];
            int idx = pos.get(oldVal);
            nums[idx] = newVal;
            pos.remove(oldVal);
            pos.put(newVal, idx);
        }
        return nums;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
    const pos = new Map();
    for (let i = 0; i < nums.length; i++) {
        pos.set(nums[i], i);
    }
    for (const [oldVal, newVal] of operations) {
        const idx = pos.get(oldVal);
        nums[idx] = newVal;
        pos.delete(oldVal);
        pos.set(newVal, idx);
    }
    return nums;
};
```

### TypeScript
```typescript
function arrayChange(nums: number[], operations: number[][]): number[] {
    const pos = new Map<number, number>();
    for (let i = 0; i < nums.length; i++) {
        pos.set(nums[i], i);
    }
    for (const [oldVal, newVal] of operations) {
        const idx = pos.get(oldVal)!;
        nums[idx] = newVal;
        pos.delete(oldVal);
        pos.set(newVal, idx);
    }
    return nums;
};
```

### Python3
```python
class Solution:
    def arrayChange(self, nums: list[int], operations: list[list[int]]) -> list[int]:
        pos = {val: i for i, val in enumerate(nums)}
        for old_val, new_val in operations:
            idx = pos[old_val]
            nums[idx] = new_val
            del pos[old_val]
            pos[new_val] = idx
        return nums
```

### Go
```go
func arrayChange(nums []int, operations [][]int) []int {
    pos := make(map[int]int, len(nums))
    for i, v := range nums {
        pos[v] = i
    }
    for _, op := range operations {
        oldVal, newVal := op[0], op[1]
        idx := pos[oldVal]
        nums[idx] = newVal
        delete(pos, oldVal)
        pos[newVal] = idx
    }
    return nums
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The core idea is identical in every language. The only differences are the exact syntax for maps and how you declare the function signature.

First you create a map that can answer “where is this number right now?” in constant time. A single pass over the input array fills the map.

Then you process the operations. For every pair you:

- Fetch the index of the value that must disappear.
- Place the new value at that exact index.
- Clean up the map so the old key is gone and the new key points to the same index.

Because the problem promises that the old value always exists and the new value never collides, you never need extra safety checks. The map stays consistent after every update, which is why later operations continue to work correctly.

Edge cases are naturally handled by the constraints: the array is never empty, every value is unique, and the replacement value is always fresh. No special handling for empty maps or missing keys is required.

The same sequence of steps works in C++, Java, JavaScript, TypeScript, Python, and Go. Only the map API changes (unordered_map, HashMap, Map, dict, map[int]int, etc.).

## Examples

**Example 1**  
Input: `nums = [1, 2, 4, 6]`, `operations = [[1, 3], [4, 7], [6, 1]]`  
Output: `[3, 2, 7, 1]`

Trace:
- Start with map {1:0, 2:1, 4:2, 6:3}
- Replace 1 → 3 at index 0 → array becomes [3, 2, 4, 6]
- Replace 4 → 7 at index 2 → array becomes [3, 2, 7, 6]
- Replace 6 → 1 at index 3 → array becomes [3, 2, 7, 1]

**Example 2**  
Input: `nums = [1, 2]`, `operations = [[1, 3], [2, 1], [3, 2]]`  
Output: `[2, 1]`

Trace:
- Start with map {1:0, 2:1}
- Replace 1 → 3 → array [3, 2]
- Replace 2 → 1 → array [3, 1]
- Replace 3 → 2 → array [2, 1]

## How to Use / Run Locally

**C++**  
Save the code in a file named `main.cpp`. Compile with `g++ -std=c++17 main.cpp -o main` and run `./main`. Add a simple driver that reads the input and prints the result if you want to test interactively.

**Java**  
Place the code inside a class named `Solution` in a file `Solution.java`. Compile with `javac Solution.java` and run a small test harness that creates an instance and calls `arrayChange`.

**JavaScript**  
Save as `solution.js`. Run with Node.js: `node solution.js`. You can add a few console.log statements at the bottom to verify the examples.

**TypeScript**  
Save as `solution.ts`. Compile with `tsc solution.ts` then run the generated JavaScript, or use `ts-node solution.ts` if you have it installed.

**Python 3**  
Save as `solution.py`. Run with `python3 solution.py`. Add a short `if __name__ == "__main__":` block to test the sample inputs.

**Go**  
Save as `main.go`. Run with `go run main.go`. Include a main function that constructs the slices and prints the returned slice.

In every language the core function is ready to drop into a LeetCode-style judge or a local test file.

## Notes & Optimizations

The hash-map approach is optimal under the given constraints. Any solution that rescans the array for each operation will time out on the largest test cases.

Because the problem guarantees distinct values and valid operations, we can safely omit existence checks. Adding them would only slow the code down.

An alternative that tries to simulate the replacements with two maps (one for current values and one for the final mapping) is possible but more complicated and not necessary here. The single map that tracks live indices is the cleanest and fastest practical solution.

If the constraints ever allowed duplicate numbers, this exact technique would break and a different structure would be required. Under the current problem statement the approach is both correct and efficient.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
