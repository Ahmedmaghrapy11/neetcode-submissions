class Solution {
    public boolean isAnagram(String s, String t) {
        char[] arrS = s.toCharArray();
        char[] arrT = t.toCharArray();
        Arrays.sort(arrS);
        Arrays.sort(arrT);
        String sortedS = new String(arrS);
        String sortedT = new String(arrT);
        if (sortedS.equals(sortedT)) return true;
        return false;
    }
}
