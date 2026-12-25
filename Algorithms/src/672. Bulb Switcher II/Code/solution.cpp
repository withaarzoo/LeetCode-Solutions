class Solution {
public:
    int flipLights(int n, int presses) {
        set<string> states;
        for (int mask = 0; mask < 16; ++mask) {
            int ones = __builtin_popcount(mask);
            if (presses < ones || (presses - ones) % 2 != 0) continue;
            string s(n, '1');
            for (int i = 0; i < n; ++i) {
                int flips = 0;
                if (mask & 1) flips++;
                if ((mask & 2) && (i % 2 == 1)) flips++;
                if ((mask & 4) && (i % 2 == 0)) flips++;
                if ((mask & 8) && (i % 3 == 0)) flips++;
                if (flips % 2) s[i] = '0';
            }
            states.insert(s);
        }
        return states.size();
    }
};