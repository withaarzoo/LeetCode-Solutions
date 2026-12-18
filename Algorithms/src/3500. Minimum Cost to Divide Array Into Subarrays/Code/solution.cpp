class Solution {
public:
    long long minimumCost(vector<int>& nums, vector<int>& cost, int k) {
        int n = nums.size();
        vector<long long> P(n + 1), SC(n + 1);
        for (int i = 0; i < n; i++) {
            P[i + 1] = P[i] + nums[i];
            SC[i + 1] = SC[i] + cost[i];
        }
        vector<long long> dp(n + 1, 0);
        for (int i = n - 1; i >= 0; i--) {
            long long best = LLONG_MAX;
            long long add = k * 1LL * (SC[n] - SC[i]);
            for (int j = i + 1; j <= n; j++) {
                long long cand = P[j] * (SC[j] - SC[i]) + dp[j];
                if (cand < best) best = cand;
            }
            dp[i] = best + add;
        }
        return dp[0];
    }
};