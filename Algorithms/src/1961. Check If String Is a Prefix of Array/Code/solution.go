func isPrefixString(s string, words []string) bool {
    i := 0
    n := len(s)
    for _, w := range words {
        length := len(w)
        if i+length > n {
            return false
        }
        for j := 0; j < length; j++ {
            if s[i+j] != w[j] {
                return false
            }
        }
        i += length
        if i == n {
            return true
        }
    }
    return false
}