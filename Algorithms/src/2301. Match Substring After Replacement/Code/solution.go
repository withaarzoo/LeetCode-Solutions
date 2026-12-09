func matchReplacement(s string, sub string, mappings [][]byte) bool {
    can := [128][128]bool{}
    for _, m := range mappings {
        can[m[0]][m[1]] = true
    }
    n, m := len(s), len(sub)
    for i := 0; i <= n-m; i++ {
        ok := true
        for j := 0; j < m; j++ {
            a, b := sub[j], s[i+j]
            if a != b && !can[a][b] {
                ok = false
                break
            }
        }
        if ok {
            return true
        }
    }
    return false
}