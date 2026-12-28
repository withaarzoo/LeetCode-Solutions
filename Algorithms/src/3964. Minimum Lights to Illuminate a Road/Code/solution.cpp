class Solution {
public:
    int minLights(vector<int>& lights) {
        int n = lights.size();
        vector<int> diff(n + 1, 0);
        for (int i = 0; i < n; ++i) {
            if (lights[i] > 0) {
                int L = max(0, i - lights[i]);
                int R = min(n - 1, i + lights[i]);
                diff[L]++;
                diff[R + 1]--;
            }
        }
        vector<bool> covered(n, false);
        int cur = 0;
        for (int i = 0; i < n; ++i) {
            cur += diff[i];
            covered[i] = cur > 0;
        }
        int ans = 0;
        int i = 0;
        while (i < n) {
            if (covered[i]) {
                ++i;
                continue;
            }
            int place = min(n - 1, i + 1);
            ++ans;
            int right = min(n - 1, place + 1);
            i = right + 1;
        }
        return ans;
    }
};