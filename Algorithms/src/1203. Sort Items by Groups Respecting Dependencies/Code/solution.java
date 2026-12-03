class Solution {
    public int[] sortItems(int n, int m, int[] group, List<List<Integer>> beforeItems) {
        int newGroup = m;
        for (int i = 0; i < n; i++) {
            if (group[i] == -1) group[i] = newGroup++;
        }
        List<List<Integer>> groupGraph = new ArrayList<>();
        List<List<Integer>> itemGraph = new ArrayList<>();
        for (int i = 0; i < newGroup; i++) groupGraph.add(new ArrayList<>());
        for (int i = 0; i < n; i++) itemGraph.add(new ArrayList<>());
        int[] groupInd = new int[newGroup];
        int[] itemInd = new int[n];
        List<List<Integer>> groupItems = new ArrayList<>();
        for (int i = 0; i < newGroup; i++) groupItems.add(new ArrayList<>());
        for (int i = 0; i < n; i++) {
            groupItems.get(group[i]).add(i);
            for (int pre : beforeItems.get(i)) {
                if (group[pre] == group[i]) {
                    itemGraph.get(pre).add(i);
                    itemInd[i]++;
                } else {
                    groupGraph.get(group[pre]).add(group[i]);
                    groupInd[group[i]]++;
                }
            }
        }
        List<Integer> allGroups = new ArrayList<>();
        for (int i = 0; i < newGroup; i++) allGroups.add(i);
        List<Integer> groupOrder = topo(groupGraph, groupInd, allGroups);
        if (groupOrder.isEmpty()) return new int[0];
        List<Integer> ans = new ArrayList<>();
        for (int g : groupOrder) {
            List<Integer> items = groupItems.get(g);
            List<Integer> itemOrder = topo(itemGraph, itemInd, items);
            if (itemOrder.size() != items.size()) return new int[0];
            ans.addAll(itemOrder);
        }
        int[] res = new int[ans.size()];
        for (int i = 0; i < ans.size(); i++) res[i] = ans.get(i);
        return res;
    }
    private List<Integer> topo(List<List<Integer>> g, int[] ind, List<Integer> nodes) {
        Queue<Integer> q = new LinkedList<>();
        for (int u : nodes) if (ind[u] == 0) q.offer(u);
        List<Integer> order = new ArrayList<>();
        while (!q.isEmpty()) {
            int u = q.poll();
            order.add(u);
            for (int v : g.get(u)) {
                if (--ind[v] == 0) q.offer(v);
            }
        }
        return order.size() == nodes.size() ? order : new ArrayList<>();
    }
}