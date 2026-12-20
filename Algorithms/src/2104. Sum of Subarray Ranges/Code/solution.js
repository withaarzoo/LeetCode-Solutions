/**
 * @param {number[]} nums
 * @return {number}
 */
var subArrayRanges = function(nums) {
    const n = nums.length;
    const prevG = new Array(n).fill(-1);
    const nextG = new Array(n).fill(n);
    const prevS = new Array(n).fill(-1);
    const nextS = new Array(n).fill(n);
    const st = [];
    for (let i = 0; i < n; i++) {
        while (st.length && nums[st[st.length - 1]] < nums[i]) st.pop();
        if (st.length) prevG[i] = st[st.length - 1];
        st.push(i);
    }
    st.length = 0;
    for (let i = n - 1; i >= 0; i--) {
        while (st.length && nums[st[st.length - 1]] <= nums[i]) st.pop();
        if (st.length) nextG[i] = st[st.length - 1];
        st.push(i);
    }
    st.length = 0;
    for (let i = 0; i < n; i++) {
        while (st.length && nums[st[st.length - 1]] > nums[i]) st.pop();
        if (st.length) prevS[i] = st[st.length - 1];
        st.push(i);
    }
    st.length = 0;
    for (let i = n - 1; i >= 0; i--) {
        while (st.length && nums[st[st.length - 1]] >= nums[i]) st.pop();
        if (st.length) nextS[i] = st[st.length - 1];
        st.push(i);
    }
    let ans = 0;
    for (let i = 0; i < n; i++) {
        const maxCnt = (i - prevG[i]) * (nextG[i] - i);
        const minCnt = (i - prevS[i]) * (nextS[i] - i);
        ans += nums[i] * maxCnt - nums[i] * minCnt;
    }
    return ans;
};