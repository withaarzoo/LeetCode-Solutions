func smallestStringWithSwaps(s string, pairs [][]int) string {
    n := len(s)
    parent := make([]int, n)
    rank := make([]int, n)
    for i := range parent {
        parent[i] = i
    }
    var find func(int) int
    find = func(x int) int {
        if parent[x] != x {
            parent[x] = find(parent[x])
        }
        return parent[x]
    }
    unite := func(x, y int) {
        px, py := find(x), find(y)
        if px == py {
            return
        }
        if rank[px] < rank[py] {
            px, py = py, px
        }
        parent[py] = px
        if rank[px] == rank[py] {
            rank[px]++
        }
    }
    for _, p := range pairs {
        unite(p[0], p[1])
    }
    chars := make(map[int][]byte)
    indices := make(map[int][]int)
    for i := 0; i < n; i++ {
        root := find(i)
        chars[root] = append(chars[root], s[i])
        indices[root] = append(indices[root], i)
    }
    arr := []byte(s)
    for root, ch := range chars {
        sort.Slice(ch, func(i, j int) bool { return ch[i] < ch[j] })
        idx := indices[root]
        sort.Ints(idx)
        for i := 0; i < len(ch); i++ {
            arr[idx[i]] = ch[i]
        }
    }
    return string(arr)
}