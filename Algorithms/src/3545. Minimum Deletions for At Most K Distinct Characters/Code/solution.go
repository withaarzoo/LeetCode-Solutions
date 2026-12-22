func minDeletion(s string, k int) int {
    freq := make([]int, 26)
    for _, c := range s {
        freq[c-'a']++
    }
    counts := make([]int, 0, 26)
    for _, f := range freq {
        if f > 0 {
            counts = append(counts, f)
        }
    }
    sort.Ints(counts)
    d := len(counts) - k
    if d <= 0 {
        return 0
    }
    ans := 0
    for i := 0; i < d; i++ {
        ans += counts[i]
    }
    return ans
}