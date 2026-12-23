class Solution:
    def appealSum(self, s: str) -> int:
        last = [-1] * 26
        ans = curr = 0
        for i, ch in enumerate(s):
            c = ord(ch) - ord('a')
            curr -= last[c] + 1
            last[c] = i
            curr += last[c] + 1
            ans += curr
        return ans