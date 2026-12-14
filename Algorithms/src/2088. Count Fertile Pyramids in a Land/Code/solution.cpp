class Solution {
public:
    int countPyramids(vector<vector<int>>& grid) {
        auto count = [](vector<vector<int>> g) {
            int m = g.size(), n = g[0].size();
            vector<vector<int>> dp(m, vector<int>(n, 0));
            int res = 0;
            for (int i = m - 1; i >= 0; --i) {
                for (int j = 0; j < n; ++j) {
                    if (g[i][j] == 0) continue;
                    if (i == m - 1) {
                        dp[i][j] = 1;
                    } else {
                        int left = (j - 1 >= 0) ? dp[i + 1][j - 1] : 0;
                        int mid = dp[i + 1][j];
                        int right = (j + 1 < n) ? dp[i + 1][j + 1] : 0;
                        dp[i][j] = 1 + min({left, mid, right});
                    }
                    if (dp[i][j] >= 2) res += dp[i][j] - 1;
                }
            }
            return res;
        };
        int ans = count(grid);
        reverse(grid.begin(), grid.end());
        ans += count(grid);
        return ans;
    }
};