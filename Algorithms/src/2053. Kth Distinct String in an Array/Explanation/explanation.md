# Kth Distinct String in an Array - LeetCode 2053 Solution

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

This is LeetCode problem 2053: Kth Distinct String in an Array.  

You are given an array of strings called `arr` and an integer `k`. A string is called distinct if it appears only once in the whole array.  

Your task is to return the kth distinct string when you look at the strings in the order they first appear. If there are fewer than k distinct strings, you must return an empty string.  

The solution needs to respect the original order of appearance and handle duplicates correctly. This is a common string and hash table problem that appears in many coding interviews and competitive programming contests.

## Constraints

- 1 <= k <= arr.length <= 1000
- 1 <= arr[i].length <= 5
- arr[i] consists of lowercase English letters only

## Intuition

The first thing I noticed is that “distinct” simply means a string that appears exactly once.  

Because the answer must follow the order the strings appear in the array, I cannot sort anything. I need a way to know the frequency of every string quickly, then walk through the array again and pick only the ones that have frequency 1.  

A frequency map is the natural choice. Once I have the counts, finding the kth distinct string becomes a single linear scan.

## Approach

1. Build a frequency map by counting how many times each string appears in the array.  
2. Walk through the array from left to right a second time.  
3. For every string whose frequency is exactly 1, decrease k by 1.  
4. When k reaches 0, that string is the answer. Return it immediately.  
5. If the loop finishes and k is still greater than 0, return an empty string.  

This keeps the original order, uses only two passes, and works for every language with a hash map.

## Data Structures Used

- Hash Map / Dictionary / unordered_map  
  Stores each unique string and its frequency. Chosen because lookups and updates are O(1) on average, which is perfect for counting and later checking distinct status.

No extra lists or sets are needed. The second pass over the original array already gives us the correct order.

## Operations & Behavior Summary

- First pass: visit every string and increase its count in the map.  
- Second pass: visit every string again.  
  - If the count is 1, treat it as a distinct string and reduce k.  
  - When k becomes 0, stop and return the current string.  
- If no such string is found, return the empty string.  

The algorithm never changes the original array and never creates a separate list of distinct strings, which keeps memory usage low.

## Complexity

| Type              | Complexity | Explanation |
|-------------------|------------|-------------|
| Time Complexity   | O(n)       | Two linear passes over the array of size n. Hash map operations are O(1) on average. |
| Space Complexity  | O(n)       | The frequency map stores at most n unique strings in the worst case. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    string kthDistinct(vector<string>& arr, int k) {
        unordered_map<string, int> freq;
        for (const string& s : arr) {
            freq[s]++;
        }
        for (const string& s : arr) {
            if (freq[s] == 1) {
                k--;
                if (k == 0) return s;
            }
        }
        return "";
    }
};
```

### Java
```java
class Solution {
    public String kthDistinct(String[] arr, int k) {
        Map<String, Integer> freq = new HashMap<>();
        for (String s : arr) {
            freq.put(s, freq.getOrDefault(s, 0) + 1);
        }
        for (String s : arr) {
            if (freq.get(s) == 1) {
                k--;
                if (k == 0) return s;
            }
        }
        return "";
    }
}
```

### JavaScript
```javascript
/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function(arr, k) {
    const freq = {};
    for (const s of arr) {
        freq[s] = (freq[s] || 0) + 1;
    }
    for (const s of arr) {
        if (freq[s] === 1) {
            k--;
            if (k === 0) return s;
        }
    }
    return "";
};
```

### TypeScript
```typescript
function kthDistinct(arr: string[], k: number): string {
    const freq = new Map<string, number>();
    for (const s of arr) {
        freq.set(s, (freq.get(s) || 0) + 1);
    }
    for (const s of arr) {
        if (freq.get(s) === 1) {
            k--;
            if (k === 0) return s;
        }
    }
    return "";
};
```

### Python3
```python
class Solution:
    def kthDistinct(self, arr: list[str], k: int) -> str:
        freq = {}
        for s in arr:
            freq[s] = freq.get(s, 0) + 1
        for s in arr:
            if freq[s] == 1:
                k -= 1
                if k == 0:
                    return s
        return ""
```

### Go
```go
func kthDistinct(arr []string, k int) string {
    freq := make(map[string]int)
    for _, s := range arr {
        freq[s]++
    }
    for _, s := range arr {
        if freq[s] == 1 {
            k--
            if k == 0 {
                return s
            }
        }
    }
    return ""
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The logic is identical across all six languages. Only the syntax for creating and using the map changes.

I start by creating an empty frequency map.  
In the first loop I go through every string in the input array and increase its count. After this loop the map tells me exactly how many times each string appears.

I then start a second loop over the same array. This second loop is the key to preserving order. For each string I look up its frequency. If the frequency is 1, the string is distinct. I subtract 1 from k. The moment k becomes zero I know I have reached the required position, so I return that string right away.

If the second loop ends without k reaching zero, there were not enough distinct strings. In that case I simply return an empty string.

Edge cases are handled automatically:  
- When every string is unique, the first k strings are returned in order.  
- When many duplicates exist, only the true single-occurrence strings are counted.  
- When k is larger than the number of distinct strings, the empty string is returned.

No language-specific tricks are required. The same two-pass idea works cleanly in C++, Java, JavaScript, TypeScript, Python, and Go.

## Examples

**Example 1**  
Input: arr = ["d","b","c","b","c","a"], k = 2  
Output: "a"  

Trace:  
- Frequencies: d→1, b→2, c→2, a→1  
- Distinct strings in order: “d”, then “a”  
- The 2nd distinct string is “a”

**Example 2**  
Input: arr = ["aaa","aa","a"], k = 1  
Output: "aaa"  

Trace:  
- All three strings appear once.  
- The 1st distinct string is “aaa”

**Example 3**  
Input: arr = ["a","b","a"], k = 3  
Output: ""  

Trace:  
- Frequencies: a→2, b→1  
- Only one distinct string (“b”).  
- k = 3 is larger, so return empty string

## How to Use / Run Locally

**C++**  
Save the code in a file named `main.cpp`.  
Compile with `g++ -std=c++17 main.cpp -o main` and run `./main`.

**Java**  
Save the code in `Solution.java`.  
Compile with `javac Solution.java` and run `java Solution`.

**JavaScript**  
Save the code in `solution.js`.  
Run with `node solution.js`.

**TypeScript**  
Save the code in `solution.ts`.  
Compile with `tsc solution.ts` then run the generated JavaScript, or use `ts-node solution.ts`.

**Python3**  
Save the code in `solution.py`.  
Run with `python3 solution.py`.

**Go**  
Save the code in `main.go`.  
Run with `go run main.go`.

In every case you can wrap the function with a small main/test block that prints the result for the sample inputs.

## Notes & Optimizations

- The two-pass approach is already optimal for this constraint size (n ≤ 1000).  
- Using a frequency map is clearer and safer than trying to collect distinct strings into a list first.  
- If the problem later required the distinct strings in sorted order, an extra sort would be needed, but the current problem forbids that.  
- Empty strings or strings of length 1 are allowed and handled correctly by the same logic.  
- No extra space beyond the map is required, which keeps the solution efficient even when almost every string is unique.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
