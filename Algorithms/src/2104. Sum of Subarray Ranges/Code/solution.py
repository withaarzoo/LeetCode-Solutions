class Solution:
    def subArrayRanges(self, nums: list[int]) -> int:
        n = len(nums)
        prevG = [-1] * n
        nextG = [n] * n
        prevS = [-1] * n
        nextS = [n] * n
        st = []
        for i in range(n):
            while st and nums[st[-1]] < nums[i]:
                st.pop()
            if st:
                prevG[i] = st[-1]
            st.append(i)
        st.clear()
        for i in range(n - 1, -1, -1):
            while st and nums[st[-1]] <= nums[i]:
                st.pop()
            if st:
                nextG[i] = st[-1]
            st.append(i)
        st.clear()
        for i in range(n):
            while st and nums[st[-1]] > nums[i]:
                st.pop()
            if st:
                prevS[i] = st[-1]
            st.append(i)
        st.clear()
        for i in range(n - 1, -1, -1):
            while st and nums[st[-1]] >= nums[i]:
                st.pop()
            if st:
                nextS[i] = st[-1]
            st.append(i)
        ans = 0
        for i in range(n):
            maxCnt = (i - prevG[i]) * (nextG[i] - i)
            minCnt = (i - prevS[i]) * (nextS[i] - i)
            ans += nums[i] * maxCnt - nums[i] * minCnt
        return ans