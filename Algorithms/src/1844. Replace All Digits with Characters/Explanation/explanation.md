# Replace All Digits with Characters – LeetCode 1844 Solution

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

This is LeetCode problem 1844: Replace All Digits with Characters.  

You are given a 0-indexed string `s`. The even indices always contain lowercase English letters. The odd indices always contain digits.  

Your task is to replace every digit at an odd index with a new character. The new character is obtained by shifting the letter that sits just before the digit. If the digit is `x`, you move `x` positions forward from the previous letter.  

The problem guarantees that the resulting character will never go past `'z'`. After all replacements the string contains only letters. You must return that final string.

This is a classic string manipulation problem that appears often in competitive programming and DSA practice.

## Constraints

- 1 <= s.length <= 100
- s consists only of lowercase English letters and digits
- For every odd index i, shift(s[i-1], s[i]) will never exceed the character `'z'`

## Intuition

The first thing I noticed is the strict pattern of the input. Letters live on even positions and digits live on odd positions. That means I never have to guess which character needs changing.  

I only need to look at every odd index, read the letter right before it, and walk forward by the digit amount. Because the problem already promises the result stays inside the alphabet, the logic stays very simple. No extra checks or special cases are required.

## Approach

I walk through the string once.  

Whenever the current index is odd I take the character at the previous index and add the numeric value of the current digit to it. That addition gives me the new letter. I write the new letter back into the same position.  

I keep doing this until the end of the string. At that point every digit has been turned into a letter and the job is finished.  

The whole process is a single linear pass, which is the most natural and efficient way to solve this replace-all-digits-with-characters problem.

## Data Structures Used

- A mutable character array or list (in languages where strings are immutable).  
  I convert the original string into an array so I can change individual characters in place. This keeps the extra space low and the code clean.

No other data structures are needed. The problem is pure string processing.

## Operations & Behavior Summary

1. Convert the input string into a mutable form if required.  
2. Start at index 1 and jump by 2 each time so only odd indices are visited.  
3. At every odd index, read the letter at index i-1.  
4. Convert the digit at index i into an integer.  
5. Add that integer to the letter to obtain the shifted character.  
6. Write the shifted character back into position i.  
7. After the loop finishes, convert the array back into a string and return it.

That is the complete behavior of the algorithm in plain English.

## Complexity

| Type              | Complexity | Explanation                                                                 |
|-------------------|------------|-----------------------------------------------------------------------------|
| Time Complexity   | O(n)       | We examine each character of the string of length n exactly once.           |
| Space Complexity  | O(1) or O(n) | O(1) extra space when the language lets us mutate the string in place. O(n) when we must create a new character array. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    string replaceDigits(string s) {
        for (int i = 1; i < s.size(); i += 2) {
            s[i] = s[i - 1] + (s[i] - '0');
        }
        return s;
    }
};
```

### Java
```java
class Solution {
    public String replaceDigits(String s) {
        char[] arr = s.toCharArray();
        for (int i = 1; i < arr.length; i += 2) {
            arr[i] = (char)(arr[i - 1] + (arr[i] - '0'));
        }
        return new String(arr);
    }
}
```

### JavaScript
```javascript
/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
    let arr = s.split('');
    for (let i = 1; i < arr.length; i += 2) {
        arr[i] = String.fromCharCode(arr[i - 1].charCodeAt(0) + Number(arr[i]));
    }
    return arr.join('');
};
```

### TypeScript
```typescript
function replaceDigits(s: string): string {
    let arr = s.split('');
    for (let i = 1; i < arr.length; i += 2) {
        arr[i] = String.fromCharCode(arr[i - 1].charCodeAt(0) + Number(arr[i]));
    }
    return arr.join('');
};
```

### Python3
```python
class Solution:
    def replaceDigits(self, s: str) -> str:
        arr = list(s)
        for i in range(1, len(arr), 2):
            arr[i] = chr(ord(arr[i - 1]) + int(arr[i]))
        return ''.join(arr)
```

### Go
```go
func replaceDigits(s string) string {
    arr := []byte(s)
    for i := 1; i < len(arr); i += 2 {
        arr[i] = arr[i-1] + (arr[i] - '0')
    }
    return string(arr)
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The core idea is identical in every language. The only difference is how each language handles strings.

In C++ the string itself is mutable, so I can change characters directly. I loop from index 1 to the end with a step of 2. At each odd index I add the digit value to the previous character and store the result back.

In Java, JavaScript, TypeScript, Python and Go, strings are immutable. I therefore first turn the string into a character array or list. After the same odd-index loop finishes I rebuild the final string from the modified array.

Why only odd indices? Because the problem statement already places every digit on an odd position. Touching even indices would be wasteful and could accidentally change letters that must stay the same.

Why no bounds checking? The problem guarantees that the shift never produces a character beyond `'z'`. Adding the digit to the previous letter is therefore always safe.

Edge cases are almost non-existent. The shortest possible string has length 1 (just a letter) and the loop simply does nothing. Longer strings are handled uniformly by the same linear scan.

## Examples

**Example 1**  
Input: s = "a1c1e1"  
Output: "abcdef"  

Trace:  
- index 1: 'a' + 1 → 'b'  
- index 3: 'c' + 1 → 'd'  
- index 5: 'e' + 1 → 'f'  
Result becomes "abcdef".

**Example 2**  
Input: s = "a1b2c3d4e"  
Output: "abbdcfdhe"  

Trace:  
- index 1: 'a' + 1 → 'b'  
- index 3: 'b' + 2 → 'd'  
- index 5: 'c' + 3 → 'f'  
- index 7: 'd' + 4 → 'h'  
Result becomes "abbdcfdhe".

**Example 3**  
Input: s = "x0"  
Output: "xx"  

Trace:  
- index 1: 'x' + 0 → 'x'  
Result becomes "xx".

## How to Use / Run Locally

**C++**  
Save the code in a file named `main.cpp`.  
Compile with `g++ main.cpp -o main` and run `./main`.

**Java**  
Save the code in a file named `Solution.java`.  
Compile with `javac Solution.java` and run `java Solution`.

**JavaScript**  
Save the code in a file named `replaceDigits.js`.  
Run with `node replaceDigits.js`.

**TypeScript**  
Save the code in a file named `replaceDigits.ts`.  
Compile with `tsc replaceDigits.ts` then run the generated JavaScript, or use `ts-node replaceDigits.ts`.

**Python3**  
Save the code in a file named `solution.py`.  
Run with `python3 solution.py`.

**Go**  
Save the code in a file named `main.go`.  
Run with `go run main.go`.

In every case you can add a small main function or test harness that creates a sample string and prints the result of the `replaceDigits` function.

## Notes & Optimizations

Because the length is at most 100, even a naïve solution would pass. The single-pass approach already gives the optimal O(n) time and minimal extra space.

An alternative would be to build a brand-new string by appending characters one by one. That also works but uses more memory in some languages and is slightly slower.

The only real edge case is a string of length 1. The loop never runs and the original string is returned unchanged, which is correct.

No further optimizations are needed for this problem. The solution is already simple, fast, and easy to understand—ideal for competitive programming and interview practice.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
