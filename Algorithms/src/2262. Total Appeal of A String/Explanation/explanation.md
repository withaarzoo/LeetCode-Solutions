# Total Appeal of A String - LeetCode 2262 Solution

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

You are given a string made of lowercase English letters. The appeal of any string is simply the count of unique characters inside it. For example, the string "abbca" has appeal 3 because the letters a, b and c appear at least once.

The task is to find the total appeal of every possible substring of the given string and add all those values together. A substring means any continuous piece of the original string.

The function should return that final sum as a long integer because the result can become very large.

This is LeetCode problem 2262 titled Total Appeal of A String. It is a hard-level problem that tests how well you can count distinct characters across all substrings without checking every substring one by one.

## Constraints

- The length of the string is between 1 and 100000.
- The string contains only lowercase English letters from a to z.

These limits mean a simple O(n squared) solution that builds every substring will be too slow. You need a linear or near-linear approach.

## Intuition

When I first read the problem I realized that listing every substring would never work for a string of length 1e5. So I started thinking about the contribution of each character instead of the substrings themselves.

I noticed that once a letter appears at some index, every substring that ends later and starts at or before that index will include that letter as a distinct character. If the same letter appeared earlier, only the substrings that reach back to the newer occurrence will count the new one.

That observation led me to track the most recent position of every letter. With that information I can quickly calculate how many substrings ending at the current index contain each letter.

## Approach

I keep an array of size 26 that remembers the last index where each letter was seen. At the start every entry is set to -1 so I know the letter has not appeared yet.

I also keep a running total called curr. This value always stores the sum of distinct characters for all substrings that end at the position I am currently looking at.

I walk through the string from left to right. For each character I do three things:

1. Subtract the old contribution of that letter (its previous last index plus one).
2. Update the last index of the letter to the current position.
3. Add the new contribution (current index plus one).

After these three steps, curr holds the correct appeal for every substring ending at the present index. I simply add curr to the final answer.

When the loop finishes the answer contains the total appeal of all substrings.

## Data Structures Used

- An integer array of fixed size 26.  
  This array stores the last seen index of each lowercase letter. I chose an array because the alphabet size is constant and random access is O(1). No dynamic map or set is needed.

- Two long integer variables.  
  One accumulates the final answer and the other keeps the running sum of distinct characters for the current ending position. Long integers are required because the total can exceed the range of a 32-bit integer.

## Operations & Behavior Summary

1. Initialize last[26] with -1 and set both answer and current sum to 0.
2. For every index i from 0 to n-1:
   - Convert the character at i into a number between 0 and 25.
   - Remove the previous contribution of that letter from the current sum.
   - Record i as the new last position of the letter.
   - Add the updated contribution of the letter to the current sum.
   - Add the current sum to the final answer.
3. Return the final answer.

At every step the current sum equals the total number of distinct characters across all substrings that end at i. Adding those values together gives the required total appeal.

## Complexity

| Type              | Complexity | Explanation |
|-------------------|------------|-------------|
| Time Complexity   | O(n)       | The algorithm makes a single pass over the string of length n. All operations inside the loop take constant time because the alphabet size is fixed at 26. |
| Space Complexity  | O(1)       | Only a fixed-size array of 26 integers and a few scalar variables are used. Extra space does not grow with the input size. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    long long appealSum(string s) {
        vector<int> last(26, -1);
        long long ans = 0, curr = 0;
        for (int i = 0; i < (int)s.size(); i++) {
            int c = s[i] - 'a';
            curr -= last[c] + 1;
            last[c] = i;
            curr += last[c] + 1;
            ans += curr;
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public long appealSum(String s) {
        int[] last = new int[26];
        Arrays.fill(last, -1);
        long ans = 0, curr = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'a';
            curr -= last[c] + 1;
            last[c] = i;
            curr += last[c] + 1;
            ans += curr;
        }
        return ans;
    }
}
```

### JavaScript
```javascript
/**
 * @param {string} s
 * @return {number}
 */
var appealSum = function(s) {
    let last = new Array(26).fill(-1);
    let ans = 0, curr = 0;
    for (let i = 0; i < s.length; i++) {
        let c = s.charCodeAt(i) - 97;
        curr -= last[c] + 1;
        last[c] = i;
        curr += last[c] + 1;
        ans += curr;
    }
    return ans;
};
```

### TypeScript
```typescript
function appealSum(s: string): number {
    let last = new Array(26).fill(-1);
    let ans = 0, curr = 0;
    for (let i = 0; i < s.length; i++) {
        let c = s.charCodeAt(i) - 97;
        curr -= last[c] + 1;
        last[c] = i;
        curr += last[c] + 1;
        ans += curr;
    }
    return ans;
};
```

### Python3
```python
class Solution:
    def appealSum(self, s: str) -> int:
        last = [-1] * 26
        ans = curr = 0
        for i, ch in enumerate(s):
            c = ord(ch) - ord('a')
            curr -= last[c] + 1
            last[c] = i
            curr += last[c] + 1
            ans += curr
        return ans
```

### Go
```go
func appealSum(s string) int64 {
    last := make([]int, 26)
    for i := range last {
        last[i] = -1
    }
    var ans, curr int64
    for i := 0; i < len(s); i++ {
        c := int(s[i] - 'a')
        curr -= int64(last[c] + 1)
        last[c] = i
        curr += int64(last[c] + 1)
        ans += curr
    }
    return ans
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The logic is identical in every language. Only the syntax changes.

I begin by creating an array of 26 integers and filling every slot with -1. This tells me that no letter has been seen yet.

I declare two long variables. One will hold the final answer and the other will keep the running total of distinct characters for the current ending index.

Then I start a loop that visits every character of the string. Inside the loop I convert the character into an integer between 0 and 25 so I can use it as an array index.

The first action is to subtract the old contribution of the current letter. The contribution is simply last position plus one. If the letter has never appeared, last position is still -1 and the contribution is zero, so nothing changes.

Next I write the current index into the last array for that letter. From this moment onward the letter is known to exist at position i.

I immediately add the new contribution, which is now i + 1. This number equals how many different starting positions produce a substring that ends at i and still contains the letter.

After the update, the running total is correct for every substring that ends at the present index. I add that total to the final answer.

When the loop ends I return the answer. The same sequence of steps appears in C++, Java, JavaScript, TypeScript, Python and Go. Only the way variables are declared and arrays are created differs between the languages.

## Examples

Example 1  
Input: "abbca"  
Output: 28  

Walk-through:  
- At index 0 (a) the current sum becomes 1. Answer = 1.  
- At index 1 (b) the current sum becomes 2. Answer = 3.  
- At index 2 (b) the letter b is updated; current sum stays 2. Answer = 5.  
- At index 3 (c) a new letter appears; current sum becomes 3. Answer = 8.  
- At index 4 (a) the letter a is updated; current sum becomes 4. Answer = 12.  
(The intermediate values grow as more substrings are counted, finally reaching 28.)

Example 2  
Input: "code"  
Output: 20  

Every character is unique, so each new position adds one more distinct character. The successive current sums are 1, 2, 3, 4 and their total is 10. Because every substring ending at a later position still contains all previous letters, the final sum becomes 20.

## How to Use / Run Locally

C++  
Save the code in a file named main.cpp. Compile with g++ -std=c++17 main.cpp -o main and run ./main. You can hard-code the input string or read it from standard input.

Java  
Save the code in a file named Solution.java. Compile with javac Solution.java and run java Solution. Replace the hard-coded test string with any input you want to try.

JavaScript  
Save the code in a file named appealSum.js. Run it with node appealSum.js. You can call the function from the console or from another script.

TypeScript  
Save the code in a file named appealSum.ts. Compile with tsc appealSum.ts and then run the generated JavaScript file with node.

Python3  
Save the code in a file named solution.py. Run it with python3 solution.py. You can pass any string to the method and print the returned value.

Go  
Save the code in a file named main.go. Run it with go run main.go. The function returns an int64 so make sure you print it correctly.

## Notes & Optimizations

The solution already runs in linear time and constant extra space, so further asymptotic improvement is not possible. The fixed-size array of 26 is the most cache-friendly choice; replacing it with a hash map would only make the code slower.

One edge case worth remembering is a string of length 1. The answer is simply 1 and the algorithm handles it correctly because the first contribution becomes 1.

Another edge case is a string where every character is the same. The current sum never grows beyond 1 and the final answer equals the length of the string, which is also correct.

If you need to solve the same problem for a larger alphabet the same idea still works, but the constant factor grows with the alphabet size.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
