# Toggle Light Bulbs - LeetCode 3842 Solution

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

You are given an array called bulbs. Every number in that array is between 1 and 100.  

There are exactly 100 light bulbs, numbered from 1 to 100. All of them start in the off state.  

For every value that appears in the bulbs array you flip the state of that particular bulb. If it was off you turn it on. If it was already on you turn it off.  

At the end you must return a list of all the bulb numbers that are still on. The list has to be sorted in ascending order. If no bulb is on, return an empty list.

This is a classic light bulb toggle problem that can be solved with a simple frequency count or array simulation.

## Constraints

- 1 <= bulbs.length <= 100
- 1 <= bulbs[i] <= 100

## Intuition

The first thing I noticed is that every bulb starts off. That means the final state of any bulb depends only on how many times it gets flipped.  

If a bulb is flipped an odd number of times it ends up on. If it is flipped an even number of times it ends up off again.  

Because there are only 100 possible bulbs and the input array is tiny, counting the flips for each bulb is both simple and fast.

## Approach

I create a fixed-size count array of length 101 so that the bulb numbers line up directly with the array indices.  

I walk through the input once and increase the count of every bulb number I see.  

After that I scan from bulb 1 to bulb 100. Whenever a count is odd I add that bulb number to the answer list.  

Because I scan in order, the answer is already sorted and I can return it immediately.

## Data Structures Used

- A fixed-size integer array of length 101. This stores how many times each bulb was toggled. Index 0 is unused so the bulb numbers match the indices exactly.
- A dynamic list (vector, ArrayList, or slice) that collects the final answer. It only stores the bulbs that remain on.

## Operations & Behavior Summary

1. Allocate a count array of size 101 and set every value to zero.  
2. For each number x in the input array, do count[x] = count[x] + 1.  
3. Create an empty result list.  
4. Loop from i = 1 to i = 100.  
5. If count[i] is odd, append i to the result list.  
6. Return the result list.

## Complexity

| Type              | Complexity | Explanation                                                                 |
|-------------------|------------|-----------------------------------------------------------------------------|
| Time Complexity   | O(n + 100) | One pass over the input of size n plus a constant scan of 100 bulbs.        |
| Space Complexity  | O(1)       | The count array is always size 101. Extra space does not grow with the input. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    vector<int> toggleLightBulbs(vector<int>& bulbs) {
        int cnt[101] = {};
        for (int x : bulbs) cnt[x]++;
        vector<int> ans;
        for (int i = 1; i <= 100; i++) {
            if (cnt[i] & 1) ans.push_back(i);
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public List<Integer> toggleLightBulbs(List<Integer> bulbs) {
        int[] cnt = new int[101];
        for (int x : bulbs) cnt[x]++;
        List<Integer> ans = new ArrayList<>();
        for (int i = 1; i <= 100; i++) {
            if ((cnt[i] & 1) == 1) ans.add(i);
        }
        return ans;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    const cnt = new Array(101).fill(0);
    for (const x of bulbs) cnt[x]++;
    const ans = [];
    for (let i = 1; i <= 100; i++) {
        if (cnt[i] & 1) ans.push(i);
    }
    return ans;
};
```

### TypeScript
```typescript
function toggleLightBulbs(bulbs: number[]): number[] {
    const cnt = new Array(101).fill(0);
    for (const x of bulbs) cnt[x]++;
    const ans: number[] = [];
    for (let i = 1; i <= 100; i++) {
        if (cnt[i] & 1) ans.push(i);
    }
    return ans;
};
```

### Python3
```python
class Solution:
    def toggleLightBulbs(self, bulbs: list[int]) -> list[int]:
        cnt = [0] * 101
        for x in bulbs:
            cnt[x] += 1
        ans = []
        for i in range(1, 101):
            if cnt[i] & 1:
                ans.append(i)
        return ans
```

### Go
```go
func toggleLightBulbs(bulbs []int) []int {
    cnt := make([]int, 101)
    for _, x := range bulbs {
        cnt[x]++
    }
    ans := make([]int, 0)
    for i := 1; i <= 100; i++ {
        if cnt[i]&1 == 1 {
            ans = append(ans, i)
        }
    }
    return ans
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

Across every language the logic stays the same.  

I first allocate a small integer array of length 101. All languages initialize it to zeros either automatically or with an explicit fill.  

Next I iterate over the input list once. For every value x I simply increment the corresponding slot in the count array. Because the problem guarantees that every value is between 1 and 100, no bounds checking is required.  

After the counting pass I create an empty result container. Then I walk from 1 to 100. The test “count[i] is odd” is written with a bitwise AND in C++, Java, JavaScript, TypeScript and Go, and with the same bitwise check in Python. Both styles work because an odd number always has the lowest bit set.  

Whenever the test succeeds I push the current index into the result. Walking the indices in ascending order guarantees the final list is already sorted, so no extra sorting step is needed.  

Edge cases are handled automatically:  
- If a bulb never appears, its count stays 0 (even) and it is never added.  
- If a bulb appears an even number of times it ends up off and is skipped.  
- If the input is empty the result list stays empty.  

The same steps appear in every language version; only the syntax for arrays, loops and list insertion changes.

## Examples

**Example 1**  
Input: bulbs = [10, 30, 20, 10]  
- Bulb 10 is toggled twice → ends off  
- Bulb 20 is toggled once → ends on  
- Bulb 30 is toggled once → ends on  
Output: [20, 30]

**Example 2**  
Input: bulbs = [100, 100]  
- Bulb 100 is toggled twice → ends off  
Output: []

**Example 3**  
Input: bulbs = [1, 2, 3, 1, 2]  
- Bulb 1 toggled twice → off  
- Bulb 2 toggled twice → off  
- Bulb 3 toggled once → on  
Output: [3]

## How to Use / Run Locally

**C++**  
Save the code in a file named main.cpp. Compile with g++ -std=c++17 main.cpp -o main and run ./main.

**Java**  
Save the code in Solution.java. Compile with javac Solution.java and run java Solution (add a small main method that creates a list and calls the function if you want to test quickly).

**JavaScript**  
Save the code in a file named solution.js. Run it with node solution.js after adding a few console.log test calls.

**TypeScript**  
Save the code in solution.ts. Compile with tsc solution.ts and then run the generated JavaScript with node, or use ts-node solution.ts directly.

**Python3**  
Save the code in solution.py. Run it with python3 solution.py after adding a short test block under if __name__ == "__main__".

**Go**  
Save the code in main.go. Run it with go run main.go after adding a main function that calls toggleLightBulbs with sample input.

## Notes & Optimizations

Because the maximum bulb number is fixed at 100, a plain array is faster and simpler than a hash map.  

You could also use a set and toggle membership (add if absent, remove if present). That works too, but you then need an extra sort at the end. The count-array approach already produces a sorted result for free.  

The solution stays O(1) extra space regardless of how large the input array becomes inside the given constraints.  

If the problem ever raised the upper limit on bulb numbers, a hash map would become the better choice, but under the current limits the fixed array is ideal.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
