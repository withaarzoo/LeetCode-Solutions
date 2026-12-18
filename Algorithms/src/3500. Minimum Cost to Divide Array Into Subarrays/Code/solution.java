class Solution {
    public long minimumCost(int[] nums, int[] cost, int k) {
        int n = nums.length;
        long[] P = new long[n + 1];
        long[] SC = new long[n + 1];
        for (int i = 0; i < n; i++) {
            P[i + 1] = P[i] + nums[i];
            SC[i + 1] = SC[i] + cost[i];
        }
        long[] dp = new long[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            long best = Long.MAX_VALUE;
            long add = (long) k * (SC[n] - SC[i]);
            for (int j = i + 1; j <= n; j++) {
                long cand = P[j] * (SC[j] - SC[i]) + dp[j];
                if (cand < best) best = cand;
            }
            dp[i] = best + add;
        }
        return dp[0];
    }
}