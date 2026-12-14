class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    removeDuplicates(nums) {
        const unique = Array.from(new Set(nums)).sort((a, b) => a - b);
        console.log(nums);
        console.log(unique);
        for(let i = 0; i < unique.length; i++) {
            console.log(nums[i], unique[i]);
            nums[i] = unique[i];
        }
        console.log('new nums: ' + nums);
        return unique.length;
    }
}
