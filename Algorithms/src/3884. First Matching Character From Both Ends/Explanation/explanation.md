# First Matching Character From Both Ends - LeetCode 3884 Solution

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

You are given a string `s` made of lowercase English letters. Your task is to find the smallest index `i` such that the character at position `i` is the same as the character at position `n - i - 1`, where `n` is the length of the string.

In simple words, you look at characters from both ends of the string at the same distance. You want the leftmost position where those two characters match. If no such position exists, return `-1`.

This is a classic two-pointers style string problem that appears in coding interviews and weekly contests. It tests how carefully you handle the middle of the string and edge cases when the length is even or odd.

## Constraints

- 1 <= n == s.length <= 100
- `s` consists of lowercase English letters only

Because the string is very short (maximum length 100), even a simple linear scan is more than enough.

## Intuition

When I first read the problem, the first thing I noticed was that every valid index `i` has a pair partner at `n - i - 1`. If those two characters are equal, `i` is a candidate answer.

Since we need the *smallest* such index, it makes sense to start checking from the left side of the string and move toward the middle. The first time the characters match, that index is guaranteed to be the smallest possible.

I also realized that when the length is odd, the middle character always matches itself. So if nothing smaller works, the middle index will always be a valid answer.

## Approach

1. Store the length of the string in a variable `n`.
2. Loop `i` from 0 up to the middle of the string (inclusive). The middle index is `(n - 1) / 2`.
3. For every `i`, compare `s[i]` with `s[n - 1 - i]`.
4. As soon as they are equal, return `i`. This is the smallest matching index.
5. If the loop finishes without finding any match, return `-1`.

This approach is simple, uses constant extra space, and stops early the moment the answer is found.

## Data Structures Used

No extra data structures are needed. The solution only uses the input string itself and a few integer variables for the length and the loop index. This keeps both time and space optimal for a short string problem.

## Operations & Behavior Summary

- Read the length of the input string.
- Start a single loop that walks from the left end toward the middle.
- At each step, compare the current left character with its corresponding right character.
- Return immediately when a match is found.
- If the middle is reached (odd length) and no earlier match existed, the middle index is returned because a character always equals itself.
- If the entire half of the string is checked and no match appears, return -1.

The algorithm never looks at indices larger than the middle because any matching pair would already have been discovered when its smaller index was examined.

## Complexity

| Complexity | Value | Explanation |
|------------|-------|-------------|
| Time       | O(n)  | We examine at most half the characters of the string. In the worst case we scan roughly n/2 positions. |
| Space      | O(1)  | Only a constant number of integer variables are used. No extra arrays or maps. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    int firstMatchingIndex(string s) {
        int n = s.length();
        for (int i = 0; i <= (n - 1) / 2; i++) {
            if (s[i] == s[n - 1 - i]) {
                return i;
            }
        }
        return -1;
    }
};
```

### Java
```java
class Solution {
    public int firstMatchingIndex(String s) {
        int n = s.length();
        for (int i = 0; i <= (n - 1) / 2; i++) {
            if (s.charAt(i) == s.charAt(n - 1 - i)) {
                return i;
            }
        }
        return -1;
    }
}
```

### JavaScript
```javascript
/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function(s) {
    const n = s.length;
    for (let i = 0; i <= Math.floor((n - 1) / 2); i++) {
        if (s[i] === s[n - 1 - i]) {
            return i;
        }
    }
    return -1;
};
```

### TypeScript
```typescript
function firstMatchingIndex(s: string): number {
    const n = s.length;
    for (let i = 0; i <= Math.floor((n - 1) / 2); i++) {
        if (s[i] === s[n - 1 - i]) {
            return i;
        }
    }
    return -1;
};
```

### Python3
```python
class Solution:
    def firstMatchingIndex(self, s: str) -> int:
        n = len(s)
        for i in range((n - 1) // 2 + 1):
            if s[i] == s[n - 1 - i]:
                return i
        return -1
```

### Go
```go
func firstMatchingIndex(s string) int {
    n := len(s)
    for i := 0; i <= (n-1)/2; i++ {
        if s[i] == s[n-1-i] {
            return i
        }
    }
    return -1
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The logic is identical across all six languages. Only the syntax changes.

First we capture the length of the string. This avoids calling the length method repeatedly inside the loop.

Next we run a loop that goes from index 0 up to and including the middle index. The middle is calculated as `(n - 1) / 2`. Going only this far is enough because the smallest matching index, if it exists, must lie in this range.

Inside the loop we compare the character at the current left position with the character the same distance from the right end. The moment they are equal we return that index. Because we start from the left, the first success is guaranteed to be the smallest answer.

When the string length is odd, the final iteration of the loop reaches the exact middle character. At that point both sides point to the same index, so the characters are equal and the middle index is returned if no earlier match was found.

If the loop completes without any match, we know no valid index exists and we safely return -1.

Edge cases are handled naturally:
- Length 1: the single character is the middle and is returned as 0.
- Even length with no matching pairs: the loop finishes and returns -1.
- Matching pair near the beginning: the algorithm returns early and never examines the rest of the string.

## Examples

**Example 1**  
Input: `s = "abcacbd"`  
Output: `1`  

Trace:  
- i = 0 → 'a' vs 'd' (different)  
- i = 1 → 'b' vs 'b' (same) → return 1

**Example 2**  
Input: `s = "abc"`  
Output: `1`  

Trace:  
- i = 0 → 'a' vs 'c' (different)  
- i = 1 → middle character 'b' equals itself → return 1

**Example 3**  
Input: `s = "abcdab"`  
Output: `-1`  

Trace:  
- i = 0 → 'a' vs 'b'  
- i = 1 → 'b' vs 'a'  
- i = 2 → 'c' vs 'd'  
No matches found → return -1

## How to Use / Run Locally

**C++**  
1. Save the code in a file named `main.cpp`.  
2. Compile: `g++ -std=c++17 main.cpp -o main`  
3. Run: `./main`

**Java**  
1. Save the code in a file named `Solution.java`.  
2. Compile: `javac Solution.java`  
3. Run: `java Solution`

**JavaScript**  
1. Save the code in a file named `solution.js`.  
2. Run with Node: `node solution.js`

**TypeScript**  
1. Save the code in a file named `solution.ts`.  
2. Compile: `tsc solution.ts`  
3. Run the generated JavaScript: `node solution.js`

**Python3**  
1. Save the code in a file named `solution.py`.  
2. Run: `python3 solution.py`

**Go**  
1. Save the code in a file named `main.go`.  
2. Run: `go run main.go`

You can add a simple `main` function or test cases in each language to try different input strings.

## Notes & Optimizations

- Because the maximum length is only 100, further optimization is unnecessary. The current linear scan is already optimal for practical purposes.
- An alternative two-pointer approach that starts one pointer at the beginning and one at the end would also work, but it is slightly more code for the same result.
- The solution correctly handles the middle character when the length is odd without any special if-condition.
- No risk of index-out-of-bounds errors because the loop never goes beyond the middle.

This problem is a good warm-up for more complex two-pointers and string matching questions that appear in coding interviews.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
