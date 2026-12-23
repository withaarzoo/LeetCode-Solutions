class Solution {
    public long appealSum(String s) {
        int[] last = new int[26];
        Arrays.fill(last, -1);
        long ans = 0, curr = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'a';
            curr -= last[c] + 1;
            last[c] = i;
            curr += last[c] + 1;
            ans += curr;
        }
        return ans;
    }
}