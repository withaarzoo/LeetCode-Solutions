/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function(s, t) {
    const n = s.length, m = t.length;
    if (n > m) return false;
    const left = new Array(n + 1);
    const right = new Array(n + 1);
    left[0] = -1;
    let j = 0;
    for (let i = 0; i < n; i++) {
        while (j < m && t[j] !== s[i]) j++;
        if (j === m) left[i + 1] = m;
        else {
            left[i + 1] = j;
            j++;
        }
    }
    right[n] = m;
    j = m - 1;
    for (let i = n - 1; i >= 0; i--) {
        while (j >= 0 && t[j] !== s[i]) j--;
        if (j < 0) right[i] = -1;
        else {
            right[i] = j;
            j--;
        }
    }
    if (left[n] < m) return true;
    for (let i = 0; i < n; i++) {
        if (left[i] < right[i + 1] - 1) return true;
    }
    return false;
};