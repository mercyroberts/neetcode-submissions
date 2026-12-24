class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    maximumSubarraySum(nums, k) {
        let sum = 0;
        let maxSum = 0;
        let count = new Map()

        for(let i = 0; i < nums.length; i++){
            count.set(nums[i], (count.get(nums[i]) || 0) + 1)
            sum += nums[i]

            if(i >= k){
                let left = nums[i - k]
                sum -= left
                count.set(left, count.get(left) - 1)
                if(count.get(left) === 0) count.delete(left)
            }

            if(count.size === k){
                maxSum = Math.max(sum, maxSum)
            }
        }
        return maxSum
    }
}
