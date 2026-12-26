function toggleLightBulbs(bulbs: number[]): number[] {
    const cnt = new Array(101).fill(0);
    for (const x of bulbs) cnt[x]++;
    const ans: number[] = [];
    for (let i = 1; i <= 100; i++) {
        if (cnt[i] & 1) ans.push(i);
    }
    return ans;
};