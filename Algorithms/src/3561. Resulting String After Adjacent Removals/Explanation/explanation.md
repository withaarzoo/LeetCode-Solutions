# Resulting String After Adjacent Removals - LeetCode 3561 Solution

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

You are given a string made of lowercase English letters. The task is to keep removing the leftmost pair of adjacent characters that are consecutive in the alphabet until no such pair remains. Consecutive means they sit next to each other like 'a' and 'b', or 'y' and 'z'. The alphabet is treated as circular, so 'a' and 'z' also count as consecutive.

After every removal the remaining characters shift left to fill the gap. The process repeats until the string no longer contains any removable pair. The final string that cannot be reduced further is the answer.

This is a classic string reduction problem that appears in coding interviews and weekly contests. An efficient solution is needed because the string can be very long.

## Constraints

- 1 <= s.length <= 10^5
- s consists only of lowercase English letters

The upper limit of 10^5 means any solution slower than linear time will time out on the largest test cases.

## Intuition

The first thing that stood out was the need to always remove the leftmost valid pair. Scanning the whole string again and again after every removal would be too slow for n = 1e5.

A stack naturally keeps the characters that have survived so far while we walk from left to right. When a new character arrives we only need to look at the top of the stack. If those two characters form a consecutive pair we discard both; otherwise we keep the new character. This single left-to-right pass automatically respects the “leftmost” rule and finishes in linear time.

## Approach

Walk through the string once while maintaining a stack of surviving characters.

For every character:
- If the stack is not empty and the top character together with the current character are consecutive (difference of 1 or 25), pop the top and skip pushing the current character.
- Otherwise push the current character onto the stack.

When the loop ends, the stack contains exactly the characters that could never be removed. Convert the stack into a string and return it.

The circular nature of the alphabet is handled by a simple absolute-difference check: 1 for normal neighbors and 25 for the 'a'–'z' wrap-around.

## Data Structures Used

- Stack (implemented as a dynamic array or string builder)  
  Chosen because it gives O(1) access to the most recent surviving character and lets us discard pairs in constant time. The final content of the stack is the answer, so no extra conversion structures are required beyond the stack itself.

## Operations & Behavior Summary

1. Initialize an empty stack.
2. For each character in the input string:
   - Peek at the top of the stack (if it exists).
   - Compute the absolute difference of the two characters.
   - If the difference is 1 or 25, pop the top (pair removed) and move to the next character.
   - Otherwise push the current character.
3. After processing every character, the stack holds the reduced string.
4. Convert the stack contents into a regular string and return it.

The algorithm never rescans earlier parts of the string; every character is pushed and popped at most once.

## Complexity

| Metric            | Value | Explanation                                      |
|-------------------|-------|--------------------------------------------------|
| Time Complexity   | O(n)  | Each of the n characters is pushed and popped at most once. |
| Space Complexity  | O(n)  | The stack stores up to n characters in the worst case. |

No additional data structures beyond the stack are allocated.

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    string resultingString(string s) {
        string st;
        for (char c : s) {
            if (!st.empty()) {
                char t = st.back();
                int d = abs(t - c);
                if (d == 1 || d == 25) {
                    st.pop_back();
                    continue;
                }
            }
            st.push_back(c);
        }
        return st;
    }
};
```

### Java
```java
class Solution {
    public String resultingString(String s) {
        StringBuilder st = new StringBuilder();
        for (char c : s.toCharArray()) {
            if (st.length() > 0) {
                char t = st.charAt(st.length() - 1);
                int d = Math.abs(t - c);
                if (d == 1 || d == 25) {
                    st.deleteCharAt(st.length() - 1);
                    continue;
                }
            }
            st.append(c);
        }
        return st.toString();
    }
}
```

### JavaScript
```javascript
/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function(s) {
    let st = [];
    for (let c of s) {
        if (st.length > 0) {
            let t = st[st.length - 1];
            let d = Math.abs(t.charCodeAt(0) - c.charCodeAt(0));
            if (d === 1 || d === 25) {
                st.pop();
                continue;
            }
        }
        st.push(c);
    }
    return st.join('');
};
```

### TypeScript
```typescript
function resultingString(s: string): string {
    let st: string[] = [];
    for (let c of s) {
        if (st.length > 0) {
            let t = st[st.length - 1];
            let d = Math.abs(t.charCodeAt(0) - c.charCodeAt(0));
            if (d === 1 || d === 25) {
                st.pop();
                continue;
            }
        }
        st.push(c);
    }
    return st.join('');
};
```

### Python3
```python
class Solution:
    def resultingString(self, s: str) -> str:
        st = []
        for c in s:
            if st:
                t = st[-1]
                d = abs(ord(t) - ord(c))
                if d == 1 or d == 25:
                    st.pop()
                    continue
            st.append(c)
        return ''.join(st)
```

### Go
```go
func resultingString(s string) string {
    st := make([]byte, 0, len(s))
    for i := 0; i < len(s); i++ {
        c := s[i]
        if len(st) > 0 {
            t := st[len(st)-1]
            d := int(t) - int(c)
            if d < 0 {
                d = -d
            }
            if d == 1 || d == 25 {
                st = st[:len(st)-1]
                continue
            }
        }
        st = append(st, c)
    }
    return string(st)
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The core logic is identical in every language; only the syntax for the stack differs.

We start with an empty container that will act as our stack.  
For each character we examine the current top.  
If the top and the new character form a consecutive pair we discard the top and never store the new character.  
If they do not form a pair we store the new character.  

Because we always compare against the most recent survivor, any chain reaction that should occur after a removal happens automatically on later iterations.  
Edge cases such as an empty final result, a single-character string, or a string that never contains any consecutive pair are handled naturally: the stack simply ends up empty or contains the original characters.

In languages that offer a mutable string or string builder (C++, Java, Python) we can reuse that structure as the stack and avoid an extra conversion step at the end.  
In JavaScript, TypeScript and Go we use a dynamic array and join the characters only once after the loop finishes.

The absolute-difference check (1 or 25) is the only place the circular alphabet rule appears; everything else is ordinary stack bookkeeping.

## Examples

**Example 1**  
Input: `"abc"`  
- Push 'a'  
- 'b' is consecutive with 'a' → pop 'a', skip 'b'  
- Push 'c'  
Output: `"c"`

**Example 2**  
Input: `"adcb"`  
- Push 'a'  
- Push 'd'  
- 'c' is consecutive with 'd' → pop 'd', skip 'c'  
- 'b' is consecutive with 'a' → pop 'a', skip 'b'  
Output: `""`

**Example 3**  
Input: `"zadb"`  
- Push 'z'  
- 'a' is consecutive with 'z' (circular) → pop 'z', skip 'a'  
- Push 'd'  
- Push 'b'  
Output: `"db"`

## How to Use / Run Locally

1. Copy the solution of the language you want into a file named `main.cpp`, `Main.java`, `solution.js`, `solution.ts`, `solution.py` or `main.go`.
2. Compile / run with the standard tools:
   - C++: `g++ main.cpp -o main && ./main`
   - Java: `javac Main.java && java Main`
   - JavaScript: `node solution.js`
   - TypeScript: `tsc solution.ts && node solution.js`
   - Python3: `python3 solution.py`
   - Go: `go run main.go`
3. Replace the hard-coded test string inside the file with any input you want to try, or read from standard input if you prefer.

All solutions are self-contained and need no external libraries.

## Notes & Optimizations

- The stack approach already achieves the optimal O(n) time and O(n) space. Further asymptotic improvement is impossible because every character must be examined.
- Using a plain array or string builder instead of a library stack removes function-call overhead and is usually faster in practice.
- The only special case that needs care is the circular pair 'a'/'z'. Forgetting the difference of 25 produces wrong answers on strings that contain those letters.
- If the problem asked for the number of removals instead of the final string, the same algorithm could count the number of successful pops.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
