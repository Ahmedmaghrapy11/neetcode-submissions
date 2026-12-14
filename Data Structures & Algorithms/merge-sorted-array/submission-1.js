class Solution {
    /**
     * @param {number[]} nums1
     * @param {number} m
     * @param {number[]} nums2
     * @param {number} n
     * @return {void} Do not return anything, modify nums1 in-place instead.
     */
    merge(nums1, m, nums2, n) {
        // copy to temp array.
        const nums1Copy = nums1.slice(0, m);
        let i = 0, j = 0, idx = 0;
        // inside original nums1.
        while(idx < m + n) {
            // nums2 is empty or element from copied array is less than element from nums2.
            if (j >= n || (i < m && nums1Copy[i] <= nums2[j])) {
                nums1[idx++] = nums1Copy[i++];
            }
            // nums2 has elements
            else {
                nums1[idx++] = nums2[j++];
            }
        }
    }
}
