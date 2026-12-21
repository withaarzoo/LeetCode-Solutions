class Solution {
public:
    bool possiblyEquals(string s1, string s2) {
        int n = s1.size(), m = s2.size();
        unordered_map<long long, bool> memo;
        auto key = [](int i, int j, int d) {
            return ((long long)i << 40) | ((long long)j << 20) | (unsigned int)(d + 1000);
        };
        function<bool(int, int, int)> dfs = [&](int i, int j, int diff) -> bool {
            if (i == n && j == m) return diff == 0;
            long long k = key(i, j, diff);
            if (memo.count(k)) return memo[k];
            bool res = false;
            if (diff >= 0 && j < m) {
                if (isdigit(s2[j])) {
                    int num = 0;
                    for (int t = j; t < m && isdigit(s2[t]); ++t) {
                        num = num * 10 + (s2[t] - '0');
                        if (dfs(i, t + 1, diff - num)) {
                            res = true;
                            break;
                        }
                    }
                } else {
                    if (diff > 0) res = dfs(i, j + 1, diff - 1);
                    else if (i < n && !isdigit(s1[i]) && s1[i] == s2[j]) res = dfs(i + 1, j + 1, 0);
                }
            }
            if (!res && diff <= 0 && i < n) {
                if (isdigit(s1[i])) {
                    int num = 0;
                    for (int t = i; t < n && isdigit(s1[t]); ++t) {
                        num = num * 10 + (s1[t] - '0');
                        if (dfs(t + 1, j, diff + num)) {
                            res = true;
                            break;
                        }
                    }
                } else {
                    if (diff < 0) res = dfs(i + 1, j, diff + 1);
                    else if (j < m && !isdigit(s2[j]) && s1[i] == s2[j]) res = dfs(i + 1, j + 1, 0);
                }
            }
            return memo[k] = res;
        };
        return dfs(0, 0, 0);
    }
};