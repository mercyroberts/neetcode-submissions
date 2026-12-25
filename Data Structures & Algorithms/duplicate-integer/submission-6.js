class Solution {
    /**
     * @param {number[]}
     * @return {boolean}
     */

    hasDuplicate(nums){
        let seen = new Set()

        for(let i = 0; i < nums.length; i++){
            if(seen.has(nums[i])){
                return true
            }
            seen.add(nums[i])
        }
        return false
    }

    // hasDuplicate(nums){
    //     nums.sort();
    //     let foundDup = false;

    //     for(let i = 0; i < nums.length -1; i++){
    //         if(nums[i] == nums[i+1]) { 
    //         foundDup = true
    //         break;
    //         }
    //     }
    //     return foundDup;
    // }
    // hasDuplicate(nums) {
    //     const array = new Set();
    //     for (let i = 0; i < nums.length; i++){
    //         if (array.has(nums[i])){
    //             return true;
    //         }
    //             array.add(nums[i])
    //     }
    //     return false;
    // }
    // hasDuplicate(nums) {
    //     const hasDupe = new Set(nums);

    //     if (hasDupe.size !== nums.length){
    //         return true
    //     }
    //     return false
    // }

    // hasDuplicate(nums){
    //     nums.sort()
    //     let foundDup = false

    //     for(let i=0; i < nums.length - 1; i++){
    //         if(nums[i] == nums[i+1]){
    //             foundDup = true
    //             break
    //         }
    //     }
    //     return foundDup
    // }

    // hasDuplicate(nums){
    //     // just initialising length for clear reading
    //     const len = nums.length;
    //     for(let i = 0; i < len; i++){
    //         nums.sort();
    //         if(nums[i] == nums[i + 1]){
    //             return true;
    //         }
    //     }
    //     return false
    // }

    // hasDuplicate(nums){
    //     let map = new Set();
    //     for(let i = 0; i < nums.length; i++){
    //         if(map.has(nums[i])){
    //             return true
    //         }else{
    //             map.add(nums[i])
    //         }
    //     }
    //     return false
    // }

    // hasDuplicate(nums){
    //     let newArr = new Set(nums);

    //     if(nums.length !== newArr.size){
    //         return true;
    //     }
    //     return false
    // }
}
