# First Bad Version - LeetCode 278 Solution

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

You are given n versions of a product numbered from 1 to n. Somewhere along the way one version became bad, and every version after it is also bad. Your job is to find the first bad version.

You cannot check the versions yourself. Instead you get an API called isBadVersion(version) that returns true if that version is bad and false if it is good. The goal is to find the first bad version while making as few calls to this API as possible.

Input is a single integer n (the total number of versions). Output is a single integer — the version number of the first bad one.

This is a classic binary search problem on a sorted sequence of good and bad versions.

## Constraints

- 1 <= bad <= n <= 2^31 - 1
- The isBadVersion API is already provided and works correctly
- You should minimize the number of calls to isBadVersion

## Intuition

The versions form a clear pattern: a sequence of good versions followed by a sequence of bad versions. Once a version turns bad, everything after it stays bad.  

That sorted structure immediately suggests binary search. Checking every version one by one would work but would be far too slow when n can be up to roughly two billion. Binary search lets us cut the search space in half with each API call and quickly zero in on the first bad version.

## Approach

I keep two pointers that mark the current search range.  
Left starts at 1 and right starts at n.  

While the two pointers have not met, I calculate the middle version.  
If the middle version is bad, the first bad version must be at middle or somewhere before it, so I move the right pointer to middle.  
If the middle version is good, every version up to middle is still good, so the first bad version has to be after middle and I move the left pointer to middle + 1.  

When the loop ends, left and right point to the same version. That version is the first bad one, so I return it.

The key detail is using left + (right - left) / 2 to calculate the middle. This avoids integer overflow that can happen with the simpler (left + right) / 2 formula when the numbers get large.

## Data Structures Used

Only a few integer variables are needed:  
- left and right to track the current search boundaries  
- mid to hold the middle version being checked  

No arrays, lists, or extra data structures are required. Everything stays in constant space.

## Operations & Behavior Summary

1. Set left = 1 and right = n.  
2. While left is still less than right:  
   - Compute mid safely.  
   - Call isBadVersion(mid).  
   - If true, shrink the right side of the range to mid.  
   - If false, move the left side of the range to mid + 1.  
3. When left equals right, that value is the first bad version. Return it.

Each step halves the number of remaining versions that still need to be considered.

## Complexity

| Type              | Complexity | Explanation                                                                 |
|-------------------|------------|-----------------------------------------------------------------------------|
| Time Complexity   | O(log n)   | Every iteration cuts the search range in half. n is the total number of versions. |
| Space Complexity  | O(1)       | Only a constant number of integer variables are used. No extra memory grows with n. |

## Multi-language Solutions

### C++
```cpp
// The API isBadVersion is defined for you.
// bool isBadVersion(int version);

class Solution {
public:
    int firstBadVersion(int n) {
        int left = 1, right = n;
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (isBadVersion(mid)) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }
        return left;
    }
};
```

### Java
```java
/* The isBadVersion API is defined in the parent class VersionControl.
      boolean isBadVersion(int version); */

public class Solution extends VersionControl {
    public int firstBadVersion(int n) {
        int left = 1, right = n;
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (isBadVersion(mid)) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }
        return left;
    }
}
```

### JavaScript
```javascript
/**
 * Definition for isBadVersion()
 * 
 * @param {integer} version number
 * @return {boolean} whether the version is bad
 * isBadVersion = function(version) {
 *     ...
 * };
 */

/**
 * @param {function} isBadVersion()
 * @return {function}
 */
var solution = function(isBadVersion) {
    /**
     * @param {integer} n Total versions
     * @return {integer} The first bad version
     */
    return function(n) {
        let left = 1, right = n;
        while (left < right) {
            let mid = left + Math.floor((right - left) / 2);
            if (isBadVersion(mid)) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }
        return left;
    };
};
```

### TypeScript
```typescript
/**
 * The knows API is defined in the parent class Relation.
 * isBadVersion(version: number): boolean {
 *     ...
 * };
 */

var solution = function(isBadVersion: any) {

    return function(n: number): number {
        let left = 1, right = n;
        while (left < right) {
            let mid = left + Math.floor((right - left) / 2);
            if (isBadVersion(mid)) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }
        return left;
    };
};
```

### Python3
```python
# The isBadVersion API is already defined for you.
# def isBadVersion(version: int) -> bool:

class Solution:
    def firstBadVersion(self, n: int) -> int:
        left, right = 1, n
        while left < right:
            mid = left + (right - left) // 2
            if isBadVersion(mid):
                right = mid
            else:
                left = mid + 1
        return left
```

### Go
```go
/** 
 * Forward declaration of isBadVersion API.
 * @param   version   your guess about first bad version
 * @return 	 	      true if current version is bad 
 *			          false if current version is good
 * func isBadVersion(version int) bool;
 */

func firstBadVersion(n int) int {
    left, right := 1, n
    for left < right {
        mid := left + (right - left) / 2
        if isBadVersion(mid) {
            right = mid
        } else {
            left = mid + 1
        }
    }
    return left
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The logic is identical in every language. Only the syntax changes.

I begin by initializing two boundary variables. Left is set to the first possible version (1) and right is set to the last version (n). These two numbers always enclose the first bad version.

The main loop runs as long as left is strictly smaller than right. When they become equal I know I have found the answer.

Inside the loop I calculate the middle index. Writing it as left + (right - left) / 2 (or the language equivalent) prevents overflow. In languages that use floating-point division I also apply a floor or integer division so mid stays an integer.

I then call the provided isBadVersion function on that middle value.  

- If the call returns true, the first bad version cannot be after mid, so I set right = mid. I keep mid itself because it might still be the answer.  
- If the call returns false, every version from the current left up to mid is still good. Therefore the first bad version must start at mid + 1 or later, so I set left = mid + 1.

Because the range shrinks by roughly half each time, the loop finishes after only a logarithmic number of API calls. At that point left and right meet at the same number, which is the first version that is bad. I simply return that number.

Edge cases are handled naturally:  
- When n = 1 the loop never runs and left (which is 1) is returned.  
- When the first version is already bad, right quickly moves down to 1.  
- When only the last version is bad, left steadily climbs until it reaches n.

The same reasoning applies to C++, Java, JavaScript, TypeScript, Python3, and Go. The only differences are how each language declares variables, performs integer division, and returns the final answer.

## Examples

**Example 1**  
Input: n = 5, bad = 4  

- Start with left = 1, right = 5  
- mid = 3 → isBadVersion(3) returns false → left becomes 4  
- mid = 4 → isBadVersion(4) returns true → right becomes 4  
- left == right == 4 → return 4  

**Example 2**  
Input: n = 1, bad = 1  

- left = 1, right = 1  
- Loop does not run  
- Return 1  

**Example 3**  
Input: n = 10, bad = 7  

- left = 1, right = 10  
- mid = 5 → good → left = 6  
- mid = 8 → bad → right = 8  
- mid = 7 → bad → right = 7  
- mid = 6 → good → left = 7  
- left == right == 7 → return 7  

## How to Use / Run Locally

**C++**  
1. Save the code in a file named `first_bad_version.cpp`.  
2. Compile with `g++ -std=c++17 first_bad_version.cpp -o solution`.  
3. Run with `./solution`. (You will need to mock the isBadVersion function for local testing.)

**Java**  
1. Save the code in a file named `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Run with `java Solution`. (Mock the VersionControl parent class for local testing.)

**JavaScript**  
1. Save the code in a file named `firstBadVersion.js`.  
2. Run with `node firstBadVersion.js`. (Provide a mock isBadVersion function.)

**TypeScript**  
1. Save the code in a file named `firstBadVersion.ts`.  
2. Compile with `tsc firstBadVersion.ts`.  
3. Run the generated JavaScript with `node firstBadVersion.js`.

**Python3**  
1. Save the code in a file named `first_bad_version.py`.  
2. Run with `python3 first_bad_version.py`. (Mock the isBadVersion function.)

**Go**  
1. Save the code in a file named `first_bad_version.go`.  
2. Run with `go run first_bad_version.go`. (Provide a mock isBadVersion function.)

In all languages you need a small test harness that defines isBadVersion according to the example you want to check.

## Notes & Optimizations

- The solution already achieves the optimal O(log n) time because binary search is the fastest way to find the transition point in a sorted sequence.  
- Using the overflow-safe mid calculation is important for languages with fixed-size integers (especially C++ and Java) when n approaches 2^31 - 1.  
- An alternative linear scan would also be correct but would time out on large test cases.  
- The same binary-search pattern appears in many other problems such as “Find First and Last Position of Element in Sorted Array” and “Search Insert Position”. Once you understand this version, those become easier.  
- Because the API call itself is the expensive part, any extra work inside the loop should be kept to an absolute minimum.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
