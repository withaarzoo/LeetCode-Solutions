class Solution {
public:
    long long subArrayRanges(vector<int>& nums) {
        int n = nums.size();
        vector<int> prevG(n, -1), nextG(n, n), prevS(n, -1), nextS(n, n);
        stack<int> st;
        for (int i = 0; i < n; ++i) {
            while (!st.empty() && nums[st.top()] < nums[i]) st.pop();
            if (!st.empty()) prevG[i] = st.top();
            st.push(i);
        }
        while (!st.empty()) st.pop();
        for (int i = n - 1; i >= 0; --i) {
            while (!st.empty() && nums[st.top()] <= nums[i]) st.pop();
            if (!st.empty()) nextG[i] = st.top();
            st.push(i);
        }
        while (!st.empty()) st.pop();
        for (int i = 0; i < n; ++i) {
            while (!st.empty() && nums[st.top()] > nums[i]) st.pop();
            if (!st.empty()) prevS[i] = st.top();
            st.push(i);
        }
        while (!st.empty()) st.pop();
        for (int i = n - 1; i >= 0; --i) {
            while (!st.empty() && nums[st.top()] >= nums[i]) st.pop();
            if (!st.empty()) nextS[i] = st.top();
            st.push(i);
        }
        long long ans = 0;
        for (int i = 0; i < n; ++i) {
            long long maxCnt = (long long)(i - prevG[i]) * (nextG[i] - i);
            long long minCnt = (long long)(i - prevS[i]) * (nextS[i] - i);
            ans += nums[i] * maxCnt - nums[i] * minCnt;
        }
        return ans;
    }
};