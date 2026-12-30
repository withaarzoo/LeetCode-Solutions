function kthDistinct(arr: string[], k: number): string {
    const freq = new Map<string, number>();
    for (const s of arr) {
        freq.set(s, (freq.get(s) || 0) + 1);
    }
    for (const s of arr) {
        if (freq.get(s) === 1) {
            k--;
            if (k === 0) return s;
        }
    }
    return "";
};