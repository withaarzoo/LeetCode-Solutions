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