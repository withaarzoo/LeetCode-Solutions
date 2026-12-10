/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
    const pos = new Map();
    for (let i = 0; i < nums.length; i++) {
        pos.set(nums[i], i);
    }
    for (const [oldVal, newVal] of operations) {
        const idx = pos.get(oldVal);
        nums[idx] = newVal;
        pos.delete(oldVal);
        pos.set(newVal, idx);
    }
    return nums;
};