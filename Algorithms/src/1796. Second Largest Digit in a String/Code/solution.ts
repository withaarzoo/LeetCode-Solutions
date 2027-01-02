function secondHighest(s: string): number {
    let first = -1, second = -1;
    for (let c of s) {
        if (c >= '0' && c <= '9') {
            let d = c.charCodeAt(0) - 48;
            if (d > first) {
                second = first;
                first = d;
            } else if (d < first && d > second) {
                second = d;
            }
        }
    }
    return second;
};