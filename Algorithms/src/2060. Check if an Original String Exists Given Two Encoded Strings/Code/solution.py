class Solution:
    def possiblyEquals(self, s1: str, s2: str) -> bool:
        n, m = len(s1), len(s2)
        memo = {}
        def dfs(i, j, diff):
            if i == n and j == m:
                return diff == 0
            key = (i, j, diff)
            if key in memo:
                return memo[key]
            res = False
            if diff >= 0 and j < m:
                if s2[j].isdigit():
                    num = 0
                    t = j
                    while t < m and s2[t].isdigit():
                        num = num * 10 + int(s2[t])
                        if dfs(i, t + 1, diff - num):
                            res = True
                            break
                        t += 1
                else:
                    if diff > 0:
                        res = dfs(i, j + 1, diff - 1)
                    elif i < n and not s1[i].isdigit() and s1[i] == s2[j]:
                        res = dfs(i + 1, j + 1, 0)
            if not res and diff <= 0 and i < n:
                if s1[i].isdigit():
                    num = 0
                    t = i
                    while t < n and s1[t].isdigit():
                        num = num * 10 + int(s1[t])
                        if dfs(t + 1, j, diff + num):
                            res = True
                            break
                        t += 1
                else:
                    if diff < 0:
                        res = dfs(i + 1, j, diff + 1)
                    elif j < m and not s2[j].isdigit() and s1[i] == s2[j]:
                        res = dfs(i + 1, j + 1, 0)
            memo[key] = res
            return res
        return dfs(0, 0, 0)