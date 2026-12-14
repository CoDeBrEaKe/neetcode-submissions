class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {

        let min = 0
        let max = nums.length 

        for (let i = Math.floor(max /2) ;min <  max ;i = Math.floor((min+max)/2))
        {
            
            if (nums[i] == target){
                return i
            }else if (target > nums[i]){
                min = i + 1
            }else{
                max = i
            }

        }
        return -1

    }
}
