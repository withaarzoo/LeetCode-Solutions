class Solution {
    public int maxProfit(int n, int[][] edges, int[] score) {
        int[] pre = new int[n];
        for (int[] e : edges) {
            pre[e[1]] |= (1 << e[0]);
        }
        int N = 1 << n;
        int[] dp = new int[N];
        java.util.Arrays.fill(dp, -1);
        dp[0] = 0;
        for (int mask = 0; mask < N; mask++) {
            if (dp[mask] < 0) continue;
            int pos = Integer.bitCount(mask) + 1;
            for (int i = 0; i < n; i++) {
                if ((mask & (1 << i)) != 0) continue;
                if ((pre[i] & mask) != pre[i]) continue;
                int nmask = mask | (1 << i);
                dp[nmask] = Math.max(dp[nmask], dp[mask] + score[i] * pos);
            }
        }
        return dp[N - 1];
    }
}