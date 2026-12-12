class Solution {
public:
    long long maxProduct(vector<int>& nums) {
        long long first = 0, second = 0;
        for (int x : nums) {
            long long v = abs((long long)x);
            if (v > first) {
                second = first;
                first = v;
            } else if (v > second) {
                second = v;
            }
        }
        return first * second * 100000LL;
    }
};