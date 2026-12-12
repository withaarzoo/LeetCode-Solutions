class Solution {
    public long maxProduct(int[] nums) {
        long first = 0, second = 0;
        for (int x : nums) {
            long v = Math.abs((long)x);
            if (v > first) {
                second = first;
                first = v;
            } else if (v > second) {
                second = v;
            }
        }
        return first * second * 100000L;
    }
}