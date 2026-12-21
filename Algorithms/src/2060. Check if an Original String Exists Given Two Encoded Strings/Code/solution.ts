function possiblyEquals(s1: string, s2: string): boolean {
    const n = s1.length, m = s2.length;
    const memo = new Map<string, boolean>();
    const key = (i: number, j: number, d: number) => `${i},${j},${d}`;
    const dfs = (i: number, j: number, diff: number): boolean => {
        if (i === n && j === m) return diff === 0;
        const k = key(i, j, diff);
        if (memo.has(k)) return memo.get(k)!;
        let res = false;
        if (diff >= 0 && j < m) {
            if (s2[j] >= '0' && s2[j] <= '9') {
                let num = 0;
                for (let t = j; t < m && s2[t] >= '0' && s2[t] <= '9'; t++) {
                    num = num * 10 + (s2[t].charCodeAt(0) - 48);
                    if (dfs(i, t + 1, diff - num)) {
                        res = true;
                        break;
                    }
                }
            } else {
                if (diff > 0) res = dfs(i, j + 1, diff - 1);
                else if (i < n && !(s1[i] >= '0' && s1[i] <= '9') && s1[i] === s2[j]) res = dfs(i + 1, j + 1, 0);
            }
        }
        if (!res && diff <= 0 && i < n) {
            if (s1[i] >= '0' && s1[i] <= '9') {
                let num = 0;
                for (let t = i; t < n && s1[t] >= '0' && s1[t] <= '9'; t++) {
                    num = num * 10 + (s1[t].charCodeAt(0) - 48);
                    if (dfs(t + 1, j, diff + num)) {
                        res = true;
                        break;
                    }
                }
            } else {
                if (diff < 0) res = dfs(i + 1, j, diff + 1);
                else if (j < m && !(s2[j] >= '0' && s2[j] <= '9') && s1[i] === s2[j]) res = dfs(i + 1, j + 1, 0);
            }
        }
        memo.set(k, res);
        return res;
    };
    return dfs(0, 0, 0);
};