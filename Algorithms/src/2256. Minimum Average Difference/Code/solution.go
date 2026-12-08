func minimumAverageDifference(nums []int) int {
    n := len(nums)
    var total int64
    for _, x := range nums {
        total += int64(x)
    }
    var left int64
    minDiff := int64(1<<63 - 1)
    ans := 0
    for i := 0; i < n; i++ {
        left += int64(nums[i])
        leftAvg := left / int64(i+1)
        var rightAvg int64
        if i != n-1 {
            rightAvg = (total - left) / int64(n-i-1)
        }
        diff := leftAvg - rightAvg
        if diff < 0 {
            diff = -diff
        }
        if diff < minDiff {
            minDiff = diff
            ans = i
        }
    }
    return ans
}