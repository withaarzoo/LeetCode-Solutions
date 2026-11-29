class Solution {
    public boolean[] friendRequests(int n, int[][] restrictions, int[][] requests) {
        int[] parent = new int[n];
        int[] rank = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        boolean[] ans = new boolean[requests.length];
        for (int i = 0; i < requests.length; i++) {
            int u = requests[i][0], v = requests[i][1];
            int pu = find(parent, u), pv = find(parent, v);
            if (pu == pv) {
                ans[i] = true;
                continue;
            }
            boolean ok = true;
            for (int[] r : restrictions) {
                int x = find(parent, r[0]), y = find(parent, r[1]);
                if ((x == pu && y == pv) || (x == pv && y == pu)) {
                    ok = false;
                    break;
                }
            }
            if (ok) {
                unite(parent, rank, u, v);
                ans[i] = true;
            } else {
                ans[i] = false;
            }
        }
        return ans;
    }
    private int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
    private void unite(int[] parent, int[] rank, int a, int b) {
        a = find(parent, a); b = find(parent, b);
        if (a == b) return;
        if (rank[a] < rank[b]) {
            int t = a; a = b; b = t;
        }
        parent[b] = a;
        if (rank[a] == rank[b]) rank[a]++;
    }
}