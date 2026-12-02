function smallestStringWithSwaps(s: string, pairs: number[][]): string {
    const n = s.length;
    const parent = Array.from({length: n}, (_, i) => i);
    const rank = new Array(n).fill(0);
    const find = (x: number): number => {
        if (parent[x] !== x) parent[x] = find(parent[x]);
        return parent[x];
    };
    const unite = (x: number, y: number): void => {
        let px = find(x), py = find(y);
        if (px === py) return;
        if (rank[px] < rank[py]) [px, py] = [py, px];
        parent[py] = px;
        if (rank[px] === rank[py]) rank[px]++;
    };
    for (const [a, b] of pairs) unite(a, b);
    const chars = new Map<number, string[]>();
    const indices = new Map<number, number[]>();
    for (let i = 0; i < n; i++) {
        const root = find(i);
        if (!chars.has(root)) {
            chars.set(root, []);
            indices.set(root, []);
        }
        chars.get(root)!.push(s[i]);
        indices.get(root)!.push(i);
    }
    const arr = s.split('');
    for (const [root, ch] of chars) {
        ch.sort();
        const idx = indices.get(root)!;
        idx.sort((a, b) => a - b);
        for (let i = 0; i < ch.length; i++) arr[idx[i]] = ch[i];
    }
    return arr.join('');
};