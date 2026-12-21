func possiblyEquals(s1 string, s2 string) bool {
    n, m := len(s1), len(s2)
    memo := make(map[[3]int]bool)
    var dfs func(i, j, diff int) bool
    dfs = func(i, j, diff int) bool {
        if i == n && j == m {
            return diff == 0
        }
        key := [3]int{i, j, diff}
        if v, ok := memo[key]; ok {
            return v
        }
        res := false
        if diff >= 0 && j < m {
            if s2[j] >= '0' && s2[j] <= '9' {
                num := 0
                for t := j; t < m && s2[t] >= '0' && s2[t] <= '9'; t++ {
                    num = num*10 + int(s2[t]-'0')
                    if dfs(i, t+1, diff-num) {
                        res = true
                        break
                    }
                }
            } else {
                if diff > 0 {
                    res = dfs(i, j+1, diff-1)
                } else if i < n && !(s1[i] >= '0' && s1[i] <= '9') && s1[i] == s2[j] {
                    res = dfs(i+1, j+1, 0)
                }
            }
        }
        if !res && diff <= 0 && i < n {
            if s1[i] >= '0' && s1[i] <= '9' {
                num := 0
                for t := i; t < n && s1[t] >= '0' && s1[t] <= '9'; t++ {
                    num = num*10 + int(s1[t]-'0')
                    if dfs(t+1, j, diff+num) {
                        res = true
                        break
                    }
                }
            } else {
                if diff < 0 {
                    res = dfs(i+1, j, diff+1)
                } else if j < m && !(s2[j] >= '0' && s2[j] <= '9') && s1[i] == s2[j] {
                    res = dfs(i+1, j+1, 0)
                }
            }
        }
        memo[key] = res
        return res
    }
    return dfs(0, 0, 0)
}