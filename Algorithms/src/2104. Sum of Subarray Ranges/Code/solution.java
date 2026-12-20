class Solution {
    public long subArrayRanges(int[] nums) {
        int n = nums.length;
        int[] prevG = new int[n];
        int[] nextG = new int[n];
        int[] prevS = new int[n];
        int[] nextS = new int[n];
        Arrays.fill(prevG, -1);
        Arrays.fill(nextG, n);
        Arrays.fill(prevS, -1);
        Arrays.fill(nextS, n);
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && nums[st.peek()] < nums[i]) st.pop();
            if (!st.isEmpty()) prevG[i] = st.peek();
            st.push(i);
        }
        st.clear();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.isEmpty() && nums[st.peek()] <= nums[i]) st.pop();
            if (!st.isEmpty()) nextG[i] = st.peek();
            st.push(i);
        }
        st.clear();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && nums[st.peek()] > nums[i]) st.pop();
            if (!st.isEmpty()) prevS[i] = st.peek();
            st.push(i);
        }
        st.clear();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.isEmpty() && nums[st.peek()] >= nums[i]) st.pop();
            if (!st.isEmpty()) nextS[i] = st.peek();
            st.push(i);
        }
        long ans = 0;
        for (int i = 0; i < n; i++) {
            long maxCnt = (long)(i - prevG[i]) * (nextG[i] - i);
            long minCnt = (long)(i - prevS[i]) * (nextS[i] - i);
            ans += nums[i] * maxCnt - nums[i] * minCnt;
        }
        return ans;
    }
}