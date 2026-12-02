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