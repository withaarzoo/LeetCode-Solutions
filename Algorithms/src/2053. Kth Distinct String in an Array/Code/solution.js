/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function(arr, k) {
    const freq = {};
    for (const s of arr) {
        freq[s] = (freq[s] || 0) + 1;
    }
    for (const s of arr) {
        if (freq[s] === 1) {
            k--;
            if (k === 0) return s;
        }
    }
    return "";
};