class Solution:
    def minimumAverageDifference(self, nums: list[int]) -> int:
        n = len(nums)
        total = sum(nums)
        left = 0
        min_diff = float('inf')
        ans = 0
        for i in range(n):
            left += nums[i]
            left_avg = left // (i + 1)
            right_avg = 0
            if i != n - 1:
                right_avg = (total - left) // (n - i - 1)
            diff = abs(left_avg - right_avg)
            if diff < min_diff:
                min_diff = diff
                ans = i
        return ans