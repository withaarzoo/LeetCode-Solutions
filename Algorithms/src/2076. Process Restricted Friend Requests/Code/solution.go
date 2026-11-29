func friendRequests(n int, restrictions [][]int, requests [][]int) []bool {
    parent := make([]int, n)
    rank := make([]int, n)
    for i := range parent {
        parent[i] = i
    }
    find := func(x int) int {
        for parent[x] != x {
            parent[x] = parent[parent[x]]
            x = parent[x]
        }
        return x
    }
    unite := func(a, b int) {
        a, b = find(a), find(b)
        if a == b {
            return
        }
        if rank[a] < rank[b] {
            a, b = b, a
        }
        parent[b] = a
        if rank[a] == rank[b] {
            rank[a]++
        }
    }
    ans := make([]bool, 0, len(requests))
    for _, req := range requests {
        u, v := req[0], req[1]
        pu, pv := find(u), find(v)
        if pu == pv {
            ans = append(ans, true)
            continue
        }
        ok := true
        for _, r := range restrictions {
            x, y := find(r[0]), find(r[1])
            if (x == pu && y == pv) || (x == pv && y == pu) {
                ok = false
                break
            }
        }
        if ok {
            unite(u, v)
            ans = append(ans, true)
        } else {
            ans = append(ans, false)
        }
    }
    return ans
}