/**
 * @param {string} hamsters
 * @return {number}
 */
var minimumBuckets = function(hamsters) {
    let n = hamsters.length;
    let s = hamsters.split('');
    let ans = 0;
    for (let i = 0; i < n; i++) {
        if (s[i] === 'H') {
            if ((i > 0 && s[i - 1] === 'B') || (i + 1 < n && s[i + 1] === 'B')) {
                continue;
            }
            if (i + 1 < n && s[i + 1] === '.') {
                s[i + 1] = 'B';
                ans++;
            } else if (i > 0 && s[i - 1] === '.') {
                s[i - 1] = 'B';
                ans++;
            } else {
                return -1;
            }
        }
    }
    return ans;
};