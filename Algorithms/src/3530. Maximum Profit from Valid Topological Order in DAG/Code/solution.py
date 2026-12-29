class Solution:
    def maxProfit(self, n: int, edges: List[List[int]], score: List[int]) -> int:
        pre = [0] * n
        for u, v in edges:
            pre[v] |= (1 << u)
        N = 1 << n
        dp = [-1] * N
        dp[0] = 0
        for mask in range(N):
            if dp[mask] < 0:
                continue
            pos = bin(mask).count("1") + 1
            for i in range(n):
                if mask & (1 << i):
                    continue
                if (pre[i] & mask) != pre[i]:
                    continue
                nmask = mask | (1 << i)
                dp[nmask] = max(dp[nmask], dp[mask] + score[i] * pos)
        return dp[N - 1]