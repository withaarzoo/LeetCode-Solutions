func arrayChange(nums []int, operations [][]int) []int {
    pos := make(map[int]int, len(nums))
    for i, v := range nums {
        pos[v] = i
    }
    for _, op := range operations {
        oldVal, newVal := op[0], op[1]
        idx := pos[oldVal]
        nums[idx] = newVal
        delete(pos, oldVal)
        pos[newVal] = idx
    }
    return nums
}