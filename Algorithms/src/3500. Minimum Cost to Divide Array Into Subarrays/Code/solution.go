func minimumCost(nums []int, cost []int, k int) int64 {
    n := len(nums)
    P := make([]int64, n+1)
    SC := make([]int64, n+1)
    for i := 0; i < n; i++ {
        P[i+1] = P[i] + int64(nums[i])
        SC[i+1] = SC[i] + int64(cost[i])
    }
    dp := make([]int64, n+1)
    for i := n - 1; i >= 0; i-- {
        best := int64(1 << 62)
        add := int64(k) * (SC[n] - SC[i])
        for j := i + 1; j <= n; j++ {
            cand := P[j]*(SC[j]-SC[i]) + dp[j]
            if cand < best {
                best = cand
            }
        }
        dp[i] = best + add
    }
    return dp[0]
}