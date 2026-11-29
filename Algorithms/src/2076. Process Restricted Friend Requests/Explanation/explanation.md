# Process Restricted Friend Requests – LeetCode 2076 Solution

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

You are given n people labeled from 0 to n-1. Some pairs of people are not allowed to become friends, either directly or through a chain of other friendships. These forbidden pairs are given in a list called restrictions.

You also receive a sequence of friend requests. Each request asks two people to become friends. You must process the requests in the order they arrive. A request is successful only if accepting it does not make any restricted pair end up in the same friend group. If the two people are already friends, the request is still counted as successful.

Your task is to return a boolean array that tells, for every request, whether it was accepted or rejected.

This is a classic connectivity problem that appears frequently in competitive programming and online assessments involving dynamic friendships with constraints.

## Constraints

- 2 <= n <= 1000
- 0 <= restrictions.length <= 1000
- restrictions[i].length == 2
- 0 <= xi, yi <= n - 1
- xi != yi
- 1 <= requests.length <= 1000
- requests[j].length == 2
- 0 <= uj, vj <= n - 1
- uj != vj

## Intuition

The friendships form growing groups of people who are connected. The restrictions simply say that certain pairs must never share the same group.

The natural way to track groups that merge over time is Union-Find (also called Disjoint Set Union). With Union-Find I can quickly answer whether two people already belong to the same group and I can merge groups when a request is safe.

Before merging two people I only need to check whether that merge would put any restricted pair into the same group. If it would, I reject the request. Otherwise I accept it and perform the merge.

## Approach

I create a Union-Find structure for the n people.

For each friend request I do the following:

1. Find the current group leaders of the two people.
2. If they already have the same leader, the request is accepted immediately.
3. Otherwise I examine every restriction. For each restricted pair I look at their current leaders. If one leader matches the first person and the other matches the second person, the request would violate that restriction.
4. If any restriction would be broken I reject the request and leave the groups unchanged.
5. If no restriction is threatened I merge the two groups and accept the request.

I collect the true/false results for every request and return them.

This approach stays efficient because both the number of requests and the number of restrictions are at most 1000.

## Data Structures Used

- Parent array: stores the representative (leader) of each person’s group.
- Rank array: helps keep the trees balanced when two groups are joined, so find operations stay fast.
- Union-Find with path compression and union by rank: gives nearly constant-time find and union operations.

These structures are chosen because the problem is fundamentally about dynamic connectivity under constraints.

## Operations & Behavior Summary

- Initialize every person as their own group.
- For each request:
  - Locate the current leaders of the two people.
  - If leaders are identical, accept the request.
  - Otherwise scan all restrictions and test whether the two leaders would connect any forbidden pair.
  - Accept and merge only when the test passes.
- Return the list of acceptance results.

## Complexity

| Complexity       | Value                  | Explanation |
|------------------|------------------------|-------------|
| Time Complexity  | O(R · K · α(n))       | R = number of requests, K = number of restrictions, α(n) is the inverse Ackermann function from Union-Find. With the given limits the total work stays well under 10 million operations. |
| Space Complexity | O(n)                   | Only the parent and rank arrays of size n are needed. |

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    vector<bool> friendRequests(int n, vector<vector<int>>& restrictions, vector<vector<int>>& requests) {
        vector<int> parent(n), rank(n, 0);
        for (int i = 0; i < n; ++i) parent[i] = i;
        auto find = [&](int x) {
            while (parent[x] != x) {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x;
        };
        auto unite = [&](int a, int b) {
            a = find(a); b = find(b);
            if (a == b) return;
            if (rank[a] < rank[b]) swap(a, b);
            parent[b] = a;
            if (rank[a] == rank[b]) ++rank[a];
        };
        vector<bool> ans;
        for (auto& req : requests) {
            int u = req[0], v = req[1];
            int pu = find(u), pv = find(v);
            if (pu == pv) {
                ans.push_back(true);
                continue;
            }
            bool ok = true;
            for (auto& r : restrictions) {
                int x = find(r[0]), y = find(r[1]);
                if ((x == pu && y == pv) || (x == pv && y == pu)) {
                    ok = false;
                    break;
                }
            }
            if (ok) {
                unite(u, v);
                ans.push_back(true);
            } else {
                ans.push_back(false);
            }
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public boolean[] friendRequests(int n, int[][] restrictions, int[][] requests) {
        int[] parent = new int[n];
        int[] rank = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        boolean[] ans = new boolean[requests.length];
        for (int i = 0; i < requests.length; i++) {
            int u = requests[i][0], v = requests[i][1];
            int pu = find(parent, u), pv = find(parent, v);
            if (pu == pv) {
                ans[i] = true;
                continue;
            }
            boolean ok = true;
            for (int[] r : restrictions) {
                int x = find(parent, r[0]), y = find(parent, r[1]);
                if ((x == pu && y == pv) || (x == pv && y == pu)) {
                    ok = false;
                    break;
                }
            }
            if (ok) {
                unite(parent, rank, u, v);
                ans[i] = true;
            } else {
                ans[i] = false;
            }
        }
        return ans;
    }
    private int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
    private void unite(int[] parent, int[] rank, int a, int b) {
        a = find(parent, a); b = find(parent, b);
        if (a == b) return;
        if (rank[a] < rank[b]) {
            int t = a; a = b; b = t;
        }
        parent[b] = a;
        if (rank[a] == rank[b]) rank[a]++;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[][]} requests
 * @return {boolean[]}
 */
var friendRequests = function(n, restrictions, requests) {
    const parent = Array.from({length: n}, (_, i) => i);
    const rank = new Array(n).fill(0);
    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    const unite = (a, b) => {
        a = find(a); b = find(b);
        if (a === b) return;
        if (rank[a] < rank[b]) [a, b] = [b, a];
        parent[b] = a;
        if (rank[a] === rank[b]) rank[a]++;
    };
    const ans = [];
    for (const [u, v] of requests) {
        const pu = find(u), pv = find(v);
        if (pu === pv) {
            ans.push(true);
            continue;
        }
        let ok = true;
        for (const [x, y] of restrictions) {
            const fx = find(x), fy = find(y);
            if ((fx === pu && fy === pv) || (fx === pv && fy === pu)) {
                ok = false;
                break;
            }
        }
        if (ok) {
            unite(u, v);
            ans.push(true);
        } else {
            ans.push(false);
        }
    }
    return ans;
};
```

### TypeScript
```typescript
function friendRequests(n: number, restrictions: number[][], requests: number[][]): boolean[] {
    const parent: number[] = Array.from({length: n}, (_, i) => i);
    const rank: number[] = new Array(n).fill(0);
    const find = (x: number): number => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    const unite = (a: number, b: number): void => {
        a = find(a); b = find(b);
        if (a === b) return;
        if (rank[a] < rank[b]) [a, b] = [b, a];
        parent[b] = a;
        if (rank[a] === rank[b]) rank[a]++;
    };
    const ans: boolean[] = [];
    for (const [u, v] of requests) {
        const pu = find(u), pv = find(v);
        if (pu === pv) {
            ans.push(true);
            continue;
        }
        let ok = true;
        for (const [x, y] of restrictions) {
            const fx = find(x), fy = find(y);
            if ((fx === pu && fy === pv) || (fx === pv && fy === pu)) {
                ok = false;
                break;
            }
        }
        if (ok) {
            unite(u, v);
            ans.push(true);
        } else {
            ans.push(false);
        }
    }
    return ans;
};
```

### Python3
```python
class Solution:
    def friendRequests(self, n: int, restrictions: list[list[int]], requests: list[list[int]]) -> list[bool]:
        parent = list(range(n))
        rank = [0] * n
        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x
        def unite(a, b):
            a, b = find(a), find(b)
            if a == b:
                return
            if rank[a] < rank[b]:
                a, b = b, a
            parent[b] = a
            if rank[a] == rank[b]:
                rank[a] += 1
        ans = []
        for u, v in requests:
            pu, pv = find(u), find(v)
            if pu == pv:
                ans.append(True)
                continue
            ok = True
            for x, y in restrictions:
                fx, fy = find(x), find(y)
                if (fx == pu and fy == pv) or (fx == pv and fy == pu):
                    ok = False
                    break
            if ok:
                unite(u, v)
                ans.append(True)
            else:
                ans.append(False)
        return ans
```

### Go
```go
func friendRequests(n int, restrictions [][]int, requests [][]int) []bool {
    parent := make([]int, n)
    rank := make([]int, n)
    for i := range parent {
        parent[i] = i
    }
    find := func(x int) int {
        for parent[x] != x {
            parent[x] = parent[parent[x]]
            x = parent[x]
        }
        return x
    }
    unite := func(a, b int) {
        a, b = find(a), find(b)
        if a == b {
            return
        }
        if rank[a] < rank[b] {
            a, b = b, a
        }
        parent[b] = a
        if rank[a] == rank[b] {
            rank[a]++
        }
    }
    ans := make([]bool, 0, len(requests))
    for _, req := range requests {
        u, v := req[0], req[1]
        pu, pv := find(u), find(v)
        if pu == pv {
            ans = append(ans, true)
            continue
        }
        ok := true
        for _, r := range restrictions {
            x, y := find(r[0]), find(r[1])
            if (x == pu && y == pv) || (x == pv && y == pu) {
                ok = false
                break
            }
        }
        if ok {
            unite(u, v)
            ans = append(ans, true)
        } else {
            ans = append(ans, false)
        }
    }
    return ans
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

All six implementations follow the same logic. The only differences are language syntax and minor details of array handling.

I begin by creating a parent array of size n where parent[i] = i, so every person starts alone. A rank array of zeros is also created to guide balanced merges.

The find function repeatedly follows parent pointers until it reaches a node that points to itself. Along the way it applies path compression by pointing each visited node directly to its grandparent. This flattens the structure so later finds become almost instant.

The unite function first finds the true leaders of the two people. If they are already the same, nothing happens. Otherwise the leader with smaller rank is attached under the leader with larger rank. When ranks are equal the new root’s rank is increased by one. This keeps the trees shallow.

When a request arrives I obtain the current leaders of both people. Matching leaders mean they are already connected, so the answer is true.

If the leaders differ I loop through every restriction. For each restricted pair I find their leaders. If those two leaders are exactly the pair of leaders I am about to merge, the request would create a forbidden connection and must be rejected.

Only when every restriction is safe do I call unite and record true. Otherwise I record false and leave the groups untouched.

Because the same sequence of operations is performed in every language, the behavior and results are identical across C++, Java, JavaScript, TypeScript, Python3 and Go.

## Examples

**Example 1**

Input: n = 3, restrictions = [[0,1]], requests = [[0,2],[2,1]]  
Output: [true, false]

- Request (0,2): no restriction is broken, so they become friends.  
- Request (2,1): accepting it would connect 0 and 1 through 2, which is forbidden, so it is rejected.

**Example 2**

Input: n = 3, restrictions = [[0,1]], requests = [[1,2],[0,2]]  
Output: [true, false]

- Request (1,2) is safe and accepted.  
- Request (0,2) would link 0 and 1, so it is rejected.

**Example 3**

Input: n = 5, restrictions = [[0,1],[1,2],[2,3]], requests = [[0,4],[1,2],[3,1],[3,4]]  
Output: [true, false, true, false]

- (0,4) is accepted.  
- (1,2) is directly restricted and rejected.  
- (3,1) is accepted.  
- (3,4) would connect 0 and 1 through the existing path, so it is rejected.

## How to Use / Run Locally

1. Copy the code for the language you want into a file (Solution.cpp, Solution.java, etc.).
2. For C++:  
   g++ -std=c++17 Solution.cpp -o solution && ./solution
3. For Java:  
   javac Solution.java && java Solution
4. For JavaScript:  
   node solution.js
5. For TypeScript:  
   tsc solution.ts && node solution.js
6. For Python3:  
   python3 solution.py
7. For Go:  
   go run solution.go

You will need to add a small main function or test harness that reads the sample inputs and prints the returned boolean array. The core friendRequests function is ready to use as-is.

## Notes & Optimizations

- The algorithm already runs in near-linear time relative to the constraints, so further asymptotic improvement is unnecessary.
- Path compression combined with union by rank guarantees that α(n) stays below 5 for all practical n.
- An alternative would be to rebuild the full graph after every request, but that would be slower and use more memory.
- Edge case: when the two people in a request are already friends the answer is always true, even if a restriction exists between them (the restriction is already satisfied or already violated earlier).
- Another edge case: empty restrictions list means every request is accepted.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
