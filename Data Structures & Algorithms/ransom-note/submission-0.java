class Solution {
    public boolean canConstruct(String ransomNote, String magazine) {
        int[] ransomeNotFreq = new int[26];
        int[] magazineFreq = new int[26];
        for (int i = 0; i < ransomNote.length(); i++) {
            char c = ransomNote.charAt(i);
            ransomeNotFreq[c - 'a']++;
        }
        for (int i = 0; i < magazine.length(); i++) {
            char c = magazine.charAt(i);
            magazineFreq[c - 'a']++;
        }
        for (int i = 0; i < 26; i++) {
            if (ransomeNotFreq[i] > magazineFreq[i]) return false;
        }
        return true;
    }
}