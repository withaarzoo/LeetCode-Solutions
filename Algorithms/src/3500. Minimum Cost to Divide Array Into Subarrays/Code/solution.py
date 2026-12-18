class Solution:
    def minimumCost(self, nums: List[int], cost: List[int], k: int) -> int:
        n = len(nums)
        P = [0] * (n + 1)
        SC = [0] * (n + 1)
        for i in range(n):
            P[i + 1] = P[i] + nums[i]
            SC[i + 1] = SC[i] + cost[i]
        dp = [0] * (n + 1)
        for i in range(n - 1, -1, -1):
            best = float('inf')
            add = k * (SC[n] - SC[i])
            for j in range(i + 1, n + 1):
                cand = P[j] * (SC[j] - SC[i]) + dp[j]
                if cand < best:
                    best = cand
            dp[i] = best + add
        return dp[0]