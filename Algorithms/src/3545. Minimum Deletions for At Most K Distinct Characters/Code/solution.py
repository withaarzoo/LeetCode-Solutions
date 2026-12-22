class Solution:
    def minDeletion(self, s: str, k: int) -> int:
        freq = [0] * 26
        for c in s:
            freq[ord(c) - 97] += 1
        counts = [f for f in freq if f > 0]
        counts.sort()
        d = len(counts) - k
        if d <= 0:
            return 0
        return sum(counts[:d])