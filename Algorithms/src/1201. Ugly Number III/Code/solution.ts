function nthUglyNumber(n: number, a: number, b: number, c: number): number {
    const gcd = (x: number, y: number): number => y === 0 ? x : gcd(y, x % y);
    const lcm = (x: number, y: number): number => x / gcd(x, y) * y;
    let A = a, B = b, C = c;
    let ab = lcm(A, B), ac = lcm(A, C), bc = lcm(B, C), abc = lcm(ab, C);
    let lo = 1, hi = 2000000000;
    while (lo < hi) {
        let mid = Math.floor(lo + (hi - lo) / 2);
        let cnt = Math.floor(mid / A) + Math.floor(mid / B) + Math.floor(mid / C)
                - Math.floor(mid / ab) - Math.floor(mid / ac) - Math.floor(mid / bc)
                + Math.floor(mid / abc);
        if (cnt >= n) hi = mid;
        else lo = mid + 1;
    }
    return lo;
};