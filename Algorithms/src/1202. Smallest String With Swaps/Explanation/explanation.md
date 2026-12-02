# Smallest String With Swaps - LeetCode 1202 Solution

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

You are given a string `s` and a list of pairs. Each pair tells you two positions in the string that you are allowed to swap any number of times.

Your task is to return the lexicographically smallest string you can create by performing these swaps.

In simple words: you can freely rearrange the characters among any group of positions that are connected through the given pairs. The goal is to make the final string as small as possible when compared dictionary-style.

This is a classic LeetCode medium problem that combines graph thinking with string manipulation. It appears under topics like Union-Find, Depth-First Search, and Sorting.

## Constraints

- 1 <= s.length <= 10^5
- 0 <= pairs.length <= 10^5
- 0 <= pairs[i][0], pairs[i][1] < s.length
- s contains only lowercase English letters

These constraints mean any solution slower than roughly O(n log n) will likely time out. We need an efficient way to group positions and sort characters.

## Intuition

The first thing I noticed is that swaps can be chained. If I can swap positions 0 and 1, and also 1 and 2, then I can effectively move characters freely between 0, 1, and 2.

That means the positions form connected components. Inside each component the characters can be placed in any order I want.

To get the smallest possible string, I should always put the smallest available characters into the leftmost positions of each component.

So the plan becomes:
1. Find all groups of positions that can talk to each other.
2. Collect the characters belonging to each group.
3. Sort those characters.
4. Put them back into the sorted positions of that group.

Union-Find (also called Disjoint Set Union) is perfect for quickly finding these groups when the number of positions is large.

## Approach

I treat every index of the string as a node in a graph. Each pair becomes an undirected edge connecting two nodes.

I use Union-Find to merge all connected indices into the same component.

After processing every pair, I go through the string once. For each character I find its root (the representative of its component) and store both the character and its original index under that root.

Then, for every component I:
- Sort the list of characters in ascending order
- Sort the list of indices in ascending order
- Write the sorted characters back into the sorted indices

This guarantees that within each group the smallest letters land in the earliest positions, which is exactly what produces the lexicographically smallest result.

## Data Structures Used

- **Parent array** – Keeps track of which index belongs to which component in the Union-Find structure.
- **Rank array** – Used for union by rank so the trees stay balanced and find operations stay fast.
- **Hash maps (or dictionaries)** – One map stores the characters belonging to each root. Another map stores the indices belonging to each root. These let me collect and later rearrange the data for every connected component.
- **Mutable character array / list** – Needed because strings are usually immutable. I convert the input string into a list so I can overwrite characters in place.

These structures keep both time and space under control for the given constraints.

## Operations & Behavior Summary

1. Initialize every index as its own parent.
2. For every pair, unite the two indices so they share the same root.
3. Walk through the string. Group every character and its index under the correct root.
4. For each group:
   - Sort the characters alphabetically
   - Sort the indices in increasing order
   - Place the sorted characters into the sorted indices
5. Convert the modified character list back into a string and return it.

The algorithm never tries to swap individual pairs at runtime. It only discovers the groups and then sorts inside them.

## Complexity

| Type              | Complexity          | Explanation |
|-------------------|---------------------|-------------|
| Time Complexity   | O(n + m · α(n) + n log n) | n = length of string, m = number of pairs. Union-Find with path compression and union by rank is nearly linear. Sorting characters across all components costs at most O(n log n). |
| Space Complexity  | O(n)                | Parent and rank arrays take O(n). The maps that store characters and indices also take O(n) in total. |

α(n) is the inverse Ackermann function and is effectively constant for all practical values of n.

## Multi-language Solutions

### C++
```cpp
class Solution {
public:
    string smallestStringWithSwaps(string s, vector<vector<int>>& pairs) {
        int n = s.size();
        vector<int> parent(n), rank(n, 0);
        iota(parent.begin(), parent.end(), 0);
        function<int(int)> find = [&](int x) {
            if (parent[x] != x) parent[x] = find(parent[x]);
            return parent[x];
        };
        auto unite = [&](int x, int y) {
            int px = find(x), py = find(y);
            if (px == py) return;
            if (rank[px] < rank[py]) swap(px, py);
            parent[py] = px;
            if (rank[px] == rank[py]) rank[px]++;
        };
        for (auto& p : pairs) unite(p[0], p[1]);
        unordered_map<int, vector<char>> chars;
        unordered_map<int, vector<int>> indices;
        for (int i = 0; i < n; i++) {
            int root = find(i);
            chars[root].push_back(s[i]);
            indices[root].push_back(i);
        }
        for (auto& [root, ch] : chars) {
            sort(ch.begin(), ch.end());
            auto& idx = indices[root];
            sort(idx.begin(), idx.end());
            for (int i = 0; i < ch.size(); i++) s[idx[i]] = ch[i];
        }
        return s;
    }
};
```

### Java
```java
class Solution {
    public String smallestStringWithSwaps(String s, List<List<Integer>> pairs) {
        int n = s.length();
        int[] parent = new int[n];
        int[] rank = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        for (List<Integer> p : pairs) {
            union(parent, rank, p.get(0), p.get(1));
        }
        Map<Integer, List<Character>> chars = new HashMap<>();
        Map<Integer, List<Integer>> indices = new HashMap<>();
        for (int i = 0; i < n; i++) {
            int root = find(parent, i);
            chars.computeIfAbsent(root, k -> new ArrayList<>()).add(s.charAt(i));
            indices.computeIfAbsent(root, k -> new ArrayList<>()).add(i);
        }
        char[] arr = s.toCharArray();
        for (int root : chars.keySet()) {
            List<Character> ch = chars.get(root);
            List<Integer> idx = indices.get(root);
            Collections.sort(ch);
            Collections.sort(idx);
            for (int i = 0; i < ch.size(); i++) {
                arr[idx.get(i)] = ch.get(i);
            }
        }
        return new String(arr);
    }
    private int find(int[] parent, int x) {
        if (parent[x] != x) parent[x] = find(parent, parent[x]);
        return parent[x];
    }
    private void union(int[] parent, int[] rank, int x, int y) {
        int px = find(parent, x), py = find(parent, y);
        if (px == py) return;
        if (rank[px] < rank[py]) {
            parent[px] = py;
        } else if (rank[px] > rank[py]) {
            parent[py] = px;
        } else {
            parent[py] = px;
            rank[px]++;
        }
    }
}
```

### JavaScript
```javascript
/**
 * @param {string} s
 * @param {number[][]} pairs
 * @return {string}
 */
var smallestStringWithSwaps = function(s, pairs) {
    const n = s.length;
    const parent = Array.from({length: n}, (_, i) => i);
    const rank = new Array(n).fill(0);
    const find = (x) => {
        if (parent[x] !== x) parent[x] = find(parent[x]);
        return parent[x];
    };
    const unite = (x, y) => {
        let px = find(x), py = find(y);
        if (px === py) return;
        if (rank[px] < rank[py]) [px, py] = [py, px];
        parent[py] = px;
        if (rank[px] === rank[py]) rank[px]++;
    };
    for (const [a, b] of pairs) unite(a, b);
    const chars = new Map();
    const indices = new Map();
    for (let i = 0; i < n; i++) {
        const root = find(i);
        if (!chars.has(root)) {
            chars.set(root, []);
            indices.set(root, []);
        }
        chars.get(root).push(s[i]);
        indices.get(root).push(i);
    }
    const arr = s.split('');
    for (const [root, ch] of chars) {
        ch.sort();
        const idx = indices.get(root);
        idx.sort((a, b) => a - b);
        for (let i = 0; i < ch.length; i++) arr[idx[i]] = ch[i];
    }
    return arr.join('');
};
```

### TypeScript
```typescript
function smallestStringWithSwaps(s: string, pairs: number[][]): string {
    const n = s.length;
    const parent = Array.from({length: n}, (_, i) => i);
    const rank = new Array(n).fill(0);
    const find = (x: number): number => {
        if (parent[x] !== x) parent[x] = find(parent[x]);
        return parent[x];
    };
    const unite = (x: number, y: number): void => {
        let px = find(x), py = find(y);
        if (px === py) return;
        if (rank[px] < rank[py]) [px, py] = [py, px];
        parent[py] = px;
        if (rank[px] === rank[py]) rank[px]++;
    };
    for (const [a, b] of pairs) unite(a, b);
    const chars = new Map<number, string[]>();
    const indices = new Map<number, number[]>();
    for (let i = 0; i < n; i++) {
        const root = find(i);
        if (!chars.has(root)) {
            chars.set(root, []);
            indices.set(root, []);
        }
        chars.get(root)!.push(s[i]);
        indices.get(root)!.push(i);
    }
    const arr = s.split('');
    for (const [root, ch] of chars) {
        ch.sort();
        const idx = indices.get(root)!;
        idx.sort((a, b) => a - b);
        for (let i = 0; i < ch.length; i++) arr[idx[i]] = ch[i];
    }
    return arr.join('');
};
```

### Python3
```python
class Solution:
    def smallestStringWithSwaps(self, s: str, pairs: list[list[int]]) -> str:
        n = len(s)
        parent = list(range(n))
        rank = [0] * n
        def find(x):
            if parent[x] != x:
                parent[x] = find(parent[x])
            return parent[x]
        def unite(x, y):
            px, py = find(x), find(y)
            if px == py:
                return
            if rank[px] < rank[py]:
                px, py = py, px
            parent[py] = px
            if rank[px] == rank[py]:
                rank[px] += 1
        for a, b in pairs:
            unite(a, b)
        chars = {}
        indices = {}
        for i in range(n):
            root = find(i)
            if root not in chars:
                chars[root] = []
                indices[root] = []
            chars[root].append(s[i])
            indices[root].append(i)
        arr = list(s)
        for root in chars:
            ch = sorted(chars[root])
            idx = sorted(indices[root])
            for i in range(len(ch)):
                arr[idx[i]] = ch[i]
        return ''.join(arr)
```

### Go
```go
func smallestStringWithSwaps(s string, pairs [][]int) string {
    n := len(s)
    parent := make([]int, n)
    rank := make([]int, n)
    for i := range parent {
        parent[i] = i
    }
    var find func(int) int
    find = func(x int) int {
        if parent[x] != x {
            parent[x] = find(parent[x])
        }
        return parent[x]
    }
    unite := func(x, y int) {
        px, py := find(x), find(y)
        if px == py {
            return
        }
        if rank[px] < rank[py] {
            px, py = py, px
        }
        parent[py] = px
        if rank[px] == rank[py] {
            rank[px]++
        }
    }
    for _, p := range pairs {
        unite(p[0], p[1])
    }
    chars := make(map[int][]byte)
    indices := make(map[int][]int)
    for i := 0; i < n; i++ {
        root := find(i)
        chars[root] = append(chars[root], s[i])
        indices[root] = append(indices[root], i)
    }
    arr := []byte(s)
    for root, ch := range chars {
        sort.Slice(ch, func(i, j int) bool { return ch[i] < ch[j] })
        idx := indices[root]
        sort.Ints(idx)
        for i := 0; i < len(ch); i++ {
            arr[idx[i]] = ch[i]
        }
    }
    return string(arr)
}
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, TypeScript, Python3, Go)

The overall logic is identical across all six languages. Only syntax and standard library details change.

I first create a parent array of size n where parent[i] = i. I also create a rank array filled with zeros. These two arrays form the Union-Find backbone.

The find function uses path compression. When I look up any index I make it point directly to the root. This keeps later finds extremely fast.

The unite function finds the roots of the two indices. If they are already the same I do nothing. Otherwise I attach the tree with smaller rank under the tree with larger rank. When ranks are equal I increase the rank of the new root by one. This keeps the trees shallow.

After all pairs have been united, every connected component shares the same root.

I then iterate through the string. For each position I call find to get its root and I collect both the character and the index into maps keyed by that root.

Once the maps are ready I process each root independently. I sort the character list and the index list. Then I write the sorted characters into the sorted positions of a mutable version of the original string.

Finally I convert that mutable structure back into a normal string and return it.

Edge cases are handled naturally:
- If there are no pairs, every character stays in its original place.
- If the entire string is one big component, the result is simply the fully sorted string.
- Duplicate pairs or self-pairs do not break the Union-Find logic.

The same sequence of steps appears in C++, Java, JavaScript, TypeScript, Python, and Go. Only the way maps, lists, and sorting are written differs.

## Examples

**Example 1**

Input: s = "dcab", pairs = [[0,3],[1,2]]

- Indices 0 and 3 form one component: characters 'd' and 'b'
- Indices 1 and 2 form another component: characters 'c' and 'a'
- Sorted characters for first component: 'b','d' → placed at positions 0 and 3
- Sorted characters for second component: 'a','c' → placed at positions 1 and 2
- Result: "bacd"

**Example 2**

Input: s = "dcab", pairs = [[0,3],[1,2],[0,2]]

- Now all four indices belong to the same component
- Characters: 'd','c','a','b' sorted become 'a','b','c','d'
- They are written back into positions 0,1,2,3
- Result: "abcd"

**Example 3**

Input: s = "cba", pairs = [[0,1],[1,2]]

- All three positions are connected
- Characters 'c','b','a' sorted become 'a','b','c'
- Result: "abc"

## How to Use / Run Locally

**C++**
```bash
g++ -std=c++17 solution.cpp -o solution
./solution
```

**Java**
```bash
javac Solution.java
java Solution
```

**JavaScript**
```bash
node solution.js
```

**TypeScript**
```bash
tsc solution.ts
node solution.js
```

**Python3**
```bash
python3 solution.py
```

**Go**
```bash
go run solution.go
```

Replace the empty function bodies with the actual implementation before compiling. You can add a simple main function that creates sample inputs and prints the returned string to test quickly.

## Notes & Optimizations

- Path compression and union by rank are essential. Without them the solution can become too slow on the largest test cases.
- Using two separate maps (one for characters, one for indices) keeps the code clear. You could also store pairs of (index, character) and sort them together, but the two-map version is easier to read.
- Because we sort only inside each component, the total sorting cost never exceeds O(n log n).
- An alternative approach is to build an adjacency list and run DFS or BFS to find components. That also works and has the same asymptotic complexity, but Union-Find is usually faster in practice for this problem size.
- Watch out for the fact that the same pair may appear more than once. Union-Find handles this automatically.

This solution is accepted on LeetCode and stays well within the time and memory limits.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
