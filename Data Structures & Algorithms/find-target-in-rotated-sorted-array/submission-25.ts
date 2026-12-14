class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        let l = 0
        let r = nums.length - 1
        let curr =0
        while(l <= r){
             curr = Math.floor((l+r)/2)
            if (nums[curr] == target){
                return curr
            }
            if (nums[l] <= nums[curr] ){
                if (target >= nums[l] && target <= nums[curr]){
                    r = curr - 1 
                }else{
                l = curr +1;
                }
         
            }else{
                 if (target >= nums[curr] && target <= nums[r]){
                l = curr +1;
                }else{
                    r = curr - 1 
                }
         
            }

        }
       
        return -1 
    }
}
