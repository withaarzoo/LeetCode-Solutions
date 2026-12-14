func countPyramids(grid [][]int) int {
    count := func(g [][]int) int {
        m, n := len(g), len(g[0])
        dp := make([][]int, m)
        for i := range dp {
            dp[i] = make([]int, n)
        }
        res := 0
        for i := m - 1; i >= 0; i-- {
            for j := 0; j < n; j++ {
                if g[i][j] == 0 {
                    continue
                }
                if i == m-1 {
                    dp[i][j] = 1
                } else {
                    left := 0
                    if j-1 >= 0 {
                        left = dp[i+1][j-1]
                    }
                    mid := dp[i+1][j]
                    right := 0
                    if j+1 < n {
                        right = dp[i+1][j+1]
                    }
                    dp[i][j] = 1 + min(left, min(mid, right))
                }
                if dp[i][j] >= 2 {
                    res += dp[i][j] - 1
                }
            }
        }
        return res
    }
    ans := count(grid)
    for i, j := 0, len(grid)-1; i < j; i, j = i+1, j-1 {
        grid[i], grid[j] = grid[j], grid[i]
    }
    ans += count(grid)
    return ans
}
func min(a, b int) int {
    if a < b {
        return a
    }
    return b
}