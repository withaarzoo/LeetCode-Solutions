# Match Substring After Replacement - LeetCode 2301 Solution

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

You are given two strings `s` and `sub`. You are also given a list of character mappings. Each mapping tells you that you are allowed to replace one character with another inside `sub`.

The rule is simple: every character in `sub` can be replaced at most once. You can also choose to leave a character unchanged.

Your task is to decide whether it is possible to turn `sub` into a contiguous substring of `s` by applying zero or more of these allowed replacements. If yes, return true. Otherwise return false.

This is a classic string matching problem with limited character substitutions, often appearing in competitive programming contests and coding interviews under the names Match Substring After Replacement or substring matching with mappings.

## Constraints

- 1 <= sub.length <= s.length <= 5000
- 0 <= mappings.length <= 1000
- mappings[i].length == 2
- old character is never equal to new character in any mapping
- Both `s` and `sub` contain only uppercase letters, lowercase letters, and digits
- Mapping characters are also only letters or digits

## Intuition

The first thing that stood out was the size of the strings. Both can be up to 5000 characters, so any solution slower than roughly O(n * m) would be too slow for typical time limits.

I realized I never actually need to build the modified version of `sub`. I only need to check, for every possible window of length m inside `s`, whether each character of `sub` can become the character sitting under it. That means either the two characters are already equal, or there is a mapping that allows the change.

Building a fast lookup for the mappings became the key observation. Once I can answer “can character a turn into character b?” in constant time, the rest of the problem reduces to a simple sliding window scan.

## Approach

1. Create a fixed-size boolean matrix of size 128 x 128. This matrix will tell me instantly whether a given character is allowed to become another character.
2. Fill the matrix using the given mappings list. Each pair [old, new] sets the corresponding cell to true.
3. Slide a window of length equal to `sub` across the entire string `s`.
4. For every window, compare characters position by position. If a character differs and the matrix says the required replacement is not allowed, reject that window.
5. If any window passes all character checks, return true. If no window works, return false.

This approach stays simple, uses constant extra memory, and stays well within time limits even for the maximum constraints.

## Data Structures Used

- 128 x 128 boolean matrix (or 2D array): Chosen because the character set is small (letters and digits). It gives O(1) lookup for every possible replacement and uses a fixed amount of memory.
- No dynamic maps or sets are needed. A fixed matrix avoids hash collisions and extra constant factors that come with hash-based structures.

## Operations & Behavior Summary

- First, mark every allowed replacement in the boolean matrix.
- Then iterate over every possible starting index in `s` that can hold a substring of length m.
- For each starting index, walk through the m positions of the current window.
- At every position decide: characters match already, or the matrix allows the needed change.
- Early exit from a window as soon as one position fails.
- Return true on the first successful window; otherwise return false after checking all windows.

## Complexity

| Type              | Value                          | Explanation |
|-------------------|--------------------------------|-------------|
| Time Complexity   | O((n - m + 1) * m + k)         | n = length of s, m = length of sub, k = number of mappings. Building the matrix costs O(k). Checking every window costs O((n - m + 1) * m). |
| Space Complexity  | O(1)                           | The 128 x 128 matrix uses a fixed amount of memory. No extra structures grow with input size. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    bool matchReplacement(string s, string sub, vector<vector<char>>& mappings) {
        bool can[128][128] = {};
        for (auto& m : mappings) {
            can[m[0]][m[1]] = true;
        }
        int n = s.size(), m = sub.size();
        for (int i = 0; i <= n - m; ++i) {
            bool ok = true;
            for (int j = 0; j < m; ++j) {
                char a = sub[j], b = s[i + j];
                if (a != b && !can[a][b]) {
                    ok = false;
                    break;
                }
            }
            if (ok) return true;
        }
        return false;
    }
};
```

### Java
```java
class Solution {
    public boolean matchReplacement(String s, String sub, char[][] mappings) {
        boolean[][] can = new boolean[128][128];
        for (char[] m : mappings) {
            can[m[0]][m[1]] = true;
        }
        int n = s.length(), m = sub.length();
        for (int i = 0; i <= n - m; i++) {
            boolean ok = true;
            for (int j = 0; j < m; j++) {
                char a = sub.charAt(j), b = s.charAt(i + j);
                if (a != b && !can[a][b]) {
                    ok = false;
                    break;
                }
            }
            if (ok) return true;
        }
        return false;
    }
}
```

### JavaScript
```javascript
/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */
var matchReplacement = function(s, sub, mappings) {
    const can = Array.from({length: 128}, () => Array(128).fill(false));
    for (const m of mappings) {
        can[m[0].charCodeAt(0)][m[1].charCodeAt(0)] = true;
    }
    const n = s.length, m = sub.length;
    for (let i = 0; i <= n - m; i++) {
        let ok = true;
        for (let j = 0; j < m; j++) {
            const a = sub.charCodeAt(j), b = s.charCodeAt(i + j);
            if (a !== b && !can[a][b]) {
                ok = false;
                break;
            }
        }
        if (ok) return true;
    }
    return false;
};
```

### TypeScript
```typescript
function matchReplacement(s: string, sub: string, mappings: string[][]): boolean {
    const can: boolean[][] = Array.from({length: 128}, () => Array(128).fill(false));
    for (const m of mappings) {
        can[m[0].charCodeAt(0)][m[1].charCodeAt(0)] = true;
    }
    const n = s.length, m = sub.length;
    for (let i = 0; i <= n - m; i++) {
        let ok = true;
        for (let j = 0; j < m; j++) {
            const a = sub.charCodeAt(j), b = s.charCodeAt(i + j);
            if (a !== b && !can[a][b]) {
                ok = false;
                break;
            }
        }
        if (ok) return true;
    }
    return false;
};
```

### Python3
```python
class Solution:
    def matchReplacement(self, s: str, sub: str, mappings: list[list[str]]) -> bool:
        can = [[False] * 128 for _ in range(128)]
        for m in mappings:
            can[ord(m[0])][ord(m[1])] = True
        n, m = len(s), len(sub)
        for i in range(n - m + 1):
            ok = True
            for j in range(m):
                a, b = ord(sub[j]), ord(s[i + j])
                if a != b and not can[a][b]:
                    ok = False
                    break
            if ok:
                return True
        return False
```

### Go
```go
func matchReplacement(s string, sub string, mappings [][]byte) bool {
    can := [128][128]bool{}
    for _, m := range mappings {
        can[m[0]][m[1]] = true
    }
    n, m := len(s), len(sub)
    for i := 0; i <= n-m; i++ {
        ok := true
        for j := 0; j < m; j++ {
            a, b := sub[j], s[i+j]
            if a != b && !can[a][b] {
                ok = false
                break
            }
        }
        if ok {
            return true
        }
    }
    return false
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The logic is identical across all six languages. Only the syntax changes.

I start by allocating a 128-by-128 boolean table. Every entry begins as false. Because ASCII values of letters and digits stay below 128, I can safely index the table with the raw character values.

Next I walk through the mappings list once. For every pair I mark the corresponding cell true. After this step the table knows every legal replacement the problem allows.

I store the lengths of both strings so I do not keep asking for size or length inside the loops.

The outer loop runs from index 0 up to n - m. Each value is a candidate starting position for a window of length m.

Inside that loop I assume the current window is valid and then verify every character. For position j I compare sub[j] with s[i + j]. If they differ, I look up the matrix. When the matrix says the change is illegal, I mark the window invalid and stop checking further positions in that window.

If the inner loop finishes without finding any illegal position, the window is valid and I return true immediately.

If the outer loop ends without ever finding a valid window, I return false.

The early break inside the inner loop is only an optimization. Correctness does not depend on it. Using a fixed matrix instead of a hash map keeps every lookup O(1) and removes any risk of hash overhead.

Edge cases such as empty mappings, identical strings, or single-character strings are handled naturally by the same logic. When no mappings exist, the matrix stays empty and only exact matches succeed. When sub is already a substring of s, the equal-character check succeeds without ever looking at the matrix.

## Examples

**Example 1**  
Input: s = "fool3e7bar", sub = "leet", mappings = [["e","3"],["t","7"],["t","8"]]  
Output: true  

Trace:  
- Window starting at index 1 of s is "ool3".  
- Window starting at index 2 is "ol3e".  
- Window starting at index 3 is "l3e7".  
- Check position 0: 'l' == 'l'  
- Check position 1: 'e' can become '3' (mapping exists)  
- Check position 2: 'e' == 'e'  
- Check position 3: 't' can become '7' (mapping exists)  
- All positions pass, so return true.

**Example 2**  
Input: s = "fooleetbar", sub = "f00l", mappings = [["o","0"]]  
Output: false  

Trace:  
No window of length 4 can be formed from "f00l" because the required replacements are not all present (and the reverse mapping from 0 to o is not allowed). Every candidate window fails at least one character check.

**Example 3**  
Input: s = "Fool33tbaR", sub = "leetd", mappings = [["e","3"],["t","7"],["t","8"],["d","b"],["p","b"]]  
Output: true  

Trace:  
Window "l33tb" succeeds after replacing the two e’s with 3 and the final d with b.

## How to Use / Run Locally

**C++**  
Save the solution in a file named `main.cpp`. Compile with:  
`g++ -std=c++17 main.cpp -o main`  
Run with:  
`./main`

**Java**  
Save the solution in a file named `Solution.java`. Compile with:  
`javac Solution.java`  
Run with:  
`java Solution`

**JavaScript**  
Save the solution in a file named `solution.js`. Run with Node:  
`node solution.js`

**TypeScript**  
Save the solution in a file named `solution.ts`. Compile with:  
`tsc solution.ts`  
Then run the generated JavaScript file with Node, or use `ts-node solution.ts` if you have ts-node installed.

**Python3**  
Save the solution in a file named `solution.py`. Run with:  
`python3 solution.py`

**Go**  
Save the solution in a file named `main.go`. Run with:  
`go run main.go`

In every language you will need to add a small driver (main function or test harness) that creates the input strings and mappings and prints the boolean result. The core function itself is ready to drop into a LeetCode-style judge.

## Notes & Optimizations

- The fixed 128 x 128 matrix is the main optimization. It replaces any hash-based map and gives true O(1) lookups.
- Early exit inside a failing window avoids unnecessary character comparisons.
- Because the character set is limited to letters and digits, the matrix never wastes space on unused ASCII ranges.
- An alternative approach using a map of sets would also be correct but slower by a constant factor and would use more memory.
- The solution already handles the maximum constraints comfortably; further asymptotic improvements are not required for this problem size.
- Watch out for the fact that mappings are one-directional. You cannot reverse a mapping unless the reverse pair is also present in the list.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
