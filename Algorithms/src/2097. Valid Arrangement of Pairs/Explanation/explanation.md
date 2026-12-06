# Valid Arrangement of Pairs - LeetCode 2097 Solution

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

You are given a list of pairs. Each pair looks like [start, end]. Your job is to rearrange these pairs so that the end of every pair matches the start of the next pair.  

In simple words, if one pair ends with the number 5, the next pair in the new order must start with 5. You need to return any valid rearrangement. The problem guarantees that at least one valid order always exists.

This is a classic competitive programming problem that can be solved by modeling the pairs as directed edges in a graph and finding an Eulerian path.

## Constraints

- 1 <= pairs.length <= 10^5
- pairs[i].length == 2
- 0 <= start_i, end_i <= 10^9
- start_i != end_i
- No two pairs are exactly the same
- A valid arrangement of pairs is guaranteed to exist

## Intuition

When I first read the problem, I noticed that each pair forces a connection: the end of one must equal the start of the next. That felt exactly like walking along directed edges.  

If I treat every number as a node and every pair as a directed edge from start to end, then finding a valid arrangement becomes the same as finding a path that uses every edge exactly once. In graph theory this is called an Eulerian path.  

Since the problem promises that a valid arrangement exists, I knew I could safely look for that path without worrying about cases where no solution is possible.

## Approach

I model the input as a directed graph.  

First I build an adjacency list that stores all outgoing edges for every node. At the same time I calculate the difference between out-degree and in-degree for each node.  

The node that should start the path is the one whose out-degree is exactly one more than its in-degree. If every node is balanced I can start from any node that has edges.  

Next I run Hierholzer’s algorithm. I keep a stack that represents the current walk. As long as the node on top of the stack still has unused edges, I take one edge, push the destination onto the stack, and continue. When a node has no more unused edges left, I pop it and record it.  

Because I only record a node after all its edges are used, the final list of nodes is the Eulerian path in reverse order. I reverse that list and then convert consecutive nodes back into pairs. That gives me a valid arrangement.

## Data Structures Used

- Adjacency list (hash map of vectors / lists / slices): Stores the directed edges. Chosen because we need fast access to the remaining outgoing edges of any node and we must remove edges as we use them.
- Degree map (hash map of integers): Tracks out-degree minus in-degree for every node so we can quickly find the correct starting node.
- Stack: Used by Hierholzer’s algorithm to keep track of the current path while exploring edges.
- Result list / vector: Holds the final sequence of pairs after the node path is converted back to edges.

## Operations & Behavior Summary

1. Build the graph and compute degree differences in one pass over the pairs.
2. Scan the degree map to locate the proper starting node (the node with degree difference +1).
3. Perform a depth-first style walk with a stack:
   - While the top node still has unused edges, take one edge and push the destination.
   - When a node has no edges left, pop it and add it to the path.
4. Reverse the collected path so the nodes appear in the correct order.
5. Walk through consecutive nodes and turn each pair of consecutive nodes into an edge.
6. Return the list of edges.

## Complexity

| Complexity       | Value | Explanation |
|------------------|-------|-------------|
| Time Complexity  | O(n)  | n is the number of pairs. Building the graph, running Hierholzer’s algorithm, and converting the path back to pairs each take linear time because every edge is processed a constant number of times. |
| Space Complexity | O(n)  | The adjacency lists store exactly n edges. The degree map, stack, and result list never hold more than O(n) entries. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    vector<vector<int>> validArrangement(vector<vector<int>>& pairs) {
        unordered_map<int, vector<int>> graph;
        unordered_map<int, int> degree;
        for (auto& p : pairs) {
            graph[p[0]].push_back(p[1]);
            degree[p[0]]++;
            degree[p[1]]--;
        }
        int start = pairs[0][0];
        for (auto& [node, d] : degree) {
            if (d == 1) {
                start = node;
                break;
            }
        }
        vector<int> path;
        stack<int> st;
        st.push(start);
        while (!st.empty()) {
            int u = st.top();
            if (!graph[u].empty()) {
                int v = graph[u].back();
                graph[u].pop_back();
                st.push(v);
            } else {
                path.push_back(u);
                st.pop();
            }
        }
        reverse(path.begin(), path.end());
        vector<vector<int>> res;
        for (int i = 0; i + 1 < (int)path.size(); i++) {
            res.push_back({path[i], path[i + 1]});
        }
        return res;
    }
};
```

### Java
```java
class Solution {
    public int[][] validArrangement(int[][] pairs) {
        Map<Integer, List<Integer>> graph = new HashMap<>();
        Map<Integer, Integer> degree = new HashMap<>();
        for (int[] p : pairs) {
            graph.computeIfAbsent(p[0], k -> new ArrayList<>()).add(p[1]);
            degree.put(p[0], degree.getOrDefault(p[0], 0) + 1);
            degree.put(p[1], degree.getOrDefault(p[1], 0) - 1);
        }
        int start = pairs[0][0];
        for (Map.Entry<Integer, Integer> e : degree.entrySet()) {
            if (e.getValue() == 1) {
                start = e.getKey();
                break;
            }
        }
        List<Integer> path = new ArrayList<>();
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(start);
        while (!stack.isEmpty()) {
            int u = stack.peek();
            List<Integer> edges = graph.getOrDefault(u, new ArrayList<>());
            if (!edges.isEmpty()) {
                int v = edges.remove(edges.size() - 1);
                stack.push(v);
            } else {
                path.add(stack.pop());
            }
        }
        Collections.reverse(path);
        int[][] res = new int[path.size() - 1][2];
        for (int i = 0; i + 1 < path.size(); i++) {
            res[i][0] = path.get(i);
            res[i][1] = path.get(i + 1);
        }
        return res;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[][]} pairs
 * @return {number[][]}
 */
var validArrangement = function(pairs) {
    const graph = new Map();
    const degree = new Map();
    for (const [u, v] of pairs) {
        if (!graph.has(u)) graph.set(u, []);
        graph.get(u).push(v);
        degree.set(u, (degree.get(u) || 0) + 1);
        degree.set(v, (degree.get(v) || 0) - 1);
    }
    let start = pairs[0][0];
    for (const [node, d] of degree) {
        if (d === 1) {
            start = node;
            break;
        }
    }
    const path = [];
    const stack = [start];
    while (stack.length) {
        const u = stack[stack.length - 1];
        const edges = graph.get(u) || [];
        if (edges.length) {
            const v = edges.pop();
            stack.push(v);
        } else {
            path.push(stack.pop());
        }
    }
    path.reverse();
    const res = [];
    for (let i = 0; i + 1 < path.length; i++) {
        res.push([path[i], path[i + 1]]);
    }
    return res;
};
```

### TypeScript
```typescript
function validArrangement(pairs: number[][]): number[][] {
    const graph = new Map<number, number[]>();
    const degree = new Map<number, number>();
    for (const [u, v] of pairs) {
        if (!graph.has(u)) graph.set(u, []);
        graph.get(u)!.push(v);
        degree.set(u, (degree.get(u) || 0) + 1);
        degree.set(v, (degree.get(v) || 0) - 1);
    }
    let start = pairs[0][0];
    for (const [node, d] of degree) {
        if (d === 1) {
            start = node;
            break;
        }
    }
    const path: number[] = [];
    const stack: number[] = [start];
    while (stack.length) {
        const u = stack[stack.length - 1];
        const edges = graph.get(u) || [];
        if (edges.length) {
            const v = edges.pop()!;
            stack.push(v);
        } else {
            path.push(stack.pop()!);
        }
    }
    path.reverse();
    const res: number[][] = [];
    for (let i = 0; i + 1 < path.length; i++) {
        res.push([path[i], path[i + 1]]);
    }
    return res;
};
```

### Python3
```python
class Solution:
    def validArrangement(self, pairs: list[list[int]]) -> list[list[int]]:
        graph = defaultdict(list)
        degree = defaultdict(int)
        for u, v in pairs:
            graph[u].append(v)
            degree[u] += 1
            degree[v] -= 1
        start = pairs[0][0]
        for node, d in degree.items():
            if d == 1:
                start = node
                break
        path = []
        stack = [start]
        while stack:
            u = stack[-1]
            if graph[u]:
                v = graph[u].pop()
                stack.append(v)
            else:
                path.append(stack.pop())
        path.reverse()
        return [[path[i], path[i + 1]] for i in range(len(path) - 1)]
```

### Go
```go
func validArrangement(pairs [][]int) [][]int {
    graph := make(map[int][]int)
    degree := make(map[int]int)
    for _, p := range pairs {
        graph[p[0]] = append(graph[p[0]], p[1])
        degree[p[0]]++
        degree[p[1]]--
    }
    start := pairs[0][0]
    for node, d := range degree {
        if d == 1 {
            start = node
            break
        }
    }
    path := []int{}
    stack := []int{start}
    for len(stack) > 0 {
        u := stack[len(stack)-1]
        if len(graph[u]) > 0 {
            v := graph[u][len(graph[u])-1]
            graph[u] = graph[u][:len(graph[u])-1]
            stack = append(stack, v)
        } else {
            path = append(path, u)
            stack = stack[:len(stack)-1]
        }
    }
    for i, j := 0, len(path)-1; i < j; i, j = i+1, j-1 {
        path[i], path[j] = path[j], path[i]
    }
    res := make([][]int, 0, len(path)-1)
    for i := 0; i+1 < len(path); i++ {
        res = append(res, []int{path[i], path[i+1]})
    }
    return res
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The logic is identical across all six languages. Only the syntax for maps, lists, and stacks changes.

I begin by creating an empty adjacency list and a degree map. For every input pair I add the destination to the source’s list of neighbors and I update the degree counters: +1 for the source and -1 for the destination. After this single pass every node knows its remaining outgoing edges and its degree imbalance.

Next I look for the starting node. I initialise it to the first number that appears in the input. Then I scan the degree map. The first node I find whose degree equals +1 becomes the new start. If no such node exists the graph is an Eulerian circuit and the original starting value is fine.

Now the main walk begins. I push the start node onto a stack. While the stack is not empty I examine the node currently on top.  

- If that node still has unused edges I remove one edge (always from the end of its list for O(1) cost) and push the destination onto the stack. This extends the current walk.  
- If the node has no edges left I pop it and append it to the path list. Because a node is only added to the path after every outgoing edge has been used, the path ends up containing the nodes of the Eulerian path in reverse order.

When the stack becomes empty I reverse the path so the nodes appear from start to finish. Finally I walk through consecutive pairs of nodes and turn each pair into a two-element result entry. That list of pairs is the answer.

All six implementations follow exactly the same sequence of decisions. The only differences are language-specific details such as how to remove the last element from a list, how to declare a hash map, or how to reverse a slice. None of those details change the underlying algorithm or its complexity.

## Examples

**Example 1**  
Input: pairs = [[5,1],[4,5],[11,9],[9,4]]  
Output: [[11,9],[9,4],[4,5],[5,1]]  

Trace:  
- Graph edges: 5→1, 4→5, 11→9, 9→4  
- Start node is 11 (out-degree 1, in-degree 0)  
- Hierholzer walk produces the node sequence 11-9-4-5-1  
- Consecutive pairs give the required arrangement.

**Example 2**  
Input: pairs = [[1,3],[3,2],[2,1]]  
Output: [[1,3],[3,2],[2,1]]  

Trace:  
- Every node is balanced, so any start works.  
- Starting at 1 yields the cycle 1-3-2-1 which uses every edge exactly once.

**Example 3**  
Input: pairs = [[1,2],[1,3],[2,1]]  
Output: [[1,2],[2,1],[1,3]]  

Trace:  
- Node 1 has out-degree 2 and in-degree 1, so it is the start.  
- The algorithm correctly produces a path that covers all three edges.

## How to Use / Run Locally

**C++**  
1. Copy the C++ code into a file named `solution.cpp`.  
2. Compile: `g++ -std=c++17 solution.cpp -o solution`  
3. Run: `./solution`  
   (You will need to add a small main function that reads input and prints the result if you want to test interactively.)

**Java**  
1. Save the code as `Solution.java`.  
2. Compile: `javac Solution.java`  
3. Run: `java Solution`

**JavaScript**  
1. Save the code as `solution.js`.  
2. Run with Node: `node solution.js`

**TypeScript**  
1. Save the code as `solution.ts`.  
2. Compile: `tsc solution.ts`  
3. Run the generated JavaScript: `node solution.js`

**Python3**  
1. Save the code as `solution.py`.  
2. Run: `python3 solution.py`

**Go**  
1. Save the code as `solution.go`.  
2. Run: `go run solution.go`

In every language you can wrap the function with a simple main / driver that hard-codes one of the example inputs and prints the returned arrangement so you can verify correctness quickly.

## Notes & Optimizations

- Because the problem guarantees a valid arrangement, we never need to check whether an Eulerian path exists. This removes several edge-case branches and keeps the code short.
- Using a vector / list and always removing from the back makes every edge deletion O(1). Switching to a multiset or a queue would only add unnecessary log factors.
- The numbers can be as large as 10^9, so hash maps are required. Ordinary arrays are impossible.
- An alternative recursive implementation of Hierholzer’s algorithm also works, but the iterative stack version is safer for the large constraint of 10^5 edges (no risk of stack overflow).
- The order of edges in the adjacency list does not matter; any valid Eulerian path is accepted by the judge.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
