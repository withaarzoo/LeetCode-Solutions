/**
 * @param {number[]} lights
 * @return {number}
 */
var minLights = function(lights) {
    const n = lights.length;
    const diff = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        if (lights[i] > 0) {
            const L = Math.max(0, i - lights[i]);
            const R = Math.min(n - 1, i + lights[i]);
            diff[L]++;
            diff[R + 1]--;
        }
    }
    const covered = new Array(n).fill(false);
    let cur = 0;
    for (let i = 0; i < n; i++) {
        cur += diff[i];
        covered[i] = cur > 0;
    }
    let ans = 0;
    let i = 0;
    while (i < n) {
        if (covered[i]) {
            i++;
            continue;
        }
        const place = Math.min(n - 1, i + 1);
        ans++;
        const right = Math.min(n - 1, place + 1);
        i = right + 1;
    }
    return ans;
};