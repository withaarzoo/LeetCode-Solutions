class Solution:
    def flipLights(self, n: int, presses: int) -> int:
        states = set()
        for mask in range(16):
            ones = bin(mask).count('1')
            if presses < ones or (presses - ones) % 2 != 0:
                continue
            s = ['1'] * n
            for i in range(n):
                flips = 0
                if mask & 1:
                    flips += 1
                if (mask & 2) and (i % 2 == 1):
                    flips += 1
                if (mask & 4) and (i % 2 == 0):
                    flips += 1
                if (mask & 8) and (i % 3 == 0):
                    flips += 1
                if flips % 2:
                    s[i] = '0'
            states.add(''.join(s))
        return len(states)