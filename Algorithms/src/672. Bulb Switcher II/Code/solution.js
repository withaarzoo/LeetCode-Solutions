/**
 * @param {number} n
 * @param {number} presses
 * @return {number}
 */
var flipLights = function(n, presses) {
    const states = new Set();
    for (let mask = 0; mask < 16; mask++) {
        let ones = 0;
        for (let b = 0; b < 4; b++) if (mask & (1 << b)) ones++;
        if (presses < ones || (presses - ones) % 2 !== 0) continue;
        let s = Array(n).fill('1');
        for (let i = 0; i < n; i++) {
            let flips = 0;
            if (mask & 1) flips++;
            if ((mask & 2) && (i % 2 === 1)) flips++;
            if ((mask & 4) && (i % 2 === 0)) flips++;
            if ((mask & 8) && (i % 3 === 0)) flips++;
            if (flips % 2) s[i] = '0';
        }
        states.add(s.join(''));
    }
    return states.size;
};