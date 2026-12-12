function maxProduct(nums: number[]): number {
    let first = 0, second = 0;
    for (const x of nums) {
        const v = Math.abs(x);
        if (v > first) {
            second = first;
            first = v;
        } else if (v > second) {
            second = v;
        }
    }
    return first * second * 100000;
};