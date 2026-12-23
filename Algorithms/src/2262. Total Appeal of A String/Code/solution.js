/**
 * @param {string} s
 * @return {number}
 */
var appealSum = function(s) {
    let last = new Array(26).fill(-1);
    let ans = 0, curr = 0;
    for (let i = 0; i < s.length; i++) {
        let c = s.charCodeAt(i) - 97;
        curr -= last[c] + 1;
        last[c] = i;
        curr += last[c] + 1;
        ans += curr;
    }
    return ans;
};