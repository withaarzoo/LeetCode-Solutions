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