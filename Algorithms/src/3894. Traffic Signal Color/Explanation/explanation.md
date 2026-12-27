# Traffic Signal Color - LeetCode 3894 Solution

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

This is an easy LeetCode problem called Traffic Signal Color. You are given a single integer called timer. This number shows the remaining time in seconds on a traffic signal.

The signal follows three simple rules:

- When timer is exactly 0, the color is Green.
- When timer is exactly 30, the color is Orange.
- When timer is greater than 30 and less than or equal to 90, the color is Red.

If the timer does not match any of these cases, you must return the string Invalid.

Your task is to write a function that takes the timer value and returns the correct color string or Invalid. This problem tests basic conditional logic and careful handling of exact matches versus ranges, which is common in beginner DSA and competitive programming practice.

## Constraints

- 0 <= timer <= 1000

The input is always a non-negative integer within this range, so you do not need to worry about negative numbers or extremely large values.

## Intuition

When I first read the problem, I noticed that only three specific situations produce a valid color. Two of them are exact values (0 and 30), and one is a closed range (greater than 30 up to 90).

My first thought was that a series of simple if checks would be enough. I also realized the order of the checks matters. If I checked the range first, the exact values 0 and 30 might get missed or wrongly classified. So the natural order is to handle the exact matches before the broader range.

## Approach

I solve the problem with three direct conditions followed by a default return.

First I check whether timer equals 0. If it does, I return Green immediately.

Next I check whether timer equals 30. If it does, I return Orange.

Then I check whether timer is greater than 30 and at the same time less than or equal to 90. If that is true, I return Red.

If none of the three conditions are true, the function simply returns Invalid.

This covers every possible input under the given constraints without any loops or extra calculations.

## Data Structures Used

No special data structures are needed. The solution works with a single integer input and returns a string. I only use basic conditional statements, which keeps the code lightweight and easy to understand for beginners learning DSA.

## Operations & Behavior Summary

1. Receive the integer timer.
2. Compare it against the value 0. If equal, return Green and stop.
3. Compare it against the value 30. If equal, return Orange and stop.
4. Check the range condition (timer > 30 and timer <= 90). If true, return Red and stop.
5. If control reaches the end, return Invalid.

The algorithm always finishes after at most three comparisons.

## Complexity

| Complexity Type | Value | Explanation |
|-----------------|-------|-------------|
| Time Complexity | O(1) | Only a fixed number of comparisons are performed on a single integer. The running time does not grow with larger timer values. |
| Space Complexity | O(1) | No extra arrays, maps, or dynamic structures are allocated. Only the input and the return string are used. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    string trafficSignal(int timer) {
        if (timer == 0) return "Green";
        if (timer == 30) return "Orange";
        if (timer > 30 && timer <= 90) return "Red";
        return "Invalid";
    }
};
```

### Java
```java
class Solution {
    public String trafficSignal(int timer) {
        if (timer == 0) return "Green";
        if (timer == 30) return "Orange";
        if (timer > 30 && timer <= 90) return "Red";
        return "Invalid";
    }
}
```

### JavaScript
```javascript
/**
 * @param {number} timer
 * @return {string}
 */
var trafficSignal = function(timer) {
    if (timer === 0) return "Green";
    if (timer === 30) return "Orange";
    if (timer > 30 && timer <= 90) return "Red";
    return "Invalid";
};
```

### TypeScript
```typescript
function trafficSignal(timer: number): string {
    if (timer === 0) return "Green";
    if (timer === 30) return "Orange";
    if (timer > 30 && timer <= 90) return "Red";
    return "Invalid";
};
```

### Python3
```python
class Solution:
    def trafficSignal(self, timer: int) -> str:
        if timer == 0:
            return "Green"
        if timer == 30:
            return "Orange"
        if timer > 30 and timer <= 90:
            return "Red"
        return "Invalid"
```

### Go
```go
func trafficSignal(timer int) string {
    if timer == 0 {
        return "Green"
    }
    if timer == 30 {
        return "Orange"
    }
    if timer > 30 && timer <= 90 {
        return "Red"
    }
    return "Invalid"
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The logic is identical across all six languages, so the reasoning stays the same.

I start with the exact check for timer equal to 0. This is the only case that should produce Green, so I return that string right away. Placing this check first guarantees that zero never falls into any later condition.

Next comes the exact check for 30. This value must produce Orange. Keeping it separate prevents it from being treated as part of the Red range.

After the two exact matches, I write the range test: timer greater than 30 and timer less than or equal to 90. The problem statement uses a strict greater-than on the lower side, so the code mirrors that exactly. When this condition is true, Red is returned.

If the function reaches the final return statement, none of the earlier conditions matched. That means the timer is either between 1 and 29 or greater than 90, so Invalid is the correct answer.

Edge cases are handled automatically by this structure:
- timer = 0 returns Green
- timer = 30 returns Orange
- timer = 31 to 90 returns Red
- everything else returns Invalid

Because the conditions are mutually exclusive and ordered carefully, there is no risk of overlapping answers.

## Examples

**Example 1**  
Input: timer = 60  
Expected Output: Red  

Trace: 60 is not 0 and not 30. It is greater than 30 and less than or equal to 90, so the range condition succeeds and Red is returned.

**Example 2**  
Input: timer = 5  
Expected Output: Invalid  

Trace: 5 is not 0, not 30, and does not fall inside the range greater than 30. Therefore the function returns Invalid.

**Example 3**  
Input: timer = 30  
Expected Output: Orange  

Trace: The second exact-match check succeeds immediately, so Orange is returned without evaluating the range.

## How to Use / Run Locally

**C++**  
1. Copy the C++ code into a file named main.cpp.  
2. Compile with: g++ main.cpp -o traffic  
3. Run with: ./traffic  

**Java**  
1. Copy the Java code into a file named Solution.java.  
2. Compile with: javac Solution.java  
3. Run with: java Solution  

**JavaScript**  
1. Copy the JavaScript code into a file named traffic.js.  
2. Run with: node traffic.js  

**TypeScript**  
1. Copy the TypeScript code into a file named traffic.ts.  
2. Compile with: tsc traffic.ts  
3. Run the generated JavaScript with: node traffic.js  

**Python3**  
1. Copy the Python code into a file named traffic.py.  
2. Run with: python3 traffic.py  

**Go**  
1. Copy the Go code into a file named traffic.go.  
2. Run with: go run traffic.go  

In each case you can add a simple main function or test harness that calls the trafficSignal function with sample timer values and prints the result.

## Notes & Optimizations

The solution is already optimal for both time and space. Because the input range is tiny (0 to 1000), even a lookup table would work, but the three if statements are clearer and use less memory.

One common mistake is writing the range check as timer >= 30. That would incorrectly classify 30 as Red instead of Orange. Always keep the exact matches first.

Another possible approach is a switch statement with a default case, but the if-chain is more readable for most beginners and performs the same.

This problem is a good warm-up for larger conditional-logic questions that appear in coding interviews and competitive programming contests.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
