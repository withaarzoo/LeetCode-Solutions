/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    const cnt = new Array(101).fill(0);
    for (const x of bulbs) cnt[x]++;
    const ans = [];
    for (let i = 1; i <= 100; i++) {
        if (cnt[i] & 1) ans.push(i);
    }
    return ans;
};