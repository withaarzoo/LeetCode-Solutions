# Check if an Original String Exists Given Two Encoded Strings - LeetCode 2060 Solution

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

You are given two encoded strings `s1` and `s2`. Both strings contain only lowercase English letters and digits from 1 to 9.  

An original string made of lowercase letters can be encoded by splitting it into pieces and replacing some of those pieces with their lengths. The lengths appear as numbers in the encoded string.  

Your task is to decide whether there exists at least one original string that could produce both `s1` and `s2` after encoding. Return `true` if such a string exists, otherwise return `false`.  

This is a classic hard-level LeetCode string and dynamic programming problem that asks whether two different encodings can come from the same hidden original string.

## Constraints

- `1 <= s1.length, s2.length <= 40`
- `s1` and `s2` contain only digits `1-9` and lowercase English letters
- The number of consecutive digits in either string never exceeds 3

These limits keep the search space manageable even when we explore different ways to interpret the numbers.

## Intuition

The first thing that stood out is that we never see the original string. We only see two different ways it might have been encoded.  

Numbers in the encoded strings can represent different lengths, and a sequence of digits can be split in more than one way. Because of this, a simple character-by-character comparison will not work.  

I realized we need to walk through both strings at the same time while keeping track of how much length one side has already claimed over the other. If we can keep the claimed lengths balanced and make sure actual letters match when they appear, then an original string that produces both encodings must exist.

## Approach

We solve the problem with recursion plus memoization.  

We keep three pieces of state:  
- current index in `s1`  
- current index in `s2`  
- current length difference (how many more characters `s1` has covered compared with `s2`)  

When the difference is positive we must still consume length from `s2`. When it is negative we consume from `s1`. When the difference is zero and both sides show a letter, those letters must be the same.  

For a group of digits we try every possible number that can be formed (because consecutive digits are limited to three). Each choice updates the difference and we recurse.  

If we ever reach the end of both strings with a zero difference, we return true. Memoization on the triple `(i, j, diff)` prevents us from repeating the same work.

## Data Structures Used

- **Hash Map / Dictionary** – stores already computed states of the form `(index in s1, index in s2, current difference)`. This is the memoization table that makes the solution efficient.  
- **Recursion stack** – used by the depth-first search. Because the strings are short, the stack depth stays small and safe.

No other heavy data structures are needed.

## Operations & Behavior Summary

1. Start at positions (0, 0) with difference 0.  
2. If both strings are fully consumed and the difference is zero, success.  
3. If the current difference is non-negative, try to advance in `s2`:  
   - If digits are found, try every possible number those digits can form and subtract that number from the difference.  
   - If a letter is found, either spend one unit of the existing difference or match it against the corresponding letter in `s1` when the difference is already zero.  
4. Do the symmetric steps when the difference is non-positive, this time advancing in `s1` and adding numbers to the difference.  
5. Cache every result so the same state is never explored twice.  
6. Return true as soon as any path succeeds; otherwise return false after the entire search finishes.

## Complexity

| Complexity Type | Value | Explanation |
|-----------------|-------|-------------|
| Time Complexity | O(n × m × D) | n and m are the lengths of the two strings (≤ 40). D is the possible range of the length difference (a few hundred). Each state does constant work thanks to the digit-group size limit. |
| Space Complexity | O(n × m × D) | Space is dominated by the memoization table. The recursion stack is comparatively small. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    bool possiblyEquals(string s1, string s2) {
        int n = s1.size(), m = s2.size();
        unordered_map<long long, bool> memo;
        auto key = [](int i, int j, int d) {
            return ((long long)i << 40) | ((long long)j << 20) | (unsigned int)(d + 1000);
        };
        function<bool(int, int, int)> dfs = [&](int i, int j, int diff) -> bool {
            if (i == n && j == m) return diff == 0;
            long long k = key(i, j, diff);
            if (memo.count(k)) return memo[k];
            bool res = false;
            if (diff >= 0 && j < m) {
                if (isdigit(s2[j])) {
                    int num = 0;
                    for (int t = j; t < m && isdigit(s2[t]); ++t) {
                        num = num * 10 + (s2[t] - '0');
                        if (dfs(i, t + 1, diff - num)) {
                            res = true;
                            break;
                        }
                    }
                } else {
                    if (diff > 0) res = dfs(i, j + 1, diff - 1);
                    else if (i < n && !isdigit(s1[i]) && s1[i] == s2[j]) res = dfs(i + 1, j + 1, 0);
                }
            }
            if (!res && diff <= 0 && i < n) {
                if (isdigit(s1[i])) {
                    int num = 0;
                    for (int t = i; t < n && isdigit(s1[t]); ++t) {
                        num = num * 10 + (s1[t] - '0');
                        if (dfs(t + 1, j, diff + num)) {
                            res = true;
                            break;
                        }
                    }
                } else {
                    if (diff < 0) res = dfs(i + 1, j, diff + 1);
                    else if (j < m && !isdigit(s2[j]) && s1[i] == s2[j]) res = dfs(i + 1, j + 1, 0);
                }
            }
            return memo[k] = res;
        };
        return dfs(0, 0, 0);
    }
};
```

### Java
```java
class Solution {
    public boolean possiblyEquals(String s1, String s2) {
        int n = s1.length(), m = s2.length();
        Map<Long, Boolean> memo = new HashMap<>();
        return dfs(s1, s2, 0, 0, 0, n, m, memo);
    }
    private boolean dfs(String s1, String s2, int i, int j, int diff, int n, int m, Map<Long, Boolean> memo) {
        if (i == n && j == m) return diff == 0;
        long key = ((long)i << 40) | ((long)j << 20) | (diff + 1000);
        if (memo.containsKey(key)) return memo.get(key);
        boolean res = false;
        if (diff >= 0 && j < m) {
            if (Character.isDigit(s2.charAt(j))) {
                int num = 0;
                for (int t = j; t < m && Character.isDigit(s2.charAt(t)); t++) {
                    num = num * 10 + (s2.charAt(t) - '0');
                    if (dfs(s1, s2, i, t + 1, diff - num, n, m, memo)) {
                        res = true;
                        break;
                    }
                }
            } else {
                if (diff > 0) res = dfs(s1, s2, i, j + 1, diff - 1, n, m, memo);
                else if (i < n && !Character.isDigit(s1.charAt(i)) && s1.charAt(i) == s2.charAt(j))
                    res = dfs(s1, s2, i + 1, j + 1, 0, n, m, memo);
            }
        }
        if (!res && diff <= 0 && i < n) {
            if (Character.isDigit(s1.charAt(i))) {
                int num = 0;
                for (int t = i; t < n && Character.isDigit(s1.charAt(t)); t++) {
                    num = num * 10 + (s1.charAt(t) - '0');
                    if (dfs(s1, s2, t + 1, j, diff + num, n, m, memo)) {
                        res = true;
                        break;
                    }
                }
            } else {
                if (diff < 0) res = dfs(s1, s2, i + 1, j, diff + 1, n, m, memo);
                else if (j < m && !Character.isDigit(s2.charAt(j)) && s1.charAt(i) == s2.charAt(j))
                    res = dfs(s1, s2, i + 1, j + 1, 0, n, m, memo);
            }
        }
        memo.put(key, res);
        return res;
    }
}
```

### JavaScript
```javascript
/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var possiblyEquals = function(s1, s2) {
    const n = s1.length, m = s2.length;
    const memo = new Map();
    const key = (i, j, d) => `${i},${j},${d}`;
    const dfs = (i, j, diff) => {
        if (i === n && j === m) return diff === 0;
        const k = key(i, j, diff);
        if (memo.has(k)) return memo.get(k);
        let res = false;
        if (diff >= 0 && j < m) {
            if (s2[j] >= '0' && s2[j] <= '9') {
                let num = 0;
                for (let t = j; t < m && s2[t] >= '0' && s2[t] <= '9'; t++) {
                    num = num * 10 + (s2[t] - '0');
                    if (dfs(i, t + 1, diff - num)) {
                        res = true;
                        break;
                    }
                }
            } else {
                if (diff > 0) res = dfs(i, j + 1, diff - 1);
                else if (i < n && !(s1[i] >= '0' && s1[i] <= '9') && s1[i] === s2[j]) res = dfs(i + 1, j + 1, 0);
            }
        }
        if (!res && diff <= 0 && i < n) {
            if (s1[i] >= '0' && s1[i] <= '9') {
                let num = 0;
                for (let t = i; t < n && s1[t] >= '0' && s1[t] <= '9'; t++) {
                    num = num * 10 + (s1[t] - '0');
                    if (dfs(t + 1, j, diff + num)) {
                        res = true;
                        break;
                    }
                }
            } else {
                if (diff < 0) res = dfs(i + 1, j, diff + 1);
                else if (j < m && !(s2[j] >= '0' && s2[j] <= '9') && s1[i] === s2[j]) res = dfs(i + 1, j + 1, 0);
            }
        }
        memo.set(k, res);
        return res;
    };
    return dfs(0, 0, 0);
};
```

### TypeScript
```typescript
function possiblyEquals(s1: string, s2: string): boolean {
    const n = s1.length, m = s2.length;
    const memo = new Map<string, boolean>();
    const key = (i: number, j: number, d: number) => `${i},${j},${d}`;
    const dfs = (i: number, j: number, diff: number): boolean => {
        if (i === n && j === m) return diff === 0;
        const k = key(i, j, diff);
        if (memo.has(k)) return memo.get(k)!;
        let res = false;
        if (diff >= 0 && j < m) {
            if (s2[j] >= '0' && s2[j] <= '9') {
                let num = 0;
                for (let t = j; t < m && s2[t] >= '0' && s2[t] <= '9'; t++) {
                    num = num * 10 + (s2[t].charCodeAt(0) - 48);
                    if (dfs(i, t + 1, diff - num)) {
                        res = true;
                        break;
                    }
                }
            } else {
                if (diff > 0) res = dfs(i, j + 1, diff - 1);
                else if (i < n && !(s1[i] >= '0' && s1[i] <= '9') && s1[i] === s2[j]) res = dfs(i + 1, j + 1, 0);
            }
        }
        if (!res && diff <= 0 && i < n) {
            if (s1[i] >= '0' && s1[i] <= '9') {
                let num = 0;
                for (let t = i; t < n && s1[t] >= '0' && s1[t] <= '9'; t++) {
                    num = num * 10 + (s1[t].charCodeAt(0) - 48);
                    if (dfs(t + 1, j, diff + num)) {
                        res = true;
                        break;
                    }
                }
            } else {
                if (diff < 0) res = dfs(i + 1, j, diff + 1);
                else if (j < m && !(s2[j] >= '0' && s2[j] <= '9') && s1[i] === s2[j]) res = dfs(i + 1, j + 1, 0);
            }
        }
        memo.set(k, res);
        return res;
    };
    return dfs(0, 0, 0);
};
```

### Python3
```python
class Solution:
    def possiblyEquals(self, s1: str, s2: str) -> bool:
        n, m = len(s1), len(s2)
        memo = {}
        def dfs(i, j, diff):
            if i == n and j == m:
                return diff == 0
            key = (i, j, diff)
            if key in memo:
                return memo[key]
            res = False
            if diff >= 0 and j < m:
                if s2[j].isdigit():
                    num = 0
                    t = j
                    while t < m and s2[t].isdigit():
                        num = num * 10 + int(s2[t])
                        if dfs(i, t + 1, diff - num):
                            res = True
                            break
                        t += 1
                else:
                    if diff > 0:
                        res = dfs(i, j + 1, diff - 1)
                    elif i < n and not s1[i].isdigit() and s1[i] == s2[j]:
                        res = dfs(i + 1, j + 1, 0)
            if not res and diff <= 0 and i < n:
                if s1[i].isdigit():
                    num = 0
                    t = i
                    while t < n and s1[t].isdigit():
                        num = num * 10 + int(s1[t])
                        if dfs(t + 1, j, diff + num):
                            res = True
                            break
                        t += 1
                else:
                    if diff < 0:
                        res = dfs(i + 1, j, diff + 1)
                    elif j < m and not s2[j].isdigit() and s1[i] == s2[j]:
                        res = dfs(i + 1, j + 1, 0)
            memo[key] = res
            return res
        return dfs(0, 0, 0)
```

### Go
```go
func possiblyEquals(s1 string, s2 string) bool {
    n, m := len(s1), len(s2)
    memo := make(map[[3]int]bool)
    var dfs func(i, j, diff int) bool
    dfs = func(i, j, diff int) bool {
        if i == n && j == m {
            return diff == 0
        }
        key := [3]int{i, j, diff}
        if v, ok := memo[key]; ok {
            return v
        }
        res := false
        if diff >= 0 && j < m {
            if s2[j] >= '0' && s2[j] <= '9' {
                num := 0
                for t := j; t < m && s2[t] >= '0' && s2[t] <= '9'; t++ {
                    num = num*10 + int(s2[t]-'0')
                    if dfs(i, t+1, diff-num) {
                        res = true
                        break
                    }
                }
            } else {
                if diff > 0 {
                    res = dfs(i, j+1, diff-1)
                } else if i < n && !(s1[i] >= '0' && s1[i] <= '9') && s1[i] == s2[j] {
                    res = dfs(i+1, j+1, 0)
                }
            }
        }
        if !res && diff <= 0 && i < n {
            if s1[i] >= '0' && s1[i] <= '9' {
                num := 0
                for t := i; t < n && s1[t] >= '0' && s1[t] <= '9'; t++ {
                    num = num*10 + int(s1[t]-'0')
                    if dfs(t+1, j, diff+num) {
                        res = true
                        break
                    }
                }
            } else {
                if diff < 0 {
                    res = dfs(i+1, j, diff+1)
                } else if j < m && !(s2[j] >= '0' && s2[j] <= '9') && s1[i] == s2[j] {
                    res = dfs(i+1, j+1, 0)
                }
            }
        }
        memo[key] = res
        return res
    }
    return dfs(0, 0, 0)
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

All six implementations follow the same core logic. The only differences are syntax and how maps or memoization tables are written.

We begin by recording the lengths of both strings so we never recompute them inside the recursive calls.  

A memoization map is created. The key is the triple (position in s1, position in s2, current difference). In languages that do not support tuple keys directly we pack the three values into a single integer or string key.  

The recursive function first checks the base case: both indices have reached the end of their strings. Only a zero difference means the two encodings described exactly the same original string.  

If the difference is non-negative we are allowed to move forward in the second string. When we meet digits we keep reading consecutive digits (at most three) and try every possible integer those digits can form. Each choice subtracts that integer from the difference and we recurse. When we meet a letter we either spend one unit of the existing difference or, if the difference is already zero, we check that the corresponding character in the first string is the same letter and then advance both indices.  

The same steps are performed in the opposite direction when the difference is non-positive, this time adding numbers to the difference while moving through the first string.  

Because every state is cached, the search finishes quickly even though the difference can range over a few hundred possible values. If any path reaches the successful base case we return true; otherwise the two encodings cannot come from the same original string.

Edge cases such as strings that start with numbers, strings that contain only letters, or strings whose total possible lengths cannot match are all handled naturally by the same difference-tracking logic.

## Examples

**Example 1**  
Input: `s1 = "internationalization"`, `s2 = "i18n"`  
Output: `true`  

One possible original string is “internationalization”. It can stay unchanged to produce s1, or it can be split so that the middle part becomes the number 18, producing s2.

**Example 2**  
Input: `s1 = "l123e"`, `s2 = "44"`  
Output: `true`  

The original string “leetcode” can be encoded as “l123e” by replacing three single letters with their lengths, and as “44” by replacing the two halves “leet” and “code” with length 4 each.

**Example 3**  
Input: `s1 = "a5b"`, `s2 = "c5b"`  
Output: `false`  

Any original string that produces s1 must start with the letter ‘a’. Any original string that produces s2 must start with the letter ‘c’. These two requirements cannot be satisfied at the same time.

## How to Use / Run Locally

1. Copy the code for the language you want into a file (for example `solution.cpp`, `Solution.java`, `solution.js`, etc.).  
2. Make sure the function signature matches the one expected by the platform or by your local test harness.  
3. Compile and run:  
   - **C++**: `g++ -std=c++17 solution.cpp -o solution && ./solution`  
   - **Java**: `javac Solution.java && java Solution`  
   - **JavaScript**: `node solution.js`  
   - **TypeScript**: `tsc solution.ts && node solution.js`  
   - **Python3**: `python3 solution.py`  
   - **Go**: `go run solution.go`  
4. Add a few hard-coded test cases inside `main` / the driver function so you can quickly verify the examples above.

## Notes & Optimizations

- The constraint that consecutive digits never exceed three is the main reason the solution stays fast. Without it the number of ways to interpret a digit sequence would explode.  
- The difference value can theoretically become large, but in practice it stays bounded by the maximum possible original-string length (a few hundred). Adding a simple absolute-value guard if needed is safe.  
- An alternative bottom-up dynamic programming approach is possible, but the recursive version with memoization is shorter, easier to understand, and performs equally well under the given constraints.  
- Always remember that numbers cannot start with zero; the problem guarantees digits are from 1-9, so we never have to handle leading zeros.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
