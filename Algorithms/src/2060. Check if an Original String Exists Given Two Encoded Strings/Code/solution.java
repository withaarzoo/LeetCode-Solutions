class Solution {
    public boolean possiblyEquals(String s1, String s2) {
        int n = s1.length(), m = s2.length();
        Map<Long, Boolean> memo = new HashMap<>();
        return dfs(s1, s2, 0, 0, 0, n, m, memo);
    }
    private boolean dfs(String s1, String s2, int i, int j, int diff, int n, int m, Map<Long, Boolean> memo) {
        if (i == n && j == m) return diff == 0;
        long key = ((long)i << 40) | ((long)j << 20) | (diff + 1000);
        if (memo.containsKey(key)) return memo.get(key);
        boolean res = false;
        if (diff >= 0 && j < m) {
            if (Character.isDigit(s2.charAt(j))) {
                int num = 0;
                for (int t = j; t < m && Character.isDigit(s2.charAt(t)); t++) {
                    num = num * 10 + (s2.charAt(t) - '0');
                    if (dfs(s1, s2, i, t + 1, diff - num, n, m, memo)) {
                        res = true;
                        break;
                    }
                }
            } else {
                if (diff > 0) res = dfs(s1, s2, i, j + 1, diff - 1, n, m, memo);
                else if (i < n && !Character.isDigit(s1.charAt(i)) && s1.charAt(i) == s2.charAt(j))
                    res = dfs(s1, s2, i + 1, j + 1, 0, n, m, memo);
            }
        }
        if (!res && diff <= 0 && i < n) {
            if (Character.isDigit(s1.charAt(i))) {
                int num = 0;
                for (int t = i; t < n && Character.isDigit(s1.charAt(t)); t++) {
                    num = num * 10 + (s1.charAt(t) - '0');
                    if (dfs(s1, s2, t + 1, j, diff + num, n, m, memo)) {
                        res = true;
                        break;
                    }
                }
            } else {
                if (diff < 0) res = dfs(s1, s2, i + 1, j, diff + 1, n, m, memo);
                else if (j < m && !Character.isDigit(s2.charAt(j)) && s1.charAt(i) == s2.charAt(j))
                    res = dfs(s1, s2, i + 1, j + 1, 0, n, m, memo);
            }
        }
        memo.put(key, res);
        return res;
    }
}