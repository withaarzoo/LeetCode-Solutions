func subArrayRanges(nums []int) int64 {
    n := len(nums)
    prevG := make([]int, n)
    nextG := make([]int, n)
    prevS := make([]int, n)
    nextS := make([]int, n)
    for i := range prevG {
        prevG[i] = -1
        nextG[i] = n
        prevS[i] = -1
        nextS[i] = n
    }
    st := []int{}
    for i := 0; i < n; i++ {
        for len(st) > 0 && nums[st[len(st)-1]] < nums[i] {
            st = st[:len(st)-1]
        }
        if len(st) > 0 {
            prevG[i] = st[len(st)-1]
        }
        st = append(st, i)
    }
    st = st[:0]
    for i := n - 1; i >= 0; i-- {
        for len(st) > 0 && nums[st[len(st)-1]] <= nums[i] {
            st = st[:len(st)-1]
        }
        if len(st) > 0 {
            nextG[i] = st[len(st)-1]
        }
        st = append(st, i)
    }
    st = st[:0]
    for i := 0; i < n; i++ {
        for len(st) > 0 && nums[st[len(st)-1]] > nums[i] {
            st = st[:len(st)-1]
        }
        if len(st) > 0 {
            prevS[i] = st[len(st)-1]
        }
        st = append(st, i)
    }
    st = st[:0]
    for i := n - 1; i >= 0; i-- {
        for len(st) > 0 && nums[st[len(st)-1]] >= nums[i] {
            st = st[:len(st)-1]
        }
        if len(st) > 0 {
            nextS[i] = st[len(st)-1]
        }
        st = append(st, i)
    }
    var ans int64
    for i := 0; i < n; i++ {
        maxCnt := int64(i-prevG[i]) * int64(nextG[i]-i)
        minCnt := int64(i-prevS[i]) * int64(nextS[i]-i)
        ans += int64(nums[i])*maxCnt - int64(nums[i])*minCnt
    }
    return ans
}