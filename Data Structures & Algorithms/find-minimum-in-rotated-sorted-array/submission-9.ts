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
        while (min < max){
            let curr = Math.floor((min+max)/2)
            if (nums[curr] > nums[max]) min = curr + 1
            else max = curr
        }
        return nums[max]
    }
}
