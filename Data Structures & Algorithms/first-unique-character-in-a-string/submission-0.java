class Solution {
    public int firstUniqChar(String s) {
        int[] frequencyArr = new int[26];
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            frequencyArr[c - 'a']++;
        }
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (frequencyArr[c - 'a'] == 1) return i;
        }
        return -1;
    }
}