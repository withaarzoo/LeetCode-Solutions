class Solution:
    def countPyramids(self, grid: list[list[int]]) -> int:
        def count(g):
            m, n = len(g), len(g[0])
            dp = [[0] * n for _ in range(m)]
            res = 0
            for i in range(m - 1, -1, -1):
                for j in range(n):
                    if g[i][j] == 0:
                        continue
                    if i == m - 1:
                        dp[i][j] = 1
                    else:
                        left = dp[i + 1][j - 1] if j - 1 >= 0 else 0
                        mid = dp[i + 1][j]
                        right = dp[i + 1][j + 1] if j + 1 < n else 0
                        dp[i][j] = 1 + min(left, mid, right)
                    if dp[i][j] >= 2:
                        res += dp[i][j] - 1
            return res
        ans = count(grid)
        ans += count(grid[::-1])
        return ans