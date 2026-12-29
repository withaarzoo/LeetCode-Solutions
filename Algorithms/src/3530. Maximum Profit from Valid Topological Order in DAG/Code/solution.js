/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function(n, edges, score) {
    let pre = new Array(n).fill(0);
    for (let e of edges) {
        pre[e[1]] |= (1 << e[0]);
    }
    let N = 1 << n;
    let dp = new Array(N).fill(-1);
    dp[0] = 0;
    for (let mask = 0; mask < N; mask++) {
        if (dp[mask] < 0) continue;
        let pos = 0;
        let m = mask;
        while (m) {
            pos += m & 1;
            m >>= 1;
        }
        pos++;
        for (let i = 0; i < n; i++) {
            if (mask & (1 << i)) continue;
            if ((pre[i] & mask) !== pre[i]) continue;
            let nmask = mask | (1 << i);
            dp[nmask] = Math.max(dp[nmask], dp[mask] + score[i] * pos);
        }
    }
    return dp[N - 1];
};