# Find Center of Star Graph - LeetCode 1791 Solution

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

You are given an undirected star graph with n nodes labeled from 1 to n. A star graph has one special center node that is connected to every other node. There are exactly n - 1 edges in total.

The input is a 2D integer array called edges. Each edges[i] = [ui, vi] means there is an edge between node ui and node vi.

Your task is to return the center node of this star graph.

This is a classic graph theory problem that appears in coding interviews and on LeetCode under the title Find Center of Star Graph (problem 1791).

## Constraints

- 3 <= n <= 10^5
- edges.length == n - 1
- edges[i].length == 2
- 1 <= ui, vi <= n
- ui != vi
- The given edges always form a valid star graph

## Intuition

When I first looked at the problem, I noticed one important property of a star graph. The center node appears in every single edge. All other nodes appear in only one edge.

That means I do not need to count the degree of every node. I can simply look at any two edges and find the common node between them. That common node must be the center.

This observation leads to a constant-time solution instead of scanning the entire edge list.

## Approach

I take the first two edges from the input.

I check whether the first number of the first edge also appears in the second edge.

If it does, that number is the center and I return it.

If it does not appear in the second edge, then the second number of the first edge must be the center, so I return that instead.

Because the problem guarantees a valid star graph, this check is always enough. I never need to look at the remaining edges.

## Data Structures Used

No extra data structures are required.

I only use the given edges array and a few simple variables to store the node values I am comparing. This keeps both time and space usage minimal.

## Operations & Behavior Summary

1. Read the first edge and store its two node values.
2. Read the second edge and store its two node values.
3. Compare the first node of the first edge against both nodes of the second edge.
4. If a match is found, return that node as the center.
5. If no match is found, return the other node from the first edge.

The algorithm finishes after examining only two edges.

## Complexity

| Type              | Value | Explanation                                                                 |
|-------------------|-------|-----------------------------------------------------------------------------|
| Time Complexity   | O(1)  | Only the first two edges are examined. The size of n does not affect runtime. |
| Space Complexity  | O(1)  | No extra arrays, maps, or lists are created. Only a constant number of variables are used. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    int findCenter(vector<vector<int>>& edges) {
        if (edges[0][0] == edges[1][0] || edges[0][0] == edges[1][1]) {
            return edges[0][0];
        }
        return edges[0][1];
    }
};
```

### Java
```java
class Solution {
    public int findCenter(int[][] edges) {
        if (edges[0][0] == edges[1][0] || edges[0][0] == edges[1][1]) {
            return edges[0][0];
        }
        return edges[0][1];
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[][]} edges
 * @return {number}
 */
var findCenter = function(edges) {
    if (edges[0][0] === edges[1][0] || edges[0][0] === edges[1][1]) {
        return edges[0][0];
    }
    return edges[0][1];
};
```

### TypeScript
```typescript
function findCenter(edges: number[][]): number {
    if (edges[0][0] === edges[1][0] || edges[0][0] === edges[1][1]) {
        return edges[0][0];
    }
    return edges[0][1];
};
```

### Python3
```python
class Solution:
    def findCenter(self, edges: list[list[int]]) -> int:
        if edges[0][0] == edges[1][0] or edges[0][0] == edges[1][1]:
            return edges[0][0]
        return edges[0][1]
```

### Go
```go
func findCenter(edges [][]int) int {
    if edges[0][0] == edges[1][0] || edges[0][0] == edges[1][1] {
        return edges[0][0]
    }
    return edges[0][1]
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The same logic works in every language because the solution is simple comparison.

I start by looking at edges[0], which holds the first edge. It contains two numbers. I pick the first of those numbers and ask if it also exists in the second edge (edges[1]).

If the answer is yes, that number is the center. I return it immediately.

If the answer is no, the other number from the first edge has to be the center. I return that number instead.

This works because in a star graph every edge shares exactly one common node — the center. Checking any two edges is enough to find it.

Edge cases are already handled by the problem constraints. The graph always has at least three nodes and is guaranteed to be a valid star, so the first two edges will always share the center node.

The code stays the same across C++, Java, JavaScript, TypeScript, Python, and Go. Only the syntax for accessing array elements and returning a value changes.

## Examples

Example 1  
Input: edges = [[1,2],[2,3],[4,2]]  
Output: 2  

Trace:  
- First edge is [1,2]  
- Second edge is [2,3]  
- Node 2 appears in both edges  
- Therefore the center is 2

Example 2  
Input: edges = [[1,2],[5,1],[1,3],[1,4]]  
Output: 1  

Trace:  
- First edge is [1,2]  
- Second edge is [5,1]  
- Node 1 appears in both edges  
- Therefore the center is 1

Example 3  
Input: edges = [[3,1],[2,1],[1,4]]  
Output: 1  

Trace:  
- First edge is [3,1]  
- Second edge is [2,1]  
- Node 1 appears in both edges  
- Therefore the center is 1

## How to Use / Run Locally

C++  
1. Copy the C++ code into a file named main.cpp  
2. Compile with g++ main.cpp -o main  
3. Run with ./main  

Java  
1. Copy the Java code into a file named Solution.java  
2. Compile with javac Solution.java  
3. Run with java Solution  

JavaScript  
1. Copy the JavaScript code into a file named solution.js  
2. Run with node solution.js  

TypeScript  
1. Copy the TypeScript code into a file named solution.ts  
2. Compile with tsc solution.ts  
3. Run the generated JavaScript file with node  

Python3  
1. Copy the Python code into a file named solution.py  
2. Run with python3 solution.py  

Go  
1. Copy the Go code into a file named main.go  
2. Run with go run main.go  

You can also paste any of the solutions directly into the LeetCode online judge for problem 1791.

## Notes & Optimizations

The constant-time approach is already optimal. Counting the degree of every node would also work but would take O(n) time and extra space, which is unnecessary for this problem.

Because the input is guaranteed to be a valid star graph, there is no need for extra validation or error handling.

This solution is short, easy to remember, and works well in coding interviews when the interviewer asks for the most efficient way to find the center of a star graph.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
