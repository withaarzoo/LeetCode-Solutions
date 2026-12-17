func longestArithmetic(nums []int) int {
    n := len(nums)
    L := make([]int, n)
    R := make([]int, n)
    L[0] = 1
    L[1] = 2
    for i := 2; i < n; i++ {
        if nums[i]-nums[i-1] == nums[i-1]-nums[i-2] {
            L[i] = L[i-1] + 1
        } else {
            L[i] = 2
        }
    }
    R[n-1] = 1
    R[n-2] = 2
    for i := n - 3; i >= 0; i-- {
        if nums[i+1]-nums[i] == nums[i+2]-nums[i+1] {
            R[i] = R[i+1] + 1
        } else {
            R[i] = 2
        }
    }
    ans := 0
    for i := 0; i < n; i++ {
        if L[i] > ans {
            ans = L[i]
        }
    }
    for i := 0; i < n-1; i++ {
        if L[i]+1 > ans {
            ans = L[i] + 1
        }
    }
    for i := 1; i < n; i++ {
        if R[i]+1 > ans {
            ans = R[i] + 1
        }
    }
    for i := 1; i < n-1; i++ {
        if (nums[i+1]-nums[i-1])%2 != 0 {
            continue
        }
        d := (nums[i+1] - nums[i-1]) / 2
        left := 1
        if L[i-1] >= 2 && nums[i-1]-nums[i-2] == d {
            left = L[i-1]
        }
        right := 1
        if R[i+1] >= 2 && nums[i+2]-nums[i+1] == d {
            right = R[i+1]
        }
        if left+1+right > ans {
            ans = left + 1 + right
        }
    }
    return ans
}