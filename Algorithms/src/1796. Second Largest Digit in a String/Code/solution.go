func secondHighest(s string) int {
    first, second := -1, -1
    for _, c := range s {
        if c >= '0' && c <= '9' {
            d := int(c - '0')
            if d > first {
                second = first
                first = d
            } else if d < first && d > second {
                second = d
            }
        }
    }
    return second
}