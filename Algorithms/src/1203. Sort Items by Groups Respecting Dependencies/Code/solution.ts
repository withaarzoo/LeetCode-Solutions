function sortItems(n: number, m: number, group: number[], beforeItems: number[][]): number[] {
    let newGroup = m;
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) group[i] = newGroup++;
    }
    const groupGraph: number[][] = Array.from({length: newGroup}, () => []);
    const itemGraph: number[][] = Array.from({length: n}, () => []);
    const groupInd = new Array(newGroup).fill(0);
    const itemInd = new Array(n).fill(0);
    const groupItems: number[][] = Array.from({length: newGroup}, () => []);
    for (let i = 0; i < n; i++) {
        groupItems[group[i]].push(i);
        for (const pre of beforeItems[i]) {
            if (group[pre] === group[i]) {
                itemGraph[pre].push(i);
                itemInd[i]++;
            } else {
                groupGraph[group[pre]].push(group[i]);
                groupInd[group[i]]++;
            }
        }
    }
    const topo = (g: number[][], ind: number[], nodes: number[]): number[] => {
        const q: number[] = [];
        for (const u of nodes) if (ind[u] === 0) q.push(u);
        const order: number[] = [];
        while (q.length) {
            const u = q.shift()!;
            order.push(u);
            for (const v of g[u]) {
                if (--ind[v] === 0) q.push(v);
            }
        }
        return order.length === nodes.length ? order : [];
    };
    const allGroups = Array.from({length: newGroup}, (_, i) => i);
    const groupOrder = topo(groupGraph, groupInd, allGroups);
    if (!groupOrder.length) return [];
    const ans: number[] = [];
    for (const g of groupOrder) {
        const items = groupItems[g];
        const itemOrder = topo(itemGraph, itemInd, items);
        if (itemOrder.length !== items.length) return [];
        ans.push(...itemOrder);
    }
    return ans;
};