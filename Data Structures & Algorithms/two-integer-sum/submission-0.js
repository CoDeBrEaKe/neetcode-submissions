class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let remain = {}
        for (let i = 0 ; i < nums.length ; i++){
            if (remain[nums[i]] >= 0){
                return [remain[nums[i]], i]
            }else{
            remain[target - nums[i]] = i
            }
        }
    }
}
