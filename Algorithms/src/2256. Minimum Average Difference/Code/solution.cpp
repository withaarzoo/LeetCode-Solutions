class Solution {
public:
    int minimumAverageDifference(vector<int>& nums) {
        int n = nums.size();
        long long total = 0;
        for (int x : nums) total += x;
        long long left = 0;
        long long minDiff = LLONG_MAX;
        int ans = 0;
        for (int i = 0; i < n; ++i) {
            left += nums[i];
            long long leftAvg = left / (i + 1);
            long long rightAvg = 0;
            if (i != n - 1) {
                rightAvg = (total - left) / (n - i - 1);
            }
            long long diff = abs(leftAvg - rightAvg);
            if (diff < minDiff) {
                minDiff = diff;
                ans = i;
            }
        }
        return ans;
    }
};