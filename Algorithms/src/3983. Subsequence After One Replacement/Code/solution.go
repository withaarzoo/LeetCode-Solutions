func canMakeSubsequence(s string, t string) bool {
    n, m := len(s), len(t)
    if n > m {
        return false
    }
    left := make([]int, n+1)
    right := make([]int, n+1)
    left[0] = -1
    j := 0
    for i := 0; i < n; i++ {
        for j < m && t[j] != s[i] {
            j++
        }
        if j == m {
            left[i+1] = m
        } else {
            left[i+1] = j
            j++
        }
    }
    right[n] = m
    j = m - 1
    for i := n - 1; i >= 0; i-- {
        for j >= 0 && t[j] != s[i] {
            j--
        }
        if j < 0 {
            right[i] = -1
        } else {
            right[i] = j
            j--
        }
    }
    if left[n] < m {
        return true
    }
    for i := 0; i < n; i++ {
        if left[i] < right[i+1]-1 {
            return true
        }
    }
    return false
}