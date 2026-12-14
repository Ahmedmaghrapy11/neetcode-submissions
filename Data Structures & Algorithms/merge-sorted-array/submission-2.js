class Solution {
    /**
     * @param {number[]} nums1
     * @param {number} m
     * @param {number[]} nums2
     * @param {number} n
     * @return {void} Do not return anything, modify nums1 in-place instead.
     */
    merge(nums1, m, nums2, n) {
        let last = m + n -1;
        
        while (n > 0 && m > 0) {
            console.log("last: " + last, ", n: " + n, ", m: " + m);
            nums1[last--] = nums1[m - 1] >= nums2[n - 1] ? nums1[m-- - 1]: nums2[n-- - 1];
        }

        while (n > 0) {
            nums1[last--] = nums2[n-- - 1];
        }
    }
}
