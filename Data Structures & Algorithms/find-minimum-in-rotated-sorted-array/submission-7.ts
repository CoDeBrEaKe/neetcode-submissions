class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {
        // let min = Infinity
        // for (let i = 0 ; i < nums.length ; i++){
        //     if (nums[i] < min){
        //         min = nums[i]
        //     }
        // }
        // return min
        let min = 0
        let max = nums.length -1 
        let lowest = Infinity
        for (let i = Math.floor((min+max)/2) ; min < max ; i = Math.floor((min+max)/2) ){
            if (nums[max] < nums[min]){

                if (nums[i] < nums[min] && nums[i] < nums[max]){
                    max = i
                    
                }else{
                    min = i+1
                }
                if (nums[i] < lowest ){
                lowest = nums[i]
            }
            }else{
                if (nums[i]<=lowest){
                    max = i
                    lowest = nums[i]
                }else{
                    min = i +1
                }
            }
            
        }
return Math.min(lowest, nums[min])    }
}
