# Maximum Product of Three Elements After One Replacement – LeetCode 3732 Solution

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

You are given an integer array called nums. You must replace exactly one element in this array with any integer value from the range [-10^5, 10^5]. After that single replacement, your goal is to find three elements at different positions whose product is as large as possible. Return that maximum product.

The problem asks for the highest product you can achieve by changing only one number and then multiplying any three numbers from the updated array.

## Constraints

- 3 <= nums.length <= 10^5
- -10^5 <= nums[i] <= 10^5

## Intuition

When I first read the problem, I noticed that the new value I insert can be as large as 100000 or as small as -100000 in absolute value. Because I can freely choose the sign of this new number, the product of any two original numbers multiplied by 100000 can always be made positive and large.

I also realized that the product of any three original numbers can never beat the product of the two largest absolute values times 100000. Each original number is at most 100000 in size, so replacing one number with the extreme value and keeping the two biggest absolute values always gives the best possible result.

## Approach

I only need the two largest absolute values present in the array. I walk through the array once and keep track of the biggest absolute value and the second biggest absolute value. After the single pass I multiply those two values by 100000 and return the result.

Because the array length is always at least three, I can always replace a third element and keep the two largest absolute values. This guarantees the approach works for every valid input.

## Data Structures Used

No extra data structures are required beyond a couple of simple variables. I only store the current maximum absolute value and the second maximum absolute value. This keeps the solution light and constant in space.

## Operations & Behavior Summary

1. Initialize two variables to zero that will hold the largest and second-largest absolute values.
2. Loop through every number in the array.
3. For each number, compute its absolute value.
4. If the absolute value is bigger than the current maximum, shift the old maximum into the second place and update the maximum.
5. Otherwise, if it is bigger than the second maximum, update only the second maximum.
6. After the loop finishes, multiply the two stored absolute values by 100000 and return that product.

## Complexity

| Type              | Complexity | Explanation                                      |
|-------------------|------------|--------------------------------------------------|
| Time Complexity   | O(n)       | A single linear pass over the array of size n    |
| Space Complexity  | O(1)       | Only two extra variables are used regardless of n |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    long long maxProduct(vector<int>& nums) {
        long long first = 0, second = 0;
        for (int x : nums) {
            long long v = abs((long long)x);
            if (v > first) {
                second = first;
                first = v;
            } else if (v > second) {
                second = v;
            }
        }
        return first * second * 100000LL;
    }
};
```

### Java
```java
class Solution {
    public long maxProduct(int[] nums) {
        long first = 0, second = 0;
        for (int x : nums) {
            long v = Math.abs((long)x);
            if (v > first) {
                second = first;
                first = v;
            } else if (v > second) {
                second = v;
            }
        }
        return first * second * 100000L;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    let first = 0, second = 0;
    for (const x of nums) {
        const v = Math.abs(x);
        if (v > first) {
            second = first;
            first = v;
        } else if (v > second) {
            second = v;
        }
    }
    return first * second * 100000;
};
```

### TypeScript
```typescript
function maxProduct(nums: number[]): number {
    let first = 0, second = 0;
    for (const x of nums) {
        const v = Math.abs(x);
        if (v > first) {
            second = first;
            first = v;
        } else if (v > second) {
            second = v;
        }
    }
    return first * second * 100000;
};
```

### Python3
```python
class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        first = second = 0
        for x in nums:
            v = abs(x)
            if v > first:
                second = first
                first = v
            elif v > second:
                second = v
        return first * second * 100000
```

### Go
```go
func maxProduct(nums []int) int64 {
    var first, second int64
    for _, x := range nums {
        v := int64(x)
        if v < 0 {
            v = -v
        }
        if v > first {
            second = first
            first = v
        } else if v > second {
            second = v
        }
    }
    return first * second * 100000
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The logic is identical across all six languages. I start by declaring two variables that track the largest and second-largest absolute values seen so far. Both begin at zero because absolute values are never negative.

I then iterate through every element. For each element I take its absolute value. If that absolute value is greater than the current largest, I move the old largest into the second position and place the new value in the first position. If it is not larger than the first but still larger than the second, I update only the second variable.

When the loop ends I hold the two biggest absolute values that exist in the original array. Multiplying them by 100000 produces the maximum product that can be obtained after one replacement. The same sequence of decisions appears in every language version; only the syntax for absolute value, looping, and integer types changes.

Edge cases are handled automatically. An array of all zeros leaves both variables at zero and returns zero. An array with only one non-zero number also returns zero because the second absolute value stays zero. Arrays containing both positive and negative numbers are treated the same way because only the absolute sizes matter.

## Examples

Example 1  
Input: nums = [-5, 7, 0]  
Output: 3500000  

The two largest absolute values are 7 and 5. Their product times 100000 is 3500000. Replacing 0 with -100000 and multiplying -5 * 7 * -100000 gives the same result.

Example 2  
Input: nums = [-4, -2, -1, -3]  
Output: 1200000  

The two largest absolute values are 4 and 3. 4 * 3 * 100000 equals 1200000. Replacing either -2 or -1 with 100000 produces this product.

Example 3  
Input: nums = [0, 10, 0]  
Output: 0  

The two largest absolute values are 10 and 0. Their product is zero, so the answer is zero no matter which element is replaced.

## How to Use / Run Locally

For C++:  
Save the code in a file named main.cpp. Compile with g++ main.cpp -o main and run ./main. Feed the input through standard input or hard-code a test array inside main.

For Java:  
Place the Solution class inside a file named Solution.java. Compile with javac Solution.java and run with java Solution. Add a main method that creates an instance and calls maxProduct with a sample array.

For JavaScript:  
Save the function in a file named solution.js. Run it with node solution.js after adding a few console.log test calls at the bottom of the file.

For TypeScript:  
Save the function in a file named solution.ts. Compile with tsc solution.ts and then run the generated JavaScript with node, or use ts-node solution.ts directly if the tool is installed.

For Python3:  
Save the class in a file named solution.py. Run with python3 solution.py after adding a few print statements that create a Solution instance and call maxProduct.

For Go:  
Save the function in a file named main.go inside a proper package main. Run with go run main.go after adding a main function that tests the maxProduct function with sample slices.

## Notes & Optimizations

The solution runs in linear time and constant space, which is optimal for this problem given the constraints. No sorting is required, so the approach stays efficient even when the array length reaches 10^5.

One possible alternative is to sort the array and then examine the extreme values at both ends. That method also works but costs O(n log n) time and is unnecessary once the absolute-value insight is clear.

The answer is always non-negative because the sign of the replacement value can be chosen freely. When the product of the two largest absolute values is zero, the result correctly stays zero.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
