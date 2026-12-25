class Solution {
    public int flipLights(int n, int presses) {
        Set<String> states = new HashSet<>();
        for (int mask = 0; mask < 16; mask++) {
            int ones = Integer.bitCount(mask);
            if (presses < ones || (presses - ones) % 2 != 0) continue;
            char[] s = new char[n];
            Arrays.fill(s, '1');
            for (int i = 0; i < n; i++) {
                int flips = 0;
                if ((mask & 1) != 0) flips++;
                if ((mask & 2) != 0 && (i % 2 == 1)) flips++;
                if ((mask & 4) != 0 && (i % 2 == 0)) flips++;
                if ((mask & 8) != 0 && (i % 3 == 0)) flips++;
                if (flips % 2 != 0) s[i] = '0';
            }
            states.add(new String(s));
        }
        return states.size();
    }
}