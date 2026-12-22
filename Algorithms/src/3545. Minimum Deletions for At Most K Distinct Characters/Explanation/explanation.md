# Minimum Deletions for At Most K Distinct Characters - LeetCode 3545 Solution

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

You are given a string `s` made of lowercase English letters and an integer `k`. Your goal is to delete the smallest number of characters so that the remaining string contains at most `k` distinct characters.

In other words, after deletions the string should not have more unique letters than the allowed limit `k`. You need to return that minimum number of deletions.

This is a classic frequency counting and greedy problem that appears in many coding interviews and competitive programming contests under topics like string manipulation, greedy algorithms, and counting sort style frequency handling.

## Constraints

- 1 <= s.length <= 16
- 1 <= k <= 16
- s consists only of lowercase English letters

Because the string length is tiny (at most 16), even simple approaches run instantly. The small alphabet size (26) also helps keep everything constant-time after the initial count.

## Intuition

When I first read the problem I noticed that the order of characters does not matter at all. Only the frequencies of the letters matter. If I already have k or fewer different letters, the answer is zero. When I have more than k distinct letters, I must completely remove some letters.

To minimize the number of deletions I should remove the letters that appear the least number of times. Keeping the most frequent letters and discarding the rare ones always gives the smallest total cost. That observation leads straight to a frequency count followed by sorting the counts in ascending order.

## Approach

1. Count how many times each letter from a to z appears in the string.
2. Collect only the positive frequencies into a list (ignore letters that never appear).
3. Sort that list from smallest to largest.
4. Calculate how many extra distinct letters I have beyond the allowed limit k.
5. If there are no extra letters, return 0.
6. Otherwise add up the first few (the smallest) frequencies. That sum is the minimum number of deletions needed.

This greedy choice works because removing a rare letter costs fewer deletions than removing a common one, and we must remove entire letters to reduce the distinct count.

## Data Structures Used

- Fixed-size integer array of length 26  
  Used to store the frequency of each lowercase letter. Constant size makes it very efficient.

- Dynamic list / vector / array of the positive frequencies  
  Holds only the counts that are greater than zero so we can sort just the letters that actually appear.

- Sorting routine (built-in)  
  Orders the frequencies so the cheapest letters to remove come first.

No hash maps or complex structures are required because the alphabet is fixed and tiny.

## Operations & Behavior Summary

- Walk through every character of the input string and increment the matching slot in the frequency array.
- Scan the frequency array and push every positive value into a new list.
- Sort the list in non-decreasing order.
- Compute excess = number of distinct letters minus k.
- If excess is zero or negative, the string already satisfies the limit, so return 0.
- Otherwise sum the first excess entries of the sorted list; that sum is the answer.

The algorithm never looks at the original positions of characters because only presence and frequency matter.

## Complexity

| Type              | Value                  | Explanation |
|-------------------|------------------------|-------------|
| Time Complexity   | O(n + 26 log 26)      | One linear pass over the string of length n, then sorting at most 26 numbers which is constant work. |
| Space Complexity  | O(1)                   | Only a fixed array of size 26 and a short list of at most 26 integers are used. Extra space does not grow with n. |

Because n is at most 16 the practical running time is essentially constant.

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    int minDeletion(string s, int k) {
        int freq[26] = {};
        for (char c : s) freq[c - 'a']++;
        vector<int> counts;
        for (int f : freq) if (f > 0) counts.push_back(f);
        sort(counts.begin(), counts.end());
        int d = (int)counts.size() - k;
        if (d <= 0) return 0;
        int ans = 0;
        for (int i = 0; i < d; i++) ans += counts[i];
        return ans;
    }
};
```

### Java
```java
class Solution {
    public int minDeletion(String s, int k) {
        int[] freq = new int[26];
        for (char c : s.toCharArray()) freq[c - 'a']++;
        List<Integer> counts = new ArrayList<>();
        for (int f : freq) if (f > 0) counts.add(f);
        Collections.sort(counts);
        int d = counts.size() - k;
        if (d <= 0) return 0;
        int ans = 0;
        for (int i = 0; i < d; i++) ans += counts.get(i);
        return ans;
    }
}
```

### JavaScript
```javascript
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
    const freq = new Array(26).fill(0);
    for (const c of s) freq[c.charCodeAt(0) - 97]++;
    const counts = [];
    for (const f of freq) if (f > 0) counts.push(f);
    counts.sort((a, b) => a - b);
    const d = counts.length - k;
    if (d <= 0) return 0;
    let ans = 0;
    for (let i = 0; i < d; i++) ans += counts[i];
    return ans;
};
```

### TypeScript
```typescript
function minDeletion(s: string, k: number): number {
    const freq = new Array(26).fill(0);
    for (const c of s) freq[c.charCodeAt(0) - 97]++;
    const counts: number[] = [];
    for (const f of freq) if (f > 0) counts.push(f);
    counts.sort((a, b) => a - b);
    const d = counts.length - k;
    if (d <= 0) return 0;
    let ans = 0;
    for (let i = 0; i < d; i++) ans += counts[i];
    return ans;
};
```

### Python3
```python
class Solution:
    def minDeletion(self, s: str, k: int) -> int:
        freq = [0] * 26
        for c in s:
            freq[ord(c) - 97] += 1
        counts = [f for f in freq if f > 0]
        counts.sort()
        d = len(counts) - k
        if d <= 0:
            return 0
        return sum(counts[:d])
```

### Go
```go
func minDeletion(s string, k int) int {
    freq := make([]int, 26)
    for _, c := range s {
        freq[c-'a']++
    }
    counts := make([]int, 0, 26)
    for _, f := range freq {
        if f > 0 {
            counts = append(counts, f)
        }
    }
    sort.Ints(counts)
    d := len(counts) - k
    if d <= 0 {
        return 0
    }
    ans := 0
    for i := 0; i < d; i++ {
        ans += counts[i]
    }
    return ans
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

All six implementations follow the exact same logic; only the syntax changes.

First I create a frequency container of size 26 and initialize every slot to zero. Then I loop over each character of the input string and convert it to an index (subtracting the code of 'a'). I increase the corresponding counter. After this loop I know the exact count of every letter.

Next I build a second collection that contains only the positive counts. Letters that never appeared are ignored. This second collection is sorted in ascending order so the smallest frequencies sit at the front.

I calculate how many letters I need to eliminate completely by subtracting k from the number of positive counts. If that value is not positive I return zero immediately because the distinct-character limit is already satisfied.

When extra letters exist I add the first few values from the sorted list. Those values are the frequencies of the rarest letters. Summing them gives the total number of character deletions required to bring the distinct count down to k.

Edge cases are handled naturally:
- If k is larger than or equal to the number of distinct letters, the answer is zero.
- If the string contains only one distinct letter and k is at least 1, again zero deletions.
- Because the string length is tiny, overflow or performance issues never appear.

The same steps appear in every language version; only the way arrays, lists, and sorting are written differs.

## Examples

**Example 1**  
Input: s = "abc", k = 2  
Frequencies: a:1, b:1, c:1  
Sorted positive counts: [1, 1, 1]  
Excess distinct letters = 3 - 2 = 1  
Sum of the first 1 entry = 1  
Output: 1  
(We delete any one of the three letters.)

**Example 2**  
Input: s = "aabb", k = 2  
Frequencies: a:2, b:2  
Sorted positive counts: [2, 2]  
Excess = 2 - 2 = 0  
Output: 0  
(Already within the limit.)

**Example 3**  
Input: s = "yyyzz", k = 1  
Frequencies: y:3, z:2  
Sorted positive counts: [2, 3]  
Excess = 2 - 1 = 1  
Sum of the first 1 entry = 2  
Output: 2  
(We remove both 'z' characters and keep the three 'y's.)

## How to Use / Run Locally

**C++**  
Save the code in a file named `main.cpp`. Compile with  
`g++ -std=c++17 main.cpp -o main`  
then run `./main`. You can hard-code the test cases or read them from standard input.

**Java**  
Save the solution inside a class file named `Solution.java`. Compile with  
`javac Solution.java`  
and run with `java Solution`. Adjust the main method to call `minDeletion` with sample inputs.

**JavaScript**  
Save the function in a file `solution.js`. Run it with Node.js:  
`node solution.js`  
Add a few console.log statements that call the function with the example inputs.

**TypeScript**  
Save the code as `solution.ts`. Compile with  
`tsc solution.ts`  
then run the generated JavaScript file with Node, or use `ts-node solution.ts` if you have it installed.

**Python3**  
Save the class in a file `solution.py`. Run it directly with  
`python3 solution.py`  
Add a small driver at the bottom that prints the results for the sample cases.

**Go**  
Save the function in a file `main.go` inside a package main. Build and run with  
`go run main.go`  
You can add a main function that calls `minDeletion` with the example strings and prints the answers.

In every language you only need to supply the string and the integer k; the function returns the minimum deletions.

## Notes & Optimizations

Because the alphabet size is fixed at 26, the frequency array is the most efficient choice. Using a hash map would work but would be slower and use more memory for no benefit.

An alternative approach would be to try every possible subset of letters to keep, but with 26 letters that would be exponential and completely unnecessary given the tiny constraints.

The current solution already achieves the best possible practical complexity. The only real edge case to watch is when k is larger than the number of distinct characters; the early return handles it cleanly.

If the constraints ever grew to n = 10^5 the same algorithm would still be optimal because counting remains linear and sorting 26 numbers stays constant.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
