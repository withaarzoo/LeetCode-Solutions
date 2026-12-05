func resultingString(s string) string {
    st := make([]byte, 0, len(s))
    for i := 0; i < len(s); i++ {
        c := s[i]
        if len(st) > 0 {
            t := st[len(st)-1]
            d := int(t) - int(c)
            if d < 0 {
                d = -d
            }
            if d == 1 || d == 25 {
                st = st[:len(st)-1]
                continue
            }
        }
        st = append(st, c)
    }
    return string(st)
}