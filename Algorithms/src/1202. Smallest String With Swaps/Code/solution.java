class Solution {
    public String smallestStringWithSwaps(String s, List<List<Integer>> pairs) {
        int n = s.length();
        int[] parent = new int[n];
        int[] rank = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        for (List<Integer> p : pairs) {
            union(parent, rank, p.get(0), p.get(1));
        }
        Map<Integer, List<Character>> chars = new HashMap<>();
        Map<Integer, List<Integer>> indices = new HashMap<>();
        for (int i = 0; i < n; i++) {
            int root = find(parent, i);
            chars.computeIfAbsent(root, k -> new ArrayList<>()).add(s.charAt(i));
            indices.computeIfAbsent(root, k -> new ArrayList<>()).add(i);
        }
        char[] arr = s.toCharArray();
        for (int root : chars.keySet()) {
            List<Character> ch = chars.get(root);
            List<Integer> idx = indices.get(root);
            Collections.sort(ch);
            Collections.sort(idx);
            for (int i = 0; i < ch.size(); i++) {
                arr[idx.get(i)] = ch.get(i);
            }
        }
        return new String(arr);
    }
    private int find(int[] parent, int x) {
        if (parent[x] != x) parent[x] = find(parent, parent[x]);
        return parent[x];
    }
    private void union(int[] parent, int[] rank, int x, int y) {
        int px = find(parent, x), py = find(parent, y);
        if (px == py) return;
        if (rank[px] < rank[py]) {
            parent[px] = py;
        } else if (rank[px] > rank[py]) {
            parent[py] = px;
        } else {
            parent[py] = px;
            rank[px]++;
        }
    }
}