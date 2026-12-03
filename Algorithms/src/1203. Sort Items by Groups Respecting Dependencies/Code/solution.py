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