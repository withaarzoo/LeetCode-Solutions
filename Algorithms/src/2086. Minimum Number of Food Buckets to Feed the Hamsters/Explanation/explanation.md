# Minimum Number of Food Buckets to Feed the Hamsters - LeetCode 2086 Solution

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

You are given a string that shows the positions of hamsters and empty spots. The character 'H' means a hamster is sitting there. The character '.' means the spot is empty.

Your job is to place the smallest number of food buckets on the empty spots so that every hamster can eat. A hamster can reach a food bucket only if the bucket is placed immediately to its left or immediately to its right.

If it is impossible to feed every hamster no matter how you place the buckets, you must return -1.

The goal is to find the minimum number of food buckets needed to feed all the hamsters.

## Constraints

- 1 <= hamsters.length <= 10^5
- hamsters[i] is either 'H' or '.'

## Intuition

When I first read the problem I noticed that a single empty spot between two hamsters can feed both of them if I place a bucket there. That observation made me think a greedy left-to-right scan would work well.

I also realized that some arrangements are simply impossible. Three hamsters in a row with no empty neighbor for the middle one can never be fed. So the algorithm must detect those dead-end cases early and return -1.

My first instinct was to always try placing a bucket on the right side of a hungry hamster. Doing that gives the same bucket a chance to cover the next hamster as well and keeps the total count as small as possible.

## Approach

I convert the input string into a mutable character array so I can mark the positions where I decide to put buckets.

I walk from left to right. Whenever I meet a hamster I first check whether it already has a bucket next to it. If it does, I move on.

If the hamster is still hungry I try to place a new bucket on the empty cell immediately to its right. Preferring the right side is the key greedy choice because that bucket can also serve a hamster that appears later.

Only when the right side is blocked do I try the left side. If neither side can accept a bucket I return -1 because that hamster can never eat.

After the whole string has been processed the counter holds the minimum number of buckets needed.

## Data Structures Used

- Character array (or list / byte slice depending on the language)  
  I use it because the original string is often immutable. Marking bucket positions requires a structure I can change in place.

- Integer counter  
  A simple variable that tracks how many buckets have been placed.

No extra stacks, queues or maps are needed. The algorithm only needs linear access to the positions.

## Operations & Behavior Summary

1. Turn the input string into a mutable character array.
2. Initialize a bucket counter to zero.
3. Scan every index from left to right.
4. When a hamster is found:
   - Skip it if a neighboring cell already holds a bucket.
   - Otherwise try to write a bucket marker on the right neighbor.
   - If the right neighbor is unavailable, try the left neighbor.
   - If both sides fail, return -1.
5. After the scan finishes, return the bucket counter.

## Complexity

| Complexity       | Value | Explanation                                                                 |
|------------------|-------|-----------------------------------------------------------------------------|
| Time Complexity  | O(n)  | The algorithm walks through the string once. Each position does constant work. |
| Space Complexity | O(n)  | A mutable copy of the string is created so bucket markers can be written.   |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    int minimumBuckets(string hamsters) {
        int n = hamsters.size();
        vector<char> s(hamsters.begin(), hamsters.end());
        int ans = 0;
        for (int i = 0; i < n; ++i) {
            if (s[i] == 'H') {
                if ((i > 0 && s[i - 1] == 'B') || (i + 1 < n && s[i + 1] == 'B')) {
                    continue;
                }
                if (i + 1 < n && s[i + 1] == '.') {
                    s[i + 1] = 'B';
                    ++ans;
                } else if (i > 0 && s[i - 1] == '.') {
                    s[i - 1] = 'B';
                    ++ans;
                } else {
                    return -1;
                }
            }
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public int minimumBuckets(String hamsters) {
        int n = hamsters.length();
        char[] s = hamsters.toCharArray();
        int ans = 0;
        for (int i = 0; i < n; i++) {
            if (s[i] == 'H') {
                if ((i > 0 && s[i - 1] == 'B') || (i + 1 < n && s[i + 1] == 'B')) {
                    continue;
                }
                if (i + 1 < n && s[i + 1] == '.') {
                    s[i + 1] = 'B';
                    ans++;
                } else if (i > 0 && s[i - 1] == '.') {
                    s[i - 1] = 'B';
                    ans++;
                } else {
                    return -1;
                }
            }
        }
        return ans;
    }
}
```

### JavaScript
```javascript
/**
 * @param {string} hamsters
 * @return {number}
 */
var minimumBuckets = function(hamsters) {
    let n = hamsters.length;
    let s = hamsters.split('');
    let ans = 0;
    for (let i = 0; i < n; i++) {
        if (s[i] === 'H') {
            if ((i > 0 && s[i - 1] === 'B') || (i + 1 < n && s[i + 1] === 'B')) {
                continue;
            }
            if (i + 1 < n && s[i + 1] === '.') {
                s[i + 1] = 'B';
                ans++;
            } else if (i > 0 && s[i - 1] === '.') {
                s[i - 1] = 'B';
                ans++;
            } else {
                return -1;
            }
        }
    }
    return ans;
};
```

### TypeScript
```typescript
function minimumBuckets(hamsters: string): number {
    let n = hamsters.length;
    let s = hamsters.split('');
    let ans = 0;
    for (let i = 0; i < n; i++) {
        if (s[i] === 'H') {
            if ((i > 0 && s[i - 1] === 'B') || (i + 1 < n && s[i + 1] === 'B')) {
                continue;
            }
            if (i + 1 < n && s[i + 1] === '.') {
                s[i + 1] = 'B';
                ans++;
            } else if (i > 0 && s[i - 1] === '.') {
                s[i - 1] = 'B';
                ans++;
            } else {
                return -1;
            }
        }
    }
    return ans;
};
```

### Python3
```python
class Solution:
    def minimumBuckets(self, hamsters: str) -> int:
        n = len(hamsters)
        s = list(hamsters)
        ans = 0
        for i in range(n):
            if s[i] == 'H':
                if (i > 0 and s[i - 1] == 'B') or (i + 1 < n and s[i + 1] == 'B'):
                    continue
                if i + 1 < n and s[i + 1] == '.':
                    s[i + 1] = 'B'
                    ans += 1
                elif i > 0 and s[i - 1] == '.':
                    s[i - 1] = 'B'
                    ans += 1
                else:
                    return -1
        return ans
```

### Go
```go
func minimumBuckets(hamsters string) int {
    n := len(hamsters)
    s := []byte(hamsters)
    ans := 0
    for i := 0; i < n; i++ {
        if s[i] == 'H' {
            if (i > 0 && s[i-1] == 'B') || (i+1 < n && s[i+1] == 'B') {
                continue
            }
            if i+1 < n && s[i+1] == '.' {
                s[i+1] = 'B'
                ans++
            } else if i > 0 && s[i-1] == '.' {
                s[i-1] = 'B'
                ans++
            } else {
                return -1
            }
        }
    }
    return ans
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The logic is identical across all six languages. Only the syntax for creating a mutable array and updating characters changes.

I start by reading the length of the string and making a copy that I can edit. In C++ I use a vector of chars. In Java I call toCharArray. In JavaScript and TypeScript I split the string into an array. In Python I convert it to a list. In Go I cast it to a byte slice.

A variable called ans keeps track of how many buckets I place. It starts at zero.

The main loop runs from the first index to the last. At each step I look at the current character.

If the character is not a hamster I simply continue. Empty cells never need food.

When I do find a hamster I first ask whether it is already fed. A hamster is fed if the cell on its left is marked 'B' or the cell on its right is marked 'B'. If either neighbor already holds a bucket I move to the next index. This check is important because a bucket placed earlier (especially one placed on the right of a previous hamster) may already cover the current one.

If the hamster is still hungry I try to place a new bucket. I always look at the right neighbor first. If that cell exists and is still a '.', I change it to 'B' and increase ans by one. Preferring the right side is the greedy decision that keeps the total number of buckets low.

Only when the right side cannot accept a bucket do I examine the left side. If the left neighbor is free I place a bucket there and increase the counter.

If neither side works the current hamster has no possible food source. In that case I immediately return -1.

After the loop ends every hamster has either been covered by an existing bucket or has received a new one. The value of ans is therefore the minimum number of food buckets required.

Edge cases such as a single hamster with no empty neighbors, two adjacent hamsters, or three hamsters in a row are all handled by the same left/right placement logic and correctly produce -1 when feeding is impossible.

## Examples

**Example 1**  
Input: "H..H"  
Output: 2  

Trace:  
- Index 0 is a hamster. The right cell is empty, so I place a bucket at index 1.  
- Index 3 is a hamster. It is not yet fed, so I place a second bucket at index 2.  
Both hamsters can now reach a bucket.

**Example 2**  
Input: ".H.H."  
Output: 1  

Trace:  
- Index 1 is a hamster. I place a bucket at index 2.  
- Index 3 is a hamster. Its left neighbor already holds the bucket, so it is already fed.  
One bucket serves both hamsters.

**Example 3**  
Input: ".HHH."  
Output: -1  

Trace:  
- Index 1 is a hamster. I place a bucket at index 0.  
- Index 2 is a hamster. Neither side can accept a bucket, so the algorithm returns -1.  
The middle hamster can never be fed.

## How to Use / Run Locally

**C++**  
1. Save the code in a file named `solution.cpp`.  
2. Compile with `g++ -std=c++17 solution.cpp -o solution`.  
3. Run with `./solution`.

**Java**  
1. Save the code in a file named `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Run with `java Solution`.

**JavaScript**  
1. Save the code in a file named `solution.js`.  
2. Run with `node solution.js`.

**TypeScript**  
1. Save the code in a file named `solution.ts`.  
2. Compile with `tsc solution.ts`.  
3. Run the generated JavaScript file with `node solution.js`.

**Python3**  
1. Save the code in a file named `solution.py`.  
2. Run with `python3 solution.py`.

**Go**  
1. Save the code in a file named `solution.go`.  
2. Run with `go run solution.go`.

In each language you can add a small main function or test harness that reads a string and prints the result of the minimumBuckets function.

## Notes & Optimizations

The greedy choice of always trying the right side first is what guarantees the minimum number of buckets. Placing on the left side first still produces a correct answer for some inputs but uses more buckets on cases such as ".H.H.".

Because the length can be up to 10^5 the solution must stay linear. Any approach that repeatedly scans the whole string would be too slow.

An alternative implementation could avoid modifying the array by keeping track of the last placed bucket position, but the current version is simple, easy to verify, and still runs in optimal time and space.

The algorithm correctly handles all edge cases: empty string is not possible under the constraints, a single 'H' returns -1, and long runs of empty cells are simply ignored.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
