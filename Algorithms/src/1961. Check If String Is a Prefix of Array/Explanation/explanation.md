# Check If String Is a Prefix of Array - LeetCode 1961 Solution

## Table of Contents
- [Problem Summary](#problem-summary)
- [Constraints](#constraints)
- [Intuition](#intuition)
- [Approach](#approach)
- [Data Structures Used](#data-structures-used)
- [Operations &amp; Behavior Summary](#operations--behavior-summary)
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
- [Notes &amp; Optimizations](#notes--optimizations)
- [Author](#author)

## Problem Summary

You are given a string `s` and an array of strings called `words`. Your task is to check whether `s` is a prefix string of the array.

A string `s` is called a prefix string of `words` if you can form `s` by joining the first `k` strings from the array, where `k` is a positive number not larger than the length of the array.

Return `true` if `s` can be formed this way, otherwise return `false`.

This is a classic string and array problem that appears in many coding interviews and online judges under the title Check If String Is a Prefix of Array.

## Constraints

- 1 &lt;= words.length &lt;= 100
- 1 &lt;= words[i].length &lt;= 20
- 1 &lt;= s.length &lt;= 1000
- Both `s` and every word in the array contain only lowercase English letters

## Intuition

When I first read the problem, I noticed that the order of the words is fixed. I cannot rearrange them. I can only take a prefix of the array and stick those words together.

My first thought was simple: start from the beginning of the array and keep adding one word at a time while checking if the built string ever becomes exactly equal to `s`. If it becomes longer than `s` or I finish the array without matching, the answer is false.

Instead of building a new string every time (which wastes space), I realized I can just walk through `s` with an index and try to match each word against the remaining part of `s`.

## Approach

I keep an index that points to the current unmatched position in `s`.

I go through the words array from left to right. For every word I do the following:

1. Check if the remaining length of `s` is enough to hold the current word. If not, return false.
2. Compare the characters of the word with the corresponding characters in `s` starting from the current index.
3. If any character does not match, return false.
4. If the whole word matches, move the index forward by the length of the word.
5. After moving the index, check whether I have reached the exact end of `s`. If yes, return true.

If I finish all the words and still have not covered the entire string `s`, I return false.

This way I never create extra strings and I only look at each character of `s` once.

## Data Structures Used

No special data structures are required. I only use:

- A single integer index to track the current position in the string `s`
- The input string and the input array themselves

The solution works with constant extra memory.

## Operations &amp; Behavior Summary

1. Initialize a pointer `i` to 0 (start of string `s`).
2. For each word in the given array:
   - Calculate the length of the current word.
   - If `i + word length` exceeds the length of `s`, stop and return false.
   - Compare every character of the word with `s[i]`, `s[i+1]`, \ldots  
   - If any character differs, return false.
   - Advance the pointer `i` by the word length.
   - If `i` now equals the length of `s`, return true (perfect match).
3. After processing every word, if we never hit the exact end of `s`, return false.

## Complexity

| Type              | Complexity | Explanation |
|-------------------|------------|-------------|
| Time Complexity   | O(n)       | n is the length of string `s`. In the worst case we examine every character of `s` exactly once. |
| Space Complexity  | O(1)       | Only a few integer variables are used. No extra arrays or strings are created. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    bool isPrefixString(string s, vector<string>& words) {
        int i = 0;
        int n = s.length();
        for (const string& w : words) {
            int len = w.length();
            if (i + len > n) return false;
            for (int j = 0; j < len; j++) {
                if (s[i + j] != w[j]) return false;
            }
            i += len;
            if (i == n) return true;
        }
        return false;
    }
};
```

### Java
```java
class Solution {
    public boolean isPrefixString(String s, String[] words) {
        int i = 0;
        int n = s.length();
        for (String w : words) {
            int len = w.length();
            if (i + len > n) return false;
            for (int j = 0; j < len; j++) {
                if (s.charAt(i + j) != w.charAt(j)) return false;
            }
            i += len;
            if (i == n) return true;
        }
        return false;
    }
}
```

### JavaScript
```javascript
/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function(s, words) {
    let i = 0;
    const n = s.length;
    for (const w of words) {
        const len = w.length;
        if (i + len > n) return false;
        for (let j = 0; j < len; j++) {
            if (s[i + j] !== w[j]) return false;
        }
        i += len;
        if (i === n) return true;
    }
    return false;
};
```

### TypeScript
```typescript
function isPrefixString(s: string, words: string[]): boolean {
    let i = 0;
    const n = s.length;
    for (const w of words) {
        const len = w.length;
        if (i + len > n) return false;
        for (let j = 0; j < len; j++) {
            if (s[i + j] !== w[j]) return false;
        }
        i += len;
        if (i === n) return true;
    }
    return false;
};
```

### Python3
```python
class Solution:
    def isPrefixString(self, s: str, words: list[str]) -> bool:
        i = 0
        n = len(s)
        for w in words:
            length = len(w)
            if i + length > n:
                return False
            for j in range(length):
                if s[i + j] != w[j]:
                    return False
            i += length
            if i == n:
                return True
        return False
```

### Go
```go
func isPrefixString(s string, words []string) bool {
    i := 0
    n := len(s)
    for _, w := range words {
        length := len(w)
        if i+length > n {
            return false
        }
        for j := 0; j < length; j++ {
            if s[i+j] != w[j] {
                return false
            }
        }
        i += length
        if i == n {
            return true
        }
    }
    return false
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The logic is identical across all six languages. Here is what happens in plain English:

I start by placing a pointer at the beginning of `s`. This pointer tells me which character I still need to match next.

I pick the first word from the array and ask two questions:

- Is there enough room left in `s` for this word?
- Do the characters line up exactly?

If either answer is no, I immediately return false. There is no point continuing.

If the word matches, I slide the pointer forward by the length of that word. Now the pointer sits on the next unmatched character.

Right after sliding the pointer I check whether it has landed exactly on the end of `s`. If it has, I know I have used a perfect prefix of the array and I can return true.

I repeat the same process for every remaining word. If I ever run out of words while the pointer is still somewhere in the middle of `s`, I return false because the string was not fully covered.

The reason this works is that the problem only allows consecutive words from the front of the array. By always taking the next word in order, I am checking every possible valid prefix without missing any and without building temporary strings.

Edge cases are handled naturally:

- If the first word is already longer than `s`, we return false on the length check.
- If `s` is formed by the entire array, the pointer will hit the end after the last word and we return true.
- If any character in the middle does not match, we stop early.

## Examples

**Example 1**

Input:  
s = "iloveleetcode"  
words = ["i", "love", "leetcode", "apples"]

Trace:  
- Match "i" → pointer moves to index 1  
- Match "love" → pointer moves to index 5  
- Match "leetcode" → pointer moves to index 13 (end of s)  
→ return true

**Example 2**

Input:  
s = "iloveleetcode"  
words = ["apples", "i", "love", "leetcode"]

Trace:  
- Try to match "apples" against the start of s  
- First character 'a' does not equal 'i'  
→ return false

**Example 3**

Input:  
s = "a"  
words = ["a", "b"]

Trace:  
- Match "a" → pointer reaches the end of s  
→ return true (we stop as soon as s is fully matched)

## How to Use / Run Locally

**C++**  
1. Copy the code into a file named `main.cpp`.  
2. Compile: `g++ -std=c++17 main.cpp -o main`  
3. Run: `./main`

**Java**  
1. Save the code as `Solution.java`.  
2. Compile: `javac Solution.java`  
3. Run: `java Solution` (you will need a small driver method that creates an instance and calls the function)

**JavaScript**  
1. Save the code as `solution.js`.  
2. Run with Node: `node solution.js`

**TypeScript**  
1. Save the code as `solution.ts`.  
2. Compile: `tsc solution.ts`  
3. Run the generated JavaScript file with Node.

**Python3**  
1. Save the code as `solution.py`.  
2. Run: `python3 solution.py`

**Go**  
1. Save the code as `main.go`.  
2. Run: `go run main.go`

In every language you will need a small test harness that creates the input string and array, calls the function, and prints the result. The core logic stays the same.

## Notes &amp; Optimizations

- The solution already runs in linear time relative to the length of `s`, which is optimal because you must look at every character at least once in the worst case.
- Building a concatenated string and comparing it would also be correct, but it uses extra memory and is slower for large inputs. The index-based approach avoids both problems.
- Because the constraints are small (s length ≤ 1000), even a less optimal solution would pass, but writing the constant-space version is good practice.
- Watch out for the case where a word is longer than the remaining part of `s`. Always check the length before comparing characters to avoid out-of-bounds access.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
