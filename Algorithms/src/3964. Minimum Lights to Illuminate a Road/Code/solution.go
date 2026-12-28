func minLights(lights []int) int {
    n := len(lights)
    diff := make([]int, n+1)
    for i := 0; i < n; i++ {
        if lights[i] > 0 {
            L := max(0, i-lights[i])
            R := min(n-1, i+lights[i])
            diff[L]++
            diff[R+1]--
        }
    }
    covered := make([]bool, n)
    cur := 0
    for i := 0; i < n; i++ {
        cur += diff[i]
        covered[i] = cur > 0
    }
    ans := 0
    i := 0
    for i < n {
        if covered[i] {
            i++
            continue
        }
        place := min(n-1, i+1)
        ans++
        right := min(n-1, place+1)
        i = right + 1
    }
    return ans
}

func max(a, b int) int {
    if a > b {
        return a
    }
    return b
}

func min(a, b int) int {
    if a < b {
        return a
    }
    return b
}