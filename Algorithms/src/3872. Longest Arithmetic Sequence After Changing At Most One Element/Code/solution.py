class Solution:
    def longestArithmetic(self, nums: List[int]) -> int:
        n = len(nums)
        L = [0] * n
        R = [0] * n
        L[0] = 1
        L[1] = 2
        for i in range(2, n):
            if nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2]:
                L[i] = L[i - 1] + 1
            else:
                L[i] = 2
        R[n - 1] = 1
        R[n - 2] = 2
        for i in range(n - 3, -1, -1):
            if nums[i + 1] - nums[i] == nums[i + 2] - nums[i + 1]:
                R[i] = R[i + 1] + 1
            else:
                R[i] = 2
        ans = 0
        for i in range(n):
            ans = max(ans, L[i])
        for i in range(n - 1):
            ans = max(ans, L[i] + 1)
        for i in range(1, n):
            ans = max(ans, R[i] + 1)
        for i in range(1, n - 1):
            if (nums[i + 1] - nums[i - 1]) % 2 != 0:
                continue
            d = (nums[i + 1] - nums[i - 1]) // 2
            left = 1
            if L[i - 1] >= 2 and nums[i - 1] - nums[i - 2] == d:
                left = L[i - 1]
            right = 1
            if R[i + 1] >= 2 and nums[i + 2] - nums[i + 1] == d:
                right = R[i + 1]
            ans = max(ans, left + 1 + right)
        return ans