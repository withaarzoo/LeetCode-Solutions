class Solution {
public:
    int minimumBuckets(string hamsters) {
        int n = hamsters.size();
        vector<char> s(hamsters.begin(), hamsters.end());
        int ans = 0;
        for (int i = 0; i < n; ++i) {
            if (s[i] == 'H') {
                if ((i > 0 && s[i - 1] == 'B') || (i + 1 < n && s[i + 1] == 'B')) {
                    continue;
                }
                if (i + 1 < n && s[i + 1] == '.') {
                    s[i + 1] = 'B';
                    ++ans;
                } else if (i > 0 && s[i - 1] == '.') {
                    s[i - 1] = 'B';
                    ++ans;
                } else {
                    return -1;
                }
            }
        }
        return ans;
    }
};