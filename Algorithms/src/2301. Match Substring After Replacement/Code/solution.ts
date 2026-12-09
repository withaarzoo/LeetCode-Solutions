function matchReplacement(s: string, sub: string, mappings: string[][]): boolean {
    const can: boolean[][] = Array.from({length: 128}, () => Array(128).fill(false));
    for (const m of mappings) {
        can[m[0].charCodeAt(0)][m[1].charCodeAt(0)] = true;
    }
    const n = s.length, m = sub.length;
    for (let i = 0; i <= n - m; i++) {
        let ok = true;
        for (let j = 0; j < m; j++) {
            const a = sub.charCodeAt(j), b = s.charCodeAt(i + j);
            if (a !== b && !can[a][b]) {
                ok = false;
                break;
            }
        }
        if (ok) return true;
    }
    return false;
};