func flipLights(n int, presses int) int {
    states := make(map[string]bool)
    for mask := 0; mask < 16; mask++ {
        ones := bits.OnesCount(uint(mask))
        if presses < ones || (presses-ones)%2 != 0 {
            continue
        }
        s := make([]byte, n)
        for i := range s {
            s[i] = '1'
        }
        for i := 0; i < n; i++ {
            flips := 0
            if mask&1 != 0 {
                flips++
            }
            if mask&2 != 0 && i%2 == 1 {
                flips++
            }
            if mask&4 != 0 && i%2 == 0 {
                flips++
            }
            if mask&8 != 0 && i%3 == 0 {
                flips++
            }
            if flips%2 != 0 {
                s[i] = '0'
            }
        }
        states[string(s)] = true
    }
    return len(states)
}