class Solution:
    def isPrefixString(self, s: str, words: list[str]) -> bool:
        i = 0
        n = len(s)
        for w in words:
            length = len(w)
            if i + length > n:
                return False
            for j in range(length):
                if s[i + j] != w[j]:
                    return False
            i += length
            if i == n:
                return True
        return False