func maxProduct(nums []int) int64 {
    var first, second int64
    for _, x := range nums {
        v := int64(x)
        if v < 0 {
            v = -v
        }
        if v > first {
            second = first
            first = v
        } else if v > second {
            second = v
        }
    }
    return first * second * 100000
}