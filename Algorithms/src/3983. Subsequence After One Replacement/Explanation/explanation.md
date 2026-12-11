# Subsequence After One Replacement - LeetCode 3983 Solution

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

You are given two strings `s` and `t` made of lowercase English letters. You are allowed to change at most one character in `s` to any other lowercase letter. After that change (or with no change at all), you need to check whether the new `s` can appear as a subsequence of `t`.

A subsequence means you can find all characters of `s` inside `t` in the same order, but they do not have to sit next to each other.

Return `true` if it is possible to make `s` a subsequence of `t` with at most one replacement. Otherwise return `false`.

This is LeetCode problem 3983: Subsequence After One Replacement. The task is a classic string subsequence check with a single allowed modification.

## Constraints

- 1 <= s.length, t.length <= 10^5
- Both strings contain only lowercase English letters

## Intuition

The first thing that stands out is the length check. If `s` is longer than `t`, it can never be a subsequence, even after one change. So that case is an instant false.

When the lengths are fine, the normal subsequence check is not enough because one character in `s` is allowed to become anything. That free character still needs a place inside `t`, but it can match any letter.

I realized I need a way to test every possible place to use that free match without trying them one by one. The clean idea is to record the earliest positions that cover a prefix of `s` and the latest positions that cover a suffix of `s`. Then, for every possible free index, I only need to see if there is at least one open slot between the prefix and the suffix.

## Approach

First compute an array called `left`.  
`left[i]` stores the left-most index in `t` that can match the first `i` characters of `s`.

Then compute an array called `right`.  
`right[i]` stores the right-most index in `t` that can match the suffix of `s` starting at index `i`.

If the whole of `s` can already be matched (`left[n]` stays inside `t`), return true immediately.

Otherwise walk through every possible index `i` where the single replacement could happen.  
The characters before `i` are covered by `left[i]` and the characters after `i` are covered by `right[i+1]`.  
If there is at least one unused position strictly between those two values, the free character can sit there and the answer is true.

If no such gap exists for any `i`, return false.

Both arrays are filled with simple two-pointer scans, so the whole solution stays linear.

## Data Structures Used

- Two integer arrays (`left` and `right`) of size `n+1`.  
  They store the earliest and latest matching positions. Arrays give constant-time access and are easy to fill in a single pass.

No other data structures are required. A few integer variables keep track of the current pointer while scanning `t`.

## Operations & Behavior Summary

1. Compare lengths. If `s` is longer than `t`, return false.
2. Fill the `left` array by walking through `s` from left to right and always taking the earliest possible match in `t`.
3. Fill the `right` array by walking through `s` from right to left and always taking the latest possible match in `t`.
4. Check the zero-change case: if `left[n]` is a valid index, return true.
5. For every possible free index `i`, test whether `left[i] < right[i+1] - 1`.  
   The first time the test succeeds, return true.
6. If every possible free index fails the gap test, return false.

## Complexity

| Type              | Value     | Explanation                                                                 |
|-------------------|-----------|-----------------------------------------------------------------------------|
| Time Complexity   | O(n + m)  | Each of the two pointer sweeps examines every character of `t` at most once. |
| Space Complexity  | O(n)      | Only the two arrays of size `n+1` are allocated.                            |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    bool canMakeSubsequence(string s, string t) {
        int n = s.size(), m = t.size();
        if (n > m) return false;
        vector<int> left(n + 1), right(n + 1);
        left[0] = -1;
        int j = 0;
        for (int i = 0; i < n; ++i) {
            while (j < m && t[j] != s[i]) ++j;
            if (j == m) left[i + 1] = m;
            else {
                left[i + 1] = j;
                ++j;
            }
        }
        right[n] = m;
        j = m - 1;
        for (int i = n - 1; i >= 0; --i) {
            while (j >= 0 && t[j] != s[i]) --j;
            if (j < 0) right[i] = -1;
            else {
                right[i] = j;
                --j;
            }
        }
        if (left[n] < m) return true;
        for (int i = 0; i < n; ++i) {
            if (left[i] < right[i + 1] - 1) return true;
        }
        return false;
    }
};
```

### Java
```java
class Solution {
    public boolean canMakeSubsequence(String s, String t) {
        int n = s.length(), m = t.length();
        if (n > m) return false;
        int[] left = new int[n + 1];
        int[] right = new int[n + 1];
        left[0] = -1;
        int j = 0;
        for (int i = 0; i < n; i++) {
            while (j < m && t.charAt(j) != s.charAt(i)) j++;
            if (j == m) left[i + 1] = m;
            else {
                left[i + 1] = j;
                j++;
            }
        }
        right[n] = m;
        j = m - 1;
        for (int i = n - 1; i >= 0; i--) {
            while (j >= 0 && t.charAt(j) != s.charAt(i)) j--;
            if (j < 0) right[i] = -1;
            else {
                right[i] = j;
                j--;
            }
        }
        if (left[n] < m) return true;
        for (int i = 0; i < n; i++) {
            if (left[i] < right[i + 1] - 1) return true;
        }
        return false;
    }
}
```

### JavaScript
```javascript
/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function(s, t) {
    const n = s.length, m = t.length;
    if (n > m) return false;
    const left = new Array(n + 1);
    const right = new Array(n + 1);
    left[0] = -1;
    let j = 0;
    for (let i = 0; i < n; i++) {
        while (j < m && t[j] !== s[i]) j++;
        if (j === m) left[i + 1] = m;
        else {
            left[i + 1] = j;
            j++;
        }
    }
    right[n] = m;
    j = m - 1;
    for (let i = n - 1; i >= 0; i--) {
        while (j >= 0 && t[j] !== s[i]) j--;
        if (j < 0) right[i] = -1;
        else {
            right[i] = j;
            j--;
        }
    }
    if (left[n] < m) return true;
    for (let i = 0; i < n; i++) {
        if (left[i] < right[i + 1] - 1) return true;
    }
    return false;
};
```

### TypeScript
```typescript
function canMakeSubsequence(s: string, t: string): boolean {
    const n = s.length, m = t.length;
    if (n > m) return false;
    const left = new Array(n + 1);
    const right = new Array(n + 1);
    left[0] = -1;
    let j = 0;
    for (let i = 0; i < n; i++) {
        while (j < m && t[j] !== s[i]) j++;
        if (j === m) left[i + 1] = m;
        else {
            left[i + 1] = j;
            j++;
        }
    }
    right[n] = m;
    j = m - 1;
    for (let i = n - 1; i >= 0; i--) {
        while (j >= 0 && t[j] !== s[i]) j--;
        if (j < 0) right[i] = -1;
        else {
            right[i] = j;
            j--;
        }
    }
    if (left[n] < m) return true;
    for (let i = 0; i < n; i++) {
        if (left[i] < right[i + 1] - 1) return true;
    }
    return false;
};
```

### Python3
```python
class Solution:
    def canMakeSubsequence(self, s: str, t: str) -> bool:
        n, m = len(s), len(t)
        if n > m:
            return False
        left = [0] * (n + 1)
        right = [0] * (n + 1)
        left[0] = -1
        j = 0
        for i in range(n):
            while j < m and t[j] != s[i]:
                j += 1
            if j == m:
                left[i + 1] = m
            else:
                left[i + 1] = j
                j += 1
        right[n] = m
        j = m - 1
        for i in range(n - 1, -1, -1):
            while j >= 0 and t[j] != s[i]:
                j -= 1
            if j < 0:
                right[i] = -1
            else:
                right[i] = j
                j -= 1
        if left[n] < m:
            return True
        for i in range(n):
            if left[i] < right[i + 1] - 1:
                return True
        return False
```

### Go
```go
func canMakeSubsequence(s string, t string) bool {
    n, m := len(s), len(t)
    if n > m {
        return false
    }
    left := make([]int, n+1)
    right := make([]int, n+1)
    left[0] = -1
    j := 0
    for i := 0; i < n; i++ {
        for j < m && t[j] != s[i] {
            j++
        }
        if j == m {
            left[i+1] = m
        } else {
            left[i+1] = j
            j++
        }
    }
    right[n] = m
    j = m - 1
    for i := n - 1; i >= 0; i-- {
        for j >= 0 && t[j] != s[i] {
            j--
        }
        if j < 0 {
            right[i] = -1
        } else {
            right[i] = j
            j--
        }
    }
    if left[n] < m {
        return true
    }
    for i := 0; i < n; i++ {
        if left[i] < right[i+1]-1 {
            return true
        }
    }
    return false
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The logic is identical in every language. Only the syntax for arrays, loops and string access changes.

Start by storing the lengths `n` and `m`. The length check is the same everywhere: if `n > m` the answer is false.

Allocate two arrays of size `n+1`.  
Set `left[0] = -1` so the first character of `s` has a clear starting boundary.  
Set `right[n] = m` so the last character of `s` has a clear ending boundary.

To fill `left`, keep a pointer `j` that only moves forward through `t`.  
For each character of `s`, advance `j` until a matching letter is found or `t` is exhausted.  
Store the found index (or `m` if none exists) and move `j` one step past it so the next search starts after the used character.

To fill `right`, keep a pointer that only moves backward through `t`.  
The same matching idea is used, just from the end of both strings.

After both arrays are ready, the zero-change test is a single comparison: if `left[n]` is still less than `m`, the whole string already fits and we can return true.

The one-change test walks every possible free index `i`.  
`left[i]` tells us how far the prefix has been covered.  
`right[i+1]` tells us how early the suffix can start.  
If the gap between them is at least two positions wide, there is room for the free character.  
The first success returns true.  
If the loop finishes without success, return false.

Edge cases are handled automatically:  
- When `n = 1` the free character only needs any single position inside `t`.  
- When a prefix or suffix cannot be matched at all, the corresponding `left` or `right` value becomes an out-of-range sentinel and the gap test fails.

Because the two pointer sweeps never move backward (or never move forward in the right-to-left pass), the total work stays linear in the combined length of the two strings.

## Examples

**Example 1**  
Input: s = "cat", t = "chat"  
Output: true  

Trace:  
- Without any change, "cat" already appears as a subsequence (positions 0, 2, 3).  
- The algorithm detects this in the zero-change check and returns true.

**Example 2**  
Input: s = "plane", t = "apple"  
Output: false  

Trace:  
- The left array cannot cover the whole of "plane".  
- For every possible free index the gap between the covered prefix and the covered suffix is too small.  
- No valid place for the free character exists, so the answer is false.

**Example 3**  
Input: s = "abc", t = "axc"  
Output: true  

Trace:  
- "abc" is already a subsequence (positions 0 and 2 with the free character not needed).  
- Again the zero-change check succeeds immediately.

## How to Use / Run Locally

**C++**  
Save the code in a file named `solution.cpp`.  
Compile with: `g++ -std=c++17 solution.cpp -o solution`  
Run with: `./solution`  
(You will need to add a small main function that reads two strings and prints the result.)

**Java**  
Save the code in a file named `Solution.java`.  
Compile with: `javac Solution.java`  
Run with: `java Solution`  
(Add a main method that creates an instance and calls the function.)

**JavaScript**  
Save the code in a file named `solution.js`.  
Run with: `node solution.js`  
(Add a few console.log calls that pass sample inputs.)

**TypeScript**  
Save the code in a file named `solution.ts`.  
Compile with: `tsc solution.ts`  
Run the generated JavaScript with: `node solution.js`

**Python3**  
Save the code in a file named `solution.py`.  
Run with: `python3 solution.py`  
(Add a few print statements that call the method with sample inputs.)

**Go**  
Save the code in a file named `solution.go`.  
Run with: `go run solution.go`  
(Add a main function that prints the results of a few test cases.)

## Notes & Optimizations

The solution is already optimal for the given constraints. Both time and space are linear, which is necessary when the strings can be up to 10^5 characters long.

An alternative idea is to try matching with zero mismatches first, then retry while allowing one free match at the first mismatch point. That approach can miss some cases where the best free position is not the first mismatch, so the left/right method is safer.

If the problem ever allowed more than one replacement, the same idea can be extended with dynamic programming, but for a single replacement the two-array technique stays the cleanest and fastest.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
