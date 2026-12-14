class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        const ans = new Array();
        for(let i = 0; i < 2; i++) {
            for(const element of nums) {
                ans.push(element);
            }
        }
        return ans;
    }
}
