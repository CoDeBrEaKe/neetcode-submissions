class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let unique = new Set(nums)
        nums = Array.from(unique)
        nums = nums.sort((a ,b) => a-b)
        let count = 1;
        let max = 0;
        if (nums.length == 1){
            return 1
        }
        for (let i = 0 ; i < nums.length;i++){
            
            if (nums[i] + 1 == nums[i+1]){
               
                count = count + 1 
            }else{

                count=1
            }
                  if (max < count ){
                    max = count
            }

        }
        return max 
    }
}
