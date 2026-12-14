class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        const memo = new Map();
        return this.helper(n, memo);
    }

    helper(n, memo) {
        if(n === 1) return 1;
        if(n === 2) return 2;
        
        if(memo.has(n)){
            return memo.get(n);
        }

        const result = this.helper(n - 1, memo) + this.helper(n - 2, memo);
        memo.set(n, result);
        return result;
    }
}
