class Solution {
public:
    int minDeletion(string s, int k) {
        int freq[26] = {};
        for (char c : s) freq[c - 'a']++;
        vector<int> counts;
        for (int f : freq) if (f > 0) counts.push_back(f);
        sort(counts.begin(), counts.end());
        int d = (int)counts.size() - k;
        if (d <= 0) return 0;
        int ans = 0;
        for (int i = 0; i < d; i++) ans += counts[i];
        return ans;
    }
};