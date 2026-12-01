/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var nthUglyNumber = function(n, a, b, c) {
    const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
    const lcm = (x, y) => x / gcd(x, y) * y;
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