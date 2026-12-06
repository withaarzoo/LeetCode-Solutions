func validArrangement(pairs [][]int) [][]int {
    graph := make(map[int][]int)
    degree := make(map[int]int)
    for _, p := range pairs {
        graph[p[0]] = append(graph[p[0]], p[1])
        degree[p[0]]++
        degree[p[1]]--
    }
    start := pairs[0][0]
    for node, d := range degree {
        if d == 1 {
            start = node
            break
        }
    }
    path := []int{}
    stack := []int{start}
    for len(stack) > 0 {
        u := stack[len(stack)-1]
        if len(graph[u]) > 0 {
            v := graph[u][len(graph[u])-1]
            graph[u] = graph[u][:len(graph[u])-1]
            stack = append(stack, v)
        } else {
            path = append(path, u)
            stack = stack[:len(stack)-1]
        }
    }
    for i, j := 0, len(path)-1; i < j; i, j = i+1, j-1 {
        path[i], path[j] = path[j], path[i]
    }
    res := make([][]int, 0, len(path)-1)
    for i := 0; i+1 < len(path); i++ {
        res = append(res, []int{path[i], path[i+1]})
    }
    return res
}