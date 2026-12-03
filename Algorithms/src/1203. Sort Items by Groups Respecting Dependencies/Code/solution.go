func sortItems(n int, m int, group []int, beforeItems [][]int) []int {
    newGroup := m
    for i := 0; i < n; i++ {
        if group[i] == -1 {
            group[i] = newGroup
            newGroup++
        }
    }
    groupGraph := make([][]int, newGroup)
    itemGraph := make([][]int, n)
    groupInd := make([]int, newGroup)
    itemInd := make([]int, n)
    groupItems := make([][]int, newGroup)
    for i := 0; i < n; i++ {
        groupItems[group[i]] = append(groupItems[group[i]], i)
        for _, pre := range beforeItems[i] {
            if group[pre] == group[i] {
                itemGraph[pre] = append(itemGraph[pre], i)
                itemInd[i]++
            } else {
                groupGraph[group[pre]] = append(groupGraph[group[pre]], group[i])
                groupInd[group[i]]++
            }
        }
    }
    topo := func(g [][]int, ind []int, nodes []int) []int {
        q := []int{}
        for _, u := range nodes {
            if ind[u] == 0 {
                q = append(q, u)
            }
        }
        order := []int{}
        for len(q) > 0 {
            u := q[0]
            q = q[1:]
            order = append(order, u)
            for _, v := range g[u] {
                ind[v]--
                if ind[v] == 0 {
                    q = append(q, v)
                }
            }
        }
        if len(order) == len(nodes) {
            return order
        }
        return []int{}
    }
    allGroups := make([]int, newGroup)
    for i := 0; i < newGroup; i++ {
        allGroups[i] = i
    }
    groupOrder := topo(groupGraph, groupInd, allGroups)
    if len(groupOrder) == 0 {
        return []int{}
    }
    ans := []int{}
    for _, g := range groupOrder {
        items := groupItems[g]
        itemOrder := topo(itemGraph, itemInd, items)
        if len(itemOrder) != len(items) {
            return []int{}
        }
        ans = append(ans, itemOrder...)
    }
    return ans
}