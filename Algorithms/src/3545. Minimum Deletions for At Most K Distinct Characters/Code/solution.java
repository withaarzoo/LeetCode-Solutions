class Solution {
    public int minDeletion(String s, int k) {
        int[] freq = new int[26];
        for (char c : s.toCharArray()) freq[c - 'a']++;
        List<Integer> counts = new ArrayList<>();
        for (int f : freq) if (f > 0) counts.add(f);
        Collections.sort(counts);
        int d = counts.size() - k;
        if (d <= 0) return 0;
        int ans = 0;
        for (int i = 0; i < d; i++) ans += counts.get(i);
        return ans;
    }
}