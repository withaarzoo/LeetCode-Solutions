class Solution {
    public int countPyramids(int[][] grid) {
        int ans = count(grid);
        reverse(grid);
        ans += count(grid);
        return ans;
    }
    private int count(int[][] g) {
        int m = g.length, n = g[0].length;
        int[][] dp = new int[m][n];
        int res = 0;
        for (int i = m - 1; i >= 0; i--) {
            for (int j = 0; j < n; j++) {
                if (g[i][j] == 0) continue;
                if (i == m - 1) {
                    dp[i][j] = 1;
                } else {
                    int left = (j - 1 >= 0) ? dp[i + 1][j - 1] : 0;
                    int mid = dp[i + 1][j];
                    int right = (j + 1 < n) ? dp[i + 1][j + 1] : 0;
                    dp[i][j] = 1 + Math.min(left, Math.min(mid, right));
                }
                if (dp[i][j] >= 2) res += dp[i][j] - 1;
            }
        }
        return res;
    }
    private void reverse(int[][] grid) {
        int i = 0, j = grid.length - 1;
        while (i < j) {
            int[] tmp = grid[i];
            grid[i] = grid[j];
            grid[j] = tmp;
            i++;
            j--;
        }
    }
}