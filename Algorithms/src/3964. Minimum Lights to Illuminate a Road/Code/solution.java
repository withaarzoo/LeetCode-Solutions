class Solution {
    public int minLights(int[] lights) {
        int n = lights.length;
        int[] diff = new int[n + 1];
        for (int i = 0; i < n; i++) {
            if (lights[i] > 0) {
                int L = Math.max(0, i - lights[i]);
                int R = Math.min(n - 1, i + lights[i]);
                diff[L]++;
                diff[R + 1]--;
            }
        }
        boolean[] covered = new boolean[n];
        int cur = 0;
        for (int i = 0; i < n; i++) {
            cur += diff[i];
            covered[i] = cur > 0;
        }
        int ans = 0;
        int i = 0;
        while (i < n) {
            if (covered[i]) {
                i++;
                continue;
            }
            int place = Math.min(n - 1, i + 1);
            ans++;
            int right = Math.min(n - 1, place + 1);
            i = right + 1;
        }
        return ans;
    }
}