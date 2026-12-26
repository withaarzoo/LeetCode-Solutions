func toggleLightBulbs(bulbs []int) []int {
    cnt := make([]int, 101)
    for _, x := range bulbs {
        cnt[x]++
    }
    ans := make([]int, 0)
    for i := 1; i <= 100; i++ {
        if cnt[i]&1 == 1 {
            ans = append(ans, i)
        }
    }
    return ans
}