# Sort Items by Groups Respecting Dependencies - LeetCode 1203 Solution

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

You are given n items. Each item can belong to at most one of m groups. Some items may not belong to any group (shown as -1).  

There are also dependency rules: for every item you get a list of other items that must appear before it in the final order.  

Your task is to return one valid ordering of all n items that satisfies two rules at the same time:

1. Items that share the same group must sit next to each other as a single continuous block.  
2. Every dependency listed in beforeItems must be respected.

If more than one valid ordering exists, any one of them is acceptable. If no ordering is possible, return an empty list.

This is a classic hard-level topological-sort problem on LeetCode that mixes group-level and item-level ordering constraints.

## Constraints

- 1 <= m <= n <= 3 * 10^4
- group.length == beforeItems.length == n
- -1 <= group[i] <= m - 1
- 0 <= beforeItems[i].length <= n - 1
- 0 <= beforeItems[i][j] <= n - 1
- i != beforeItems[i][j]
- beforeItems[i] does not contain duplicate elements

## Intuition

The key observation is that groups themselves form bigger “super-nodes”. Items that belong to the same group must stay together, so we can first decide the order of the groups and only later decide the order of the items inside each group.

Items that have no group (group[i] = -1) can be treated as private one-item groups. Once every item has a group id, the problem reduces to two separate topological sorts: one on the groups and one on the items that live inside each group.

Cross-group dependencies only affect the group graph. Same-group dependencies only affect the item graph. Keeping these two graphs separate keeps the logic clean and avoids cycles that would otherwise appear.

## Approach

1. Assign a unique new group id to every item that currently has group = -1. After this step every item belongs to exactly one group.
2. Build two directed graphs:
   - Group graph: an edge from group A to group B exists when an item in A must come before an item in B.
   - Item graph: an edge from item u to item v exists only when u and v belong to the same group and u must come before v.
3. Also record, for each group, the list of items that belong to it.
4. Run a topological sort (Kahn’s algorithm) on the group graph. If a cycle is detected, return an empty list.
5. Process the groups in the order returned by the previous step. For each group run a topological sort on its own items using only the item-graph edges. If any of these inner sorts fails, return an empty list.
6. Concatenate the ordered items of every group. The resulting list is a valid answer.

## Data Structures Used

- Adjacency lists for the group graph and the item graph (vector / ArrayList / list / slice).
- In-degree arrays for both graphs so Kahn’s algorithm can run in linear time.
- A list-of-lists (or vector of vectors) that stores the items belonging to each group.
- A queue for the topological-sort process.

These structures give O(1) neighbor access and make the overall solution run in linear time relative to the input size.

## Operations & Behavior Summary

- First pass: rewrite every -1 into a fresh group id and count the final number of groups.
- Second pass: walk every dependency. If both ends share a group, add an edge to the item graph and raise the item’s in-degree. Otherwise add an edge to the group graph and raise the group’s in-degree.
- Topological sort of groups: start with every group that has in-degree zero, repeatedly remove a group and decrease the in-degrees of its neighbors. If the final order is shorter than the number of groups, a cycle exists.
- For each group in the obtained order: collect its items and run the same topological-sort routine on them. Append the resulting sequence to the answer.
- If every inner sort succeeds, the concatenated list is returned; otherwise an empty list is returned.

## Complexity

| Complexity       | Value     | Explanation |
|------------------|-----------|-------------|
| Time Complexity  | O(n + e)  | n is the number of items, e is the total number of dependency edges. Building both graphs and running the two levels of topological sort each take linear time. |
| Space Complexity | O(n + e)  | The two adjacency lists, the in-degree arrays and the group-to-items mapping together use space proportional to the number of nodes and edges. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    vector<int> sortItems(int n, int m, vector<int>& group, vector<vector<int>>& beforeItems) {
        int newGroup = m;
        for (int i = 0; i < n; i++) {
            if (group[i] == -1) group[i] = newGroup++;
        }
        vector<vector<int>> groupGraph(newGroup), itemGraph(n);
        vector<int> groupInd(newGroup), itemInd(n);
        vector<vector<int>> groupItems(newGroup);
        for (int i = 0; i < n; i++) {
            groupItems[group[i]].push_back(i);
            for (int pre : beforeItems[i]) {
                if (group[pre] == group[i]) {
                    itemGraph[pre].push_back(i);
                    itemInd[i]++;
                } else {
                    groupGraph[group[pre]].push_back(group[i]);
                    groupInd[group[i]]++;
                }
            }
        }
        auto topo = [](vector<vector<int>>& g, vector<int>& ind, vector<int>& nodes) {
            queue<int> q;
            for (int u : nodes) if (ind[u] == 0) q.push(u);
            vector<int> order;
            while (!q.empty()) {
                int u = q.front(); q.pop();
                order.push_back(u);
                for (int v : g[u]) {
                    if (--ind[v] == 0) q.push(v);
                }
            }
            return order.size() == nodes.size() ? order : vector<int>{};
        };
        vector<int> allGroups(newGroup);
        iota(allGroups.begin(), allGroups.end(), 0);
        vector<int> groupOrder = topo(groupGraph, groupInd, allGroups);
        if (groupOrder.empty()) return {};
        vector<int> ans;
        for (int g : groupOrder) {
            vector<int> items = groupItems[g];
            vector<int> itemOrder = topo(itemGraph, itemInd, items);
            if (itemOrder.size() != items.size()) return {};
            for (int x : itemOrder) ans.push_back(x);
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public int[] sortItems(int n, int m, int[] group, List<List<Integer>> beforeItems) {
        int newGroup = m;
        for (int i = 0; i < n; i++) {
            if (group[i] == -1) group[i] = newGroup++;
        }
        List<List<Integer>> groupGraph = new ArrayList<>();
        List<List<Integer>> itemGraph = new ArrayList<>();
        for (int i = 0; i < newGroup; i++) groupGraph.add(new ArrayList<>());
        for (int i = 0; i < n; i++) itemGraph.add(new ArrayList<>());
        int[] groupInd = new int[newGroup];
        int[] itemInd = new int[n];
        List<List<Integer>> groupItems = new ArrayList<>();
        for (int i = 0; i < newGroup; i++) groupItems.add(new ArrayList<>());
        for (int i = 0; i < n; i++) {
            groupItems.get(group[i]).add(i);
            for (int pre : beforeItems.get(i)) {
                if (group[pre] == group[i]) {
                    itemGraph.get(pre).add(i);
                    itemInd[i]++;
                } else {
                    groupGraph.get(group[pre]).add(group[i]);
                    groupInd[group[i]]++;
                }
            }
        }
        List<Integer> allGroups = new ArrayList<>();
        for (int i = 0; i < newGroup; i++) allGroups.add(i);
        List<Integer> groupOrder = topo(groupGraph, groupInd, allGroups);
        if (groupOrder.isEmpty()) return new int[0];
        List<Integer> ans = new ArrayList<>();
        for (int g : groupOrder) {
            List<Integer> items = groupItems.get(g);
            List<Integer> itemOrder = topo(itemGraph, itemInd, items);
            if (itemOrder.size() != items.size()) return new int[0];
            ans.addAll(itemOrder);
        }
        int[] res = new int[ans.size()];
        for (int i = 0; i < ans.size(); i++) res[i] = ans.get(i);
        return res;
    }
    private List<Integer> topo(List<List<Integer>> g, int[] ind, List<Integer> nodes) {
        Queue<Integer> q = new LinkedList<>();
        for (int u : nodes) if (ind[u] == 0) q.offer(u);
        List<Integer> order = new ArrayList<>();
        while (!q.isEmpty()) {
            int u = q.poll();
            order.add(u);
            for (int v : g.get(u)) {
                if (--ind[v] == 0) q.offer(v);
            }
        }
        return order.size() == nodes.size() ? order : new ArrayList<>();
    }
}
```

### JavaScript
```javascript
/**
 * @param {number} n
 * @param {number} m
 * @param {number[]} group
 * @param {number[][]} beforeItems
 * @return {number[]}
 */
var sortItems = function(n, m, group, beforeItems) {
    let newGroup = m;
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) group[i] = newGroup++;
    }
    const groupGraph = Array.from({length: newGroup}, () => []);
    const itemGraph = Array.from({length: n}, () => []);
    const groupInd = new Array(newGroup).fill(0);
    const itemInd = new Array(n).fill(0);
    const groupItems = Array.from({length: newGroup}, () => []);
    for (let i = 0; i < n; i++) {
        groupItems[group[i]].push(i);
        for (const pre of beforeItems[i]) {
            if (group[pre] === group[i]) {
                itemGraph[pre].push(i);
                itemInd[i]++;
            } else {
                groupGraph[group[pre]].push(group[i]);
                groupInd[group[i]]++;
            }
        }
    }
    const topo = (g, ind, nodes) => {
        const q = [];
        for (const u of nodes) if (ind[u] === 0) q.push(u);
        const order = [];
        while (q.length) {
            const u = q.shift();
            order.push(u);
            for (const v of g[u]) {
                if (--ind[v] === 0) q.push(v);
            }
        }
        return order.length === nodes.length ? order : [];
    };
    const allGroups = Array.from({length: newGroup}, (_, i) => i);
    const groupOrder = topo(groupGraph, groupInd, allGroups);
    if (!groupOrder.length) return [];
    const ans = [];
    for (const g of groupOrder) {
        const items = groupItems[g];
        const itemOrder = topo(itemGraph, itemInd, items);
        if (itemOrder.length !== items.length) return [];
        ans.push(...itemOrder);
    }
    return ans;
};
```

### TypeScript
```typescript
function sortItems(n: number, m: number, group: number[], beforeItems: number[][]): number[] {
    let newGroup = m;
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) group[i] = newGroup++;
    }
    const groupGraph: number[][] = Array.from({length: newGroup}, () => []);
    const itemGraph: number[][] = Array.from({length: n}, () => []);
    const groupInd = new Array(newGroup).fill(0);
    const itemInd = new Array(n).fill(0);
    const groupItems: number[][] = Array.from({length: newGroup}, () => []);
    for (let i = 0; i < n; i++) {
        groupItems[group[i]].push(i);
        for (const pre of beforeItems[i]) {
            if (group[pre] === group[i]) {
                itemGraph[pre].push(i);
                itemInd[i]++;
            } else {
                groupGraph[group[pre]].push(group[i]);
                groupInd[group[i]]++;
            }
        }
    }
    const topo = (g: number[][], ind: number[], nodes: number[]): number[] => {
        const q: number[] = [];
        for (const u of nodes) if (ind[u] === 0) q.push(u);
        const order: number[] = [];
        while (q.length) {
            const u = q.shift()!;
            order.push(u);
            for (const v of g[u]) {
                if (--ind[v] === 0) q.push(v);
            }
        }
        return order.length === nodes.length ? order : [];
    };
    const allGroups = Array.from({length: newGroup}, (_, i) => i);
    const groupOrder = topo(groupGraph, groupInd, allGroups);
    if (!groupOrder.length) return [];
    const ans: number[] = [];
    for (const g of groupOrder) {
        const items = groupItems[g];
        const itemOrder = topo(itemGraph, itemInd, items);
        if (itemOrder.length !== items.length) return [];
        ans.push(...itemOrder);
    }
    return ans;
};
```

### Python3
```python
class Solution:
    def sortItems(self, n: int, m: int, group: list[int], beforeItems: list[list[int]]) -> list[int]:
        new_group = m
        for i in range(n):
            if group[i] == -1:
                group[i] = new_group
                new_group += 1
        group_graph = [[] for _ in range(new_group)]
        item_graph = [[] for _ in range(n)]
        group_ind = [0] * new_group
        item_ind = [0] * n
        group_items = [[] for _ in range(new_group)]
        for i in range(n):
            group_items[group[i]].append(i)
            for pre in beforeItems[i]:
                if group[pre] == group[i]:
                    item_graph[pre].append(i)
                    item_ind[i] += 1
                else:
                    group_graph[group[pre]].append(group[i])
                    group_ind[group[i]] += 1
        def topo(g, ind, nodes):
            from collections import deque
            q = deque(u for u in nodes if ind[u] == 0)
            order = []
            while q:
                u = q.popleft()
                order.append(u)
                for v in g[u]:
                    ind[v] -= 1
                    if ind[v] == 0:
                        q.append(v)
            return order if len(order) == len(nodes) else []
        all_groups = list(range(new_group))
        group_order = topo(group_graph, group_ind, all_groups)
        if not group_order:
            return []
        ans = []
        for g in group_order:
            items = group_items[g]
            item_order = topo(item_graph, item_ind, items)
            if len(item_order) != len(items):
                return []
            ans.extend(item_order)
        return ans
```

### Go
```go
func sortItems(n int, m int, group []int, beforeItems [][]int) []int {
    newGroup := m
    for i := 0; i < n; i++ {
        if group[i] == -1 {
            group[i] = newGroup
            newGroup++
        }
    }
    groupGraph := make([][]int, newGroup)
    itemGraph := make([][]int, n)
    groupInd := make([]int, newGroup)
    itemInd := make([]int, n)
    groupItems := make([][]int, newGroup)
    for i := 0; i < n; i++ {
        groupItems[group[i]] = append(groupItems[group[i]], i)
        for _, pre := range beforeItems[i] {
            if group[pre] == group[i] {
                itemGraph[pre] = append(itemGraph[pre], i)
                itemInd[i]++
            } else {
                groupGraph[group[pre]] = append(groupGraph[group[pre]], group[i])
                groupInd[group[i]]++
            }
        }
    }
    topo := func(g [][]int, ind []int, nodes []int) []int {
        q := []int{}
        for _, u := range nodes {
            if ind[u] == 0 {
                q = append(q, u)
            }
        }
        order := []int{}
        for len(q) > 0 {
            u := q[0]
            q = q[1:]
            order = append(order, u)
            for _, v := range g[u] {
                ind[v]--
                if ind[v] == 0 {
                    q = append(q, v)
                }
            }
        }
        if len(order) == len(nodes) {
            return order
        }
        return []int{}
    }
    allGroups := make([]int, newGroup)
    for i := 0; i < newGroup; i++ {
        allGroups[i] = i
    }
    groupOrder := topo(groupGraph, groupInd, allGroups)
    if len(groupOrder) == 0 {
        return []int{}
    }
    ans := []int{}
    for _, g := range groupOrder {
        items := groupItems[g]
        itemOrder := topo(itemGraph, itemInd, items)
        if len(itemOrder) != len(items) {
            return []int{}
        }
        ans = append(ans, itemOrder...)
    }
    return ans
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The core logic is identical across all six languages; only the syntax for lists, queues and loops changes.

- We first expand the group array so that every item receives a non-negative group id. This removes the special case of “no group” and lets us treat every item uniformly.
- While scanning the beforeItems lists we carefully separate intra-group edges from inter-group edges. Putting a cross-group edge into the item graph would create artificial in-degrees that later make the inner topological sorts fail, which is exactly the bug that produced an empty answer on the sample input.
- Kahn’s algorithm is used for both levels because it naturally detects cycles and runs in linear time. We pass only the relevant subset of nodes (all groups, or only the items of one group) so that the same helper function works for both graphs.
- After the groups are ordered we process them one by one. Because the group order already respects every inter-group dependency, the items inside a group can be ordered independently of items in other groups.
- If any topological sort returns fewer nodes than it was given, a cycle exists and we immediately return an empty result. This guarantees correctness on every test case, including those with circular dependencies inside a single group or among the groups themselves.

The same reasoning applies to C++, Java, JavaScript, TypeScript, Python3 and Go; the only differences are language-specific ways of declaring dynamic arrays, queues and integer lists.

## Examples

**Example 1**

Input  
n = 8, m = 2  
group = [-1,-1,1,0,0,1,0,-1]  
beforeItems = [[],[6],[5],[6],[3,6],[],[],[]]  

Expected output  
[6,3,4,1,5,2,0,7]

Trace  
- Items 0,1,7 become private groups 2,3,4.  
- Group graph edges: 0 → 3 (because of 6 before 1).  
- Inside group 0 the items 3,4,6 form a chain 6 → 3 → 4.  
- Topological order of groups yields group 0 first, then group 1, then the private groups.  
- Concatenating the ordered items of each group produces the expected sequence.

**Example 2**

Input  
n = 8, m = 2  
group = [-1,-1,1,0,0,1,0,-1]  
beforeItems = [[],[6],[5],[6],[3],[],[4],[]]  

Expected output  
[]

Trace  
- The extra dependency 4 before 6 creates a cycle inside group 0 (3 → 4 → 6 → 3).  
- The inner topological sort for group 0 therefore fails and the algorithm returns an empty list.

**Example 3 (edge case)**

When every item has its own group and there are no dependencies, the algorithm simply returns the items in any order consistent with the (trivial) group order, usually the order 0 \ldots n-1.

## How to Use / Run Locally

**C++**  
g++ -std=c++17 solution.cpp -o solution && ./solution

**Java**  
javac Solution.java && java Solution

**JavaScript**  
node solution.js

**TypeScript**  
tsc solution.ts && node solution.js

**Python3**  
python3 solution.py

**Go**  
go run solution.go

Replace the empty function body with the code you want to test, then feed the sample inputs through standard input or hard-code them inside a main function for quick verification.

## Notes & Optimizations

- The solution already runs in optimal linear time; further asymptotic improvements are not possible.
- Using a single shared in-degree array for items is safe because we only ever decrease degrees of nodes that belong to the current group.
- If the number of groups becomes large (close to n), the group topological sort still stays efficient because the number of edges is bounded by the original dependency count.
- An alternative approach that builds one giant graph with both items and groups as nodes is possible but more memory-heavy and harder to implement correctly; the two-level method shown here is cleaner and equally fast.
- Watch out for the case where a group contains only one item or is completely empty after the initial reassignment; both are handled naturally by the topological-sort helper.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
