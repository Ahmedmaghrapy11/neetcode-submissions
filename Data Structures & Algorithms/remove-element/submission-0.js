class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums, val) {
        const tmp = [];
        for(let num of nums) {
            if(num !== val) {
                tmp.push(num);
            }
        }
        for(let i = 0; i < nums.length; i++) {
            nums[i] = tmp[i];
        }
        return tmp.length;
    }
}
