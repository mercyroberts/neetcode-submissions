class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */

    // topKFrequent(nums, k){
    //     let count = {}
    //     for(let i = 0; i < nums.length; i++){
    //         count[nums[i]] = (count[nums[i]] || 0) + 1;
    //     }

    //     let entries = Object.entries(count).sort((a,b) => b[1] - a[1]);

    //     let result = [];
    //     for(let i = 0; i < k; i++){
    //         result.push(Number(entries[i][0]))
    //     }
    //     return result;
    // }

    // topKFrequent(nums, k) {
    //     let count = {};
    //     for(let i = 0; i < nums.length; i++){
    //         count[nums[i]] = (count[nums[i]] || 0) + 1;
    //     }

    //     let entries = Object.entries(count).
    //     sort((a,b) => b[1] - a[1]);

    //     let result = [];
    //     for(let i = 0; i < k; i++){
    //         result.push(Number(entries[i][0]));
    //     }
    //     return result;
    // }

    topKFrequent(nums, k){
        let count = {}

        for(let i = 0; i < nums.length; i++){
            count[nums[i]] = (count[nums[i]] || 0 ) + 1;
        }

        let bucket = []
        for(let i =0; i <= nums.length; i++){
            bucket.push([])
        }

        let result = [];
        for(const num in count){
            bucket[count[num]].push(Number(num))
        }

        for(let i = nums.length; i > 0; i--){
            for(let num of bucket[i]){
                result.push(num)
                if(result.length === k){
                    return result
                }
            }
        }
    }

    // topKFrequent(nums, k){
    //     let count = {}

    //     for(let i = 0; i < nums.length; i++){
    //         count[nums[i]] = (count[nums[i]] || 0 ) + 1;
    //     }

    //     let result = [];
    //     let entries = Object.entries(count).sort((a,b) => b[1] - a[1]);
        
    //     for(let i = 0; i < k; i++){
    //         result.push(Number(entries[i][0]))
    //     }
    //     return result
    // }
}
