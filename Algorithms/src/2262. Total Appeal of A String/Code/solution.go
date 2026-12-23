func appealSum(s string) int64 {
    last := make([]int, 26)
    for i := range last {
        last[i] = -1
    }
    var ans, curr int64
    for i := 0; i < len(s); i++ {
        c := int(s[i] - 'a')
        curr -= int64(last[c] + 1)
        last[c] = i
        curr += int64(last[c] + 1)
        ans += curr
    }
    return ans
}