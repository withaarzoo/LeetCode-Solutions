class Solution {
public:
    long long appealSum(string s) {
        vector<int> last(26, -1);
        long long ans = 0, curr = 0;
        for (int i = 0; i < (int)s.size(); i++) {
            int c = s[i] - 'a';
            curr -= last[c] + 1;
            last[c] = i;
            curr += last[c] + 1;
            ans += curr;
        }
        return ans;
    }
};