/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function(s, words) {
    let i = 0;
    const n = s.length;
    for (const w of words) {
        const len = w.length;
        if (i + len > n) return false;
        for (let j = 0; j < len; j++) {
            if (s[i + j] !== w[j]) return false;
        }
        i += len;
        if (i === n) return true;
    }
    return false;
};