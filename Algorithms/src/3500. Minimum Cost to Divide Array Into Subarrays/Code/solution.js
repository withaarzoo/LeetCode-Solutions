/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
var minimumCost = function(nums, cost, k) {
    const n = nums.length;
    const P = new Array(n + 1).fill(0);
    const SC = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        P[i + 1] = P[i] + nums[i];
        SC[i + 1] = SC[i] + cost[i];
    }
    const dp = new Array(n + 1).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        let best = Number.MAX_SAFE_INTEGER;
        const add = k * (SC[n] - SC[i]);
        for (let j = i + 1; j <= n; j++) {
            const cand = P[j] * (SC[j] - SC[i]) + dp[j];
            if (cand < best) best = cand;
        }
        dp[i] = best + add;
    }
    return dp[0];
};