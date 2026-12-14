class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    removeDuplicates(nums) {
        let n = nums.length, r = 0, l = 0;
        while(r < n) {
            nums[l] = nums[r];
            while(r < n && nums[l] === nums[r]) {
                r++;
            }
            l++;
        }
        return l;
    }
}
