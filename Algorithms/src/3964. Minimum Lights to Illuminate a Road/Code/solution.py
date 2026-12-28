class Solution:
    def minLights(self, lights: list[int]) -> int:
        n = len(lights)
        diff = [0] * (n + 1)
        for i in range(n):
            if lights[i] > 0:
                L = max(0, i - lights[i])
                R = min(n - 1, i + lights[i])
                diff[L] += 1
                diff[R + 1] -= 1
        covered = [False] * n
        cur = 0
        for i in range(n):
            cur += diff[i]
            covered[i] = cur > 0
        ans = 0
        i = 0
        while i < n:
            if covered[i]:
                i += 1
                continue
            place = min(n - 1, i + 1)
            ans += 1
            right = min(n - 1, place + 1)
            i = right + 1
        return ans