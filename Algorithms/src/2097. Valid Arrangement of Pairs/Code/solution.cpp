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