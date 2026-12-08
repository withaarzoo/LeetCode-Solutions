/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function(nums) {
    const n = nums.length;
    let total = 0;
    for (const x of nums) total += x;
    let left = 0;
    let minDiff = Infinity;
    let ans = 0;
    for (let i = 0; i < n; i++) {
        left += nums[i];
        const leftAvg = Math.floor(left / (i + 1));
        let rightAvg = 0;
        if (i !== n - 1) {
            rightAvg = Math.floor((total - left) / (n - i - 1));
        }
        const diff = Math.abs(leftAvg - rightAvg);
        if (diff < minDiff) {
            minDiff = diff;
            ans = i;
        }
    }
    return ans;
};