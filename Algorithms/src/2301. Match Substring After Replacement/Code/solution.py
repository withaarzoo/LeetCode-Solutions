class Solution:
    def matchReplacement(self, s: str, sub: str, mappings: list[list[str]]) -> bool:
        can = [[False] * 128 for _ in range(128)]
        for m in mappings:
            can[ord(m[0])][ord(m[1])] = True
        n, m = len(s), len(sub)
        for i in range(n - m + 1):
            ok = True
            for j in range(m):
                a, b = ord(sub[j]), ord(s[i + j])
                if a != b and not can[a][b]:
                    ok = False
                    break
            if ok:
                return True
        return False