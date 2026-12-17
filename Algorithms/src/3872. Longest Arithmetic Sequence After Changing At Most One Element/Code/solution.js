/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithmetic = function(nums) {
    const n = nums.length;
    const L = new Array(n);
    const R = new Array(n);
    L[0] = 1;
    L[1] = 2;
    for (let i = 2; i < n; i++) {
        if (nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2])
            L[i] = L[i - 1] + 1;
        else
            L[i] = 2;
    }
    R[n - 1] = 1;
    R[n - 2] = 2;
    for (let i = n - 3; i >= 0; i--) {
        if (nums[i + 1] - nums[i] === nums[i + 2] - nums[i + 1])
            R[i] = R[i + 1] + 1;
        else
            R[i] = 2;
    }
    let ans = 0;
    for (let i = 0; i < n; i++) ans = Math.max(ans, L[i]);
    for (let i = 0; i < n - 1; i++) ans = Math.max(ans, L[i] + 1);
    for (let i = 1; i < n; i++) ans = Math.max(ans, R[i] + 1);
    for (let i = 1; i < n - 1; i++) {
        if ((nums[i + 1] - nums[i - 1]) % 2 !== 0) continue;
        const d = (nums[i + 1] - nums[i - 1]) / 2;
        let left = 1;
        if (L[i - 1] >= 2 && nums[i - 1] - nums[i - 2] === d)
            left = L[i - 1];
        let right = 1;
        if (R[i + 1] >= 2 && nums[i + 2] - nums[i + 1] === d)
            right = R[i + 1];
        ans = Math.max(ans, left + 1 + right);
    }
    return ans;
};