# Bulb Switcher II - LeetCode 672 Solution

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

There is a room with n bulbs. All of them start turned on. There are four special buttons on the wall. Each button flips a different group of bulbs.

Button 1 flips every bulb.  
Button 2 flips only the even-numbered bulbs.  
Button 3 flips only the odd-numbered bulbs.  
Button 4 flips bulbs whose labels are of the form 3k + 1 (1, 4, 7, 10, ...).

You must press the buttons exactly `presses` times. On each press you can choose any of the four buttons. After finishing all the presses, different sequences can leave the bulbs in different on/off patterns.

The task is to return how many distinct final patterns are possible.

This is the classic Bulb Switcher II problem (LeetCode 672). It tests understanding of state space reduction, parity of button presses, and how limited operations create only a small number of reachable configurations.

## Constraints

- 1 <= n <= 1000
- 0 <= presses <= 1000

## Intuition

The first useful observation is that pressing any button twice is the same as not pressing it at all. So only the parity (odd or even count) of each button matters for the final state of the bulbs.

There are only four buttons, which means only 16 possible parity combinations. Not every combination is reachable with exactly `presses` presses, but checking the reachable ones is cheap.

Once I know which parity combinations are possible, I can simulate the effect of each combination on all n bulbs and collect the unique resulting patterns. Because the number of combinations is fixed at 16, the whole search stays fast even when n is 1000.

## Approach

I represent each possible parity pattern as a 4-bit mask. Bit 0 stands for button 1, bit 1 for button 2, bit 2 for button 3, and bit 3 for button 4.

For every mask from 0 to 15 I count how many bits are set. That count is the smallest number of presses needed to realize the pattern. The pattern is reachable only when `presses` is at least that count and the difference is even (extra presses can always be added in pairs).

When a mask is reachable I build the final bulb configuration:

- Start with every bulb on.
- For each bulb index i (0-based) I count how many of the four buttons flip it under the current mask.
- If the total number of flips is odd, the bulb ends up off.

I store every finished configuration in a set so duplicates are removed automatically. The size of the set is the answer.

This approach works for the full range of constraints and never needs to explore the actual order of presses.

## Data Structures Used

- A set (or hash set) of strings. Each string is a complete on/off configuration of the n bulbs. The set guarantees that only unique patterns are counted.
- A temporary character array or string of length n while building each configuration.
- A simple integer mask and a few counters. No heavy data structures are required.

The set is the only extra structure that grows with the answer size, which is at most 16.

## Operations & Behavior Summary

1. Create an empty set that will hold distinct final states.
2. Loop over every integer mask from 0 to 15.
3. Count the number of set bits in the mask (the minimum presses required).
4. Skip the mask if it cannot be reached with exactly the given number of presses.
5. For every reachable mask, create a fresh string of n '1' characters (all bulbs on).
6. Walk through each bulb and apply the four flip rules according to the bits of the mask.
7. If a bulb receives an odd number of flips, change it to '0'.
8. Insert the finished string into the set.
9. After all masks are processed, return the size of the set.

That is the entire algorithm in plain English.

## Complexity

| Metric            | Value   | Explanation                                      |
|-------------------|---------|--------------------------------------------------|
| Time Complexity   | O(n)    | 16 masks are examined; each costs O(n) work to build the state string. |
| Space Complexity  | O(n)    | The set stores at most 16 strings, each of length n. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    int flipLights(int n, int presses) {
        set<string> states;
        for (int mask = 0; mask < 16; ++mask) {
            int ones = __builtin_popcount(mask);
            if (presses < ones || (presses - ones) % 2 != 0) continue;
            string s(n, '1');
            for (int i = 0; i < n; ++i) {
                int flips = 0;
                if (mask & 1) flips++;
                if ((mask & 2) && (i % 2 == 1)) flips++;
                if ((mask & 4) && (i % 2 == 0)) flips++;
                if ((mask & 8) && (i % 3 == 0)) flips++;
                if (flips % 2) s[i] = '0';
            }
            states.insert(s);
        }
        return states.size();
    }
};
```

### Java
```java
class Solution {
    public int flipLights(int n, int presses) {
        Set<String> states = new HashSet<>();
        for (int mask = 0; mask < 16; mask++) {
            int ones = Integer.bitCount(mask);
            if (presses < ones || (presses - ones) % 2 != 0) continue;
            char[] s = new char[n];
            Arrays.fill(s, '1');
            for (int i = 0; i < n; i++) {
                int flips = 0;
                if ((mask & 1) != 0) flips++;
                if ((mask & 2) != 0 && (i % 2 == 1)) flips++;
                if ((mask & 4) != 0 && (i % 2 == 0)) flips++;
                if ((mask & 8) != 0 && (i % 3 == 0)) flips++;
                if (flips % 2 != 0) s[i] = '0';
            }
            states.add(new String(s));
        }
        return states.size();
    }
}
```

### JavaScript
```javascript
/**
 * @param {number} n
 * @param {number} presses
 * @return {number}
 */
var flipLights = function(n, presses) {
    const states = new Set();
    for (let mask = 0; mask < 16; mask++) {
        let ones = 0;
        for (let b = 0; b < 4; b++) if (mask & (1 << b)) ones++;
        if (presses < ones || (presses - ones) % 2 !== 0) continue;
        let s = Array(n).fill('1');
        for (let i = 0; i < n; i++) {
            let flips = 0;
            if (mask & 1) flips++;
            if ((mask & 2) && (i % 2 === 1)) flips++;
            if ((mask & 4) && (i % 2 === 0)) flips++;
            if ((mask & 8) && (i % 3 === 0)) flips++;
            if (flips % 2) s[i] = '0';
        }
        states.add(s.join(''));
    }
    return states.size;
};
```

### TypeScript
```typescript
function flipLights(n: number, presses: number): number {
    const states = new Set<string>();
    for (let mask = 0; mask < 16; mask++) {
        let ones = 0;
        for (let b = 0; b < 4; b++) if (mask & (1 << b)) ones++;
        if (presses < ones || (presses - ones) % 2 !== 0) continue;
        const s = Array(n).fill('1');
        for (let i = 0; i < n; i++) {
            let flips = 0;
            if (mask & 1) flips++;
            if ((mask & 2) && (i % 2 === 1)) flips++;
            if ((mask & 4) && (i % 2 === 0)) flips++;
            if ((mask & 8) && (i % 3 === 0)) flips++;
            if (flips % 2) s[i] = '0';
        }
        states.add(s.join(''));
    }
    return states.size;
};
```

### Python3
```python
class Solution:
    def flipLights(self, n: int, presses: int) -> int:
        states = set()
        for mask in range(16):
            ones = bin(mask).count('1')
            if presses < ones or (presses - ones) % 2 != 0:
                continue
            s = ['1'] * n
            for i in range(n):
                flips = 0
                if mask & 1:
                    flips += 1
                if (mask & 2) and (i % 2 == 1):
                    flips += 1
                if (mask & 4) and (i % 2 == 0):
                    flips += 1
                if (mask & 8) and (i % 3 == 0):
                    flips += 1
                if flips % 2:
                    s[i] = '0'
            states.add(''.join(s))
        return len(states)
```

### Go
```go
func flipLights(n int, presses int) int {
    states := make(map[string]bool)
    for mask := 0; mask < 16; mask++ {
        ones := bits.OnesCount(uint(mask))
        if presses < ones || (presses-ones)%2 != 0 {
            continue
        }
        s := make([]byte, n)
        for i := range s {
            s[i] = '1'
        }
        for i := 0; i < n; i++ {
            flips := 0
            if mask&1 != 0 {
                flips++
            }
            if mask&2 != 0 && i%2 == 1 {
                flips++
            }
            if mask&4 != 0 && i%2 == 0 {
                flips++
            }
            if mask&8 != 0 && i%3 == 0 {
                flips++
            }
            if flips%2 != 0 {
                s[i] = '0'
            }
        }
        states[string(s)] = true
    }
    return len(states)
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The core logic is identical in every language. Only the syntax for bit counting, string construction, and set insertion changes.

I begin by preparing a collection that stores unique configurations. In C++ and Java this is a set of strings. In JavaScript and TypeScript it is a Set of strings. In Python it is a set of strings. In Go it is a map from string to bool used as a set.

Next I iterate over every possible 4-bit mask. For each mask I compute the number of buttons that are pressed an odd number of times. If that number is larger than the allowed presses, or if the remaining presses cannot be paired up evenly, the mask is impossible and I continue to the next one.

When the mask is valid I allocate a fresh string of length n filled with the character that means “on”. Then I examine every bulb position. For the current position I add one for each button that affects it under the present mask:

- Button 1 always contributes when its bit is set.
- Button 2 contributes only on odd indices when its bit is set.
- Button 3 contributes only on even indices when its bit is set.
- Button 4 contributes only when the index is divisible by 3 and its bit is set.

If the sum is odd I flip the character to “off”. After the whole row of bulbs is processed I insert the resulting string into the collection. Because the collection is a set, identical strings are stored only once.

When the loop finishes, the number of stored strings is exactly the number of distinct reachable states, so that number is returned.

Edge cases are handled automatically:

- presses = 0 yields only the all-on state.
- n = 1 produces at most two different results.
- Large n still finishes quickly because the outer loop is fixed at 16 iterations.

The same reasoning applies to every language version; only the concrete statements that create the string, count bits, and insert into the set differ.

## Examples

Example 1  
Input: n = 1, presses = 1  
Output: 2  

Only one bulb exists. Pressing button 1 turns it off. Pressing button 2 (or 3 or 4) leaves it on because those buttons do not affect bulb 1 in a way that changes the single-bulb result under the reachable masks. Two distinct patterns appear.

Example 2  
Input: n = 2, presses = 1  
Output: 3  

With two bulbs the reachable single-press patterns produce three different pairs: both off, first on and second off, first off and second on.

Example 3  
Input: n = 3, presses = 1  
Output: 4  

Four different masks are reachable with one press. Each produces a unique three-bulb configuration, so the answer is 4.

## How to Use / Run Locally

C++  
Save the code in a file named `main.cpp`. Compile with  
`g++ -std=c++17 main.cpp -o bulb`  
Run with  
`./bulb`  
You can hard-code test cases inside `main` or read n and presses from standard input.

Java  
Save the class in `Solution.java`. Compile with  
`javac Solution.java`  
Run with  
`java Solution`  
Add a `main` method that creates a Solution object and prints the result for a few sample inputs.

JavaScript  
Save the function in `flipLights.js`. Run with Node:  
`node flipLights.js`  
Call the function with sample values and print the returned number.

TypeScript  
Save the function in `flipLights.ts`. Compile with  
`tsc flipLights.ts`  
Then run the generated JavaScript file with Node, or use `ts-node` if you prefer.

Python3  
Save the class in `solution.py`. Run with  
`python3 solution.py`  
Instantiate the class and call `flipLights` with test values inside an `if __name__ == "__main__":` block.

Go  
Save the function in `main.go`. Run with  
`go run main.go`  
Add a `main` function that prints the results of a few calls to `flipLights`.

## Notes & Optimizations

The maximum number of distinct states is small (at most 8 for n >= 3 and sufficient presses). Because the answer space is tiny, the set never becomes large.

An alternative way to solve the same problem is to hard-code the possible answers based on the value of n and presses. That approach is faster by a constant factor but harder to understand and easier to get wrong on edge cases. The mask-enumeration method stays clear and works for the full constraint range without special cases.

When n is greater than 6 the later bulbs follow the same flip pattern as earlier ones (the period is 6). Tracking only the first min(n, 6) bulbs would also be correct and would reduce the space slightly, but the current O(n) solution is already fast enough and simpler to implement correctly.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
