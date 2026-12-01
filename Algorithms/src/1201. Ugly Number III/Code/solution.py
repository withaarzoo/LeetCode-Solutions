class Solution:
    def nthUglyNumber(self, n: int, a: int, b: int, c: int) -> int:
        def gcd(x, y):
            return x if y == 0 else gcd(y, x % y)
        def lcm(x, y):
            return x // gcd(x, y) * y
        A, B, C = a, b, c
        ab = lcm(A, B)
        ac = lcm(A, C)
        bc = lcm(B, C)
        abc = lcm(ab, C)
        lo, hi = 1, 2 * 10**9
        while lo < hi:
            mid = lo + (hi - lo) // 2
            cnt = (mid // A + mid // B + mid // C
                   - mid // ab - mid // ac - mid // bc
                   + mid // abc)
            if cnt >= n:
                hi = mid
            else:
                lo = mid + 1
        return lo