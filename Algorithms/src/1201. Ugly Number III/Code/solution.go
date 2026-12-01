func nthUglyNumber(n int, a int, b int, c int) int {
    gcd := func(x, y int64) int64 {
        for y != 0 {
            x, y = y, x%y
        }
        return x
    }
    lcm := func(x, y int64) int64 {
        return x / gcd(x, y) * y
    }
    A, B, C := int64(a), int64(b), int64(c)
    ab := lcm(A, B)
    ac := lcm(A, C)
    bc := lcm(B, C)
    abc := lcm(ab, C)
    lo, hi := int64(1), int64(2000000000)
    for lo < hi {
        mid := lo + (hi-lo)/2
        cnt := mid/A + mid/B + mid/C - mid/ab - mid/ac - mid/bc + mid/abc
        if cnt >= int64(n) {
            hi = mid
        } else {
            lo = mid + 1
        }
    }
    return int(lo)
}