class Solution:
    def resultingString(self, s: str) -> str:
        st = []
        for c in s:
            if st:
                t = st[-1]
                d = abs(ord(t) - ord(c))
                if d == 1 or d == 25:
                    st.pop()
                    continue
            st.append(c)
        return ''.join(st)