# Second Largest Digit in a String - LeetCode 1796 Solution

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

The problem asks you to find the second largest numerical digit that appears in a given alphanumeric string.  

You are given a string `s` that contains only lowercase English letters and digits. Your task is to look through the string, collect the digits that appear in it, and return the second largest unique digit value. If no second largest digit exists, return -1.

This is a classic easy-level string and digit processing problem that appears in coding interviews and competitive programming contests. It tests how cleanly you can extract digits and track the top two values without using heavy data structures.

## Constraints

- 1 <= s.length <= 500
- s consists of only lowercase English letters and digits

## Intuition

When I first read the problem, I noticed that letters are just noise. The only thing that matters is the digits.  

I also realized I do not need to collect every digit into a list or set. I only need the largest digit and the second largest digit that is strictly smaller than the largest one.  

Keeping just two variables while walking through the string once felt like the most natural and efficient way to solve it.

## Approach

I walk through every character of the string one time.  

Whenever the current character is a digit, I convert it to its integer value.  

I then compare it with two variables I maintain:

- the largest digit seen so far
- the second largest digit seen so far

If the new digit is bigger than the current largest, I move the old largest into the second position and update the largest.  

If the new digit is smaller than the largest but bigger than the current second largest, I simply update the second largest.  

At the end I return the second largest value, or -1 if it was never updated.

This single-pass method finds the second largest digit in a string without sorting or using extra memory for collections.

## Data Structures Used

No complex data structures are required.  

I only use two integer variables to store the largest and second largest digits.  

This choice keeps the solution extremely light on memory and easy to understand for beginners learning digit extraction and tracking problems.

## Operations & Behavior Summary

1. Initialize two variables (largest and second largest) to -1.  
2. Scan each character in the input string.  
3. Skip any character that is not a digit.  
4. Convert a digit character into its numeric value.  
5. If the numeric value is greater than the current largest, shift the old largest into second place and store the new value as largest.  
6. Else if the value is smaller than the largest and greater than the current second largest, update the second largest.  
7. After the full scan, return the second largest value (or -1 if none was found).

## Complexity

| Metric            | Value   | Explanation                                                                 |
|-------------------|---------|-----------------------------------------------------------------------------|
| Time Complexity   | O(n)    | We examine each of the n characters in the string exactly once.             |
| Space Complexity  | O(1)    | Only two integer variables are used, regardless of the length of the string.|

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    int secondHighest(string s) {
        int first = -1, second = -1;
        for (char c : s) {
            if (c >= '0' && c <= '9') {
                int d = c - '0';
                if (d > first) {
                    second = first;
                    first = d;
                } else if (d < first && d > second) {
                    second = d;
                }
            }
        }
        return second;
    }
};
```

### Java
```java
class Solution {
    public int secondHighest(String s) {
        int first = -1, second = -1;
        for (char c : s.toCharArray()) {
            if (c >= '0' && c <= '9') {
                int d = c - '0';
                if (d > first) {
                    second = first;
                    first = d;
                } else if (d < first && d > second) {
                    second = d;
                }
            }
        }
        return second;
    }
}
```

### JavaScript
```javascript
/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
    let first = -1, second = -1;
    for (let c of s) {
        if (c >= '0' && c <= '9') {
            let d = c - '0';
            if (d > first) {
                second = first;
                first = d;
            } else if (d < first && d > second) {
                second = d;
            }
        }
    }
    return second;
};
```

### TypeScript
```typescript
function secondHighest(s: string): number {
    let first = -1, second = -1;
    for (let c of s) {
        if (c >= '0' && c <= '9') {
            let d = c.charCodeAt(0) - 48;
            if (d > first) {
                second = first;
                first = d;
            } else if (d < first && d > second) {
                second = d;
            }
        }
    }
    return second;
};
```

### Python3
```python
class Solution:
    def secondHighest(self, s: str) -> int:
        first = second = -1
        for c in s:
            if c.isdigit():
                d = int(c)
                if d > first:
                    second = first
                    first = d
                elif d < first and d > second:
                    second = d
        return second
```

### Go
```go
func secondHighest(s string) int {
    first, second := -1, -1
    for _, c := range s {
        if c >= '0' && c <= '9' {
            d := int(c - '0')
            if d > first {
                second = first
                first = d
            } else if d < first && d > second {
                second = d
            }
        }
    }
    return second
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The core logic is identical across all six languages. Only the syntax for checking digits and converting characters differs slightly.

I start by declaring two integer variables and setting both to -1. Using -1 is convenient because every real digit is between 0 and 9, so -1 clearly means “nothing found yet”.

I then loop over every character in the string.  

Inside the loop I first test whether the character is a digit. In C++, Java, JavaScript and Go this is done with a simple range check (`'0'` to `'9'`). In Python I use the built-in `isdigit()` method. TypeScript uses the same range check as JavaScript but works with the character code when converting.

Once I know it is a digit, I convert it to an integer. Most languages subtract the character `'0'`. Python simply calls `int()`. TypeScript uses `charCodeAt(0) - 48`.

The comparison logic is the same in every language:

- If the digit is strictly larger than the current largest, I copy the old largest into the second-largest variable and then overwrite the largest with the new digit.
- Otherwise, if the digit is smaller than the largest and still larger than the current second largest, I update only the second-largest variable.

I deliberately ignore digits that equal the current largest. This prevents duplicate occurrences of the maximum value from overwriting the second place.

After the loop finishes, the second-largest variable holds either a valid digit or the original -1. I simply return it.

Edge cases are handled automatically:

- No digits at all → both variables stay -1 → return -1  
- Only one unique digit → second stays -1 → return -1  
- Multiple identical maximum digits → second is still correctly updated only when a strictly smaller digit appears

Because the algorithm never allocates extra memory and runs in a single pass, the same clean reasoning works for every language version.

## Examples

**Example 1**  
Input: `s = "dfa12321afd"`  
Digits present: 1, 2, 3  
Largest = 3, Second largest = 2  
Output: 2  

Trace:  
- See 1 → largest becomes 1  
- See 2 → largest becomes 2, second becomes 1  
- See 3 → largest becomes 3, second becomes 2  
- See 2 and 1 again → no change  

**Example 2**  
Input: `s = "abc111"`  
Digits present: only 1  
Largest = 1, Second largest stays -1  
Output: -1  

**Example 3**  
Input: `s = "ck077"`  
Digits present: 0 and 7  
Largest = 7, Second largest = 0  
Output: 0  

## How to Use / Run Locally

**C++**  
1. Copy the C++ code into a file named `solution.cpp`.  
2. Compile: `g++ -o solution solution.cpp`  
3. Run: `./solution` (you will need to add a small main function that reads a string and calls the method if you want to test interactively).

**Java**  
1. Place the code inside a class file `Solution.java`.  
2. Compile: `javac Solution.java`  
3. Run with a driver class that creates an instance and calls `secondHighest`.

**JavaScript**  
1. Save the function in a file `solution.js`.  
2. Run with Node: `node solution.js` (add a few console.log test calls at the bottom).

**TypeScript**  
1. Save as `solution.ts`.  
2. Compile: `tsc solution.ts`  
3. Run the generated JavaScript with Node.

**Python3**  
1. Save the class in `solution.py`.  
2. Run: `python3 solution.py` (add a few print statements that create a Solution object and call the method).

**Go**  
1. Save the function in `solution.go`.  
2. Run: `go run solution.go` (add a main function that tests a few strings).

In every language the core function is self-contained, so you can drop it into any testing harness or online judge without modification.

## Notes & Optimizations

- The solution already runs in linear time and constant space, which is optimal for this problem.  
- Because the string length is at most 500, even a less efficient approach (collecting digits into a set and sorting) would still be fast enough, but the two-variable method is cleaner and more interview-friendly.  
- Watch out for the edge case where the string contains only one unique digit or no digits at all — both must return -1.  
- Digits can appear in any order and can be repeated any number of times; the algorithm correctly ignores duplicates of the maximum value.  
- The same pattern of tracking the top-two values can be reused for similar problems such as “second largest element in an array” or “kth largest digit”.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
