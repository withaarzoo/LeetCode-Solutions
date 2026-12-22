/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
    const freq = new Array(26).fill(0);
    for (const c of s) freq[c.charCodeAt(0) - 97]++;
    const counts = [];
    for (const f of freq) if (f > 0) counts.push(f);
    counts.sort((a, b) => a - b);
    const d = counts.length - k;
    if (d <= 0) return 0;
    let ans = 0;
    for (let i = 0; i < d; i++) ans += counts[i];
    return ans;
};