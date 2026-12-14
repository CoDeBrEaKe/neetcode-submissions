class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums: number[]): number {
        let occur =  {}
   
        for (let i = 0 ; i < nums.length;i++){
            if (occur[nums[i]]){
                return nums[i]
            }
            occur[nums[i]] = 1
        }
    }


}
