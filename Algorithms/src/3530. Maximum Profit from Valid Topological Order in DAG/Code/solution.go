func maxProfit(n int, edges [][]int, score []int) int {
    pre := make([]int, n)
    for _, e := range edges {
        pre[e[1]] |= 1 << e[0]
    }
    N := 1 << n
    dp := make([]int, N)
    for i := range dp {
        dp[i] = -1
    }
    dp[0] = 0
    for mask := 0; mask < N; mask++ {
        if dp[mask] < 0 {
            continue
        }
        pos := bits.OnesCount(uint(mask)) + 1
        for i := 0; i < n; i++ {
            if mask&(1<<i) != 0 {
                continue
            }
            if pre[i]&mask != pre[i] {
                continue
            }
            nmask := mask | (1 << i)
            if dp[nmask] < dp[mask]+score[i]*pos {
                dp[nmask] = dp[mask] + score[i]*pos
            }
        }
    }
    return dp[N-1]
}