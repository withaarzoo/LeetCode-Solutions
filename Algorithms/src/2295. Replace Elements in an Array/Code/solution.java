class Solution {
    public int[] arrayChange(int[] nums, int[][] operations) {
        Map<Integer, Integer> pos = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            pos.put(nums[i], i);
        }
        for (int[] op : operations) {
            int oldVal = op[0];
            int newVal = op[1];
            int idx = pos.get(oldVal);
            nums[idx] = newVal;
            pos.remove(oldVal);
            pos.put(newVal, idx);
        }
        return nums;
    }
}