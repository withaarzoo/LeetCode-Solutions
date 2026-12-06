function validArrangement(pairs: number[][]): number[][] {
    const graph = new Map<number, number[]>();
    const degree = new Map<number, number>();
    for (const [u, v] of pairs) {
        if (!graph.has(u)) graph.set(u, []);
        graph.get(u)!.push(v);
        degree.set(u, (degree.get(u) || 0) + 1);
        degree.set(v, (degree.get(v) || 0) - 1);
    }
    let start = pairs[0][0];
    for (const [node, d] of degree) {
        if (d === 1) {
            start = node;
            break;
        }
    }
    const path: number[] = [];
    const stack: number[] = [start];
    while (stack.length) {
        const u = stack[stack.length - 1];
        const edges = graph.get(u) || [];
        if (edges.length) {
            const v = edges.pop()!;
            stack.push(v);
        } else {
            path.push(stack.pop()!);
        }
    }
    path.reverse();
    const res: number[][] = [];
    for (let i = 0; i + 1 < path.length; i++) {
        res.push([path[i], path[i + 1]]);
    }
    return res;
};