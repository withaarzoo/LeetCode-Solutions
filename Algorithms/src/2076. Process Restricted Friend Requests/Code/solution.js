/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[][]} requests
 * @return {boolean[]}
 */
var friendRequests = function(n, restrictions, requests) {
    const parent = Array.from({length: n}, (_, i) => i);
    const rank = new Array(n).fill(0);
    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    const unite = (a, b) => {
        a = find(a); b = find(b);
        if (a === b) return;
        if (rank[a] < rank[b]) [a, b] = [b, a];
        parent[b] = a;
        if (rank[a] === rank[b]) rank[a]++;
    };
    const ans = [];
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