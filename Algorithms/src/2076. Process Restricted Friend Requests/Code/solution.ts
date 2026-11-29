function friendRequests(n: number, restrictions: number[][], requests: number[][]): boolean[] {
    const parent: number[] = Array.from({length: n}, (_, i) => i);
    const rank: number[] = new Array(n).fill(0);
    const find = (x: number): number => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    const unite = (a: number, b: number): void => {
        a = find(a); b = find(b);
        if (a === b) return;
        if (rank[a] < rank[b]) [a, b] = [b, a];
        parent[b] = a;
        if (rank[a] === rank[b]) rank[a]++;
    };
    const ans: boolean[] = [];
    for (const [u, v] of requests) {
        const pu = find(u), pv = find(v);
        if (pu === pv) {
            ans.push(true);
            continue;
        }
        let ok = true;
        for (const [x, y] of restrictions) {
            const fx = find(x), fy = find(y);
            if ((fx === pu && fy === pv) || (fx === pv && fy === pu)) {
                ok = false;
                break;
            }
        }
        if (ok) {
            unite(u, v);
            ans.push(true);
        } else {
            ans.push(false);
        }
    }
    return ans;
};