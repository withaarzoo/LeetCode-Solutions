class Solution {
public:
    bool canMakeSubsequence(string s, string t) {
        int n = s.size(), m = t.size();
        if (n > m) return false;
        vector<int> left(n + 1), right(n + 1);
        left[0] = -1;
        int j = 0;
        for (int i = 0; i < n; ++i) {
            while (j < m && t[j] != s[i]) ++j;
            if (j == m) left[i + 1] = m;
            else {
                left[i + 1] = j;
                ++j;
            }
        }
        right[n] = m;
        j = m - 1;
        for (int i = n - 1; i >= 0; --i) {
            while (j >= 0 && t[j] != s[i]) --j;
            if (j < 0) right[i] = -1;
            else {
                right[i] = j;
                --j;
            }
        }
        if (left[n] < m) return true;
        for (int i = 0; i < n; ++i) {
            if (left[i] < right[i + 1] - 1) return true;
        }
        return false;
    }
};