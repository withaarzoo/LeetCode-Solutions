func firstMatchingIndex(s string) int {
    n := len(s)
    for i := 0; i <= (n-1)/2; i++ {
        if s[i] == s[n-1-i] {
            return i
        }
    }
    return -1
}