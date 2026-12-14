class Solution {
    public boolean hasDuplicate(int[] nums) {
        HashMap<Integer, Integer> hashMap = new HashMap<>();
        for (int n : nums) {
            if (!hashMap.containsKey(n)) {
                hashMap.put(n, 1);
            }
            else {
                return true;
            }
        }
        return false;
    }
}