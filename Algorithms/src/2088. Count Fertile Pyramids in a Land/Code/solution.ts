function countPyramids(grid: number[][]): number {
    const count = (g: number[][]): number => {
        const m = g.length, n = g[0].length;
        const dp: number[][] = Array.from({length: m}, () => Array(n).fill(0));
        let res = 0;
        for (let i = m - 1; i >= 0; i--) {
            for (let j = 0; j < n; j++) {
                if (g[i][j] === 0) continue;
                if (i === m - 1) {
                    dp[i][j] = 1;
                } else {
                    const left = j - 1 >= 0 ? dp[i + 1][j - 1] : 0;
                    const mid = dp[i + 1][j];
                    const right = j + 1 < n ? dp[i + 1][j + 1] : 0;
                    dp[i][j] = 1 + Math.min(left, mid, right);
                }
                if (dp[i][j] >= 2) res += dp[i][j] - 1;
            }
        }
        return res;
    };
    let ans = count(grid);
    grid.reverse();
    ans += count(grid);
    return ans;
};