class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let product = 1 ;
        let isZero = false
        for (let i = 0 ; i < nums.length;i++){
            if (nums[i] == 0 && !isZero ){
                product = product * 1
                isZero = true
                continue
            }
            product = product * nums[i]
        }
        const arr = []
        for (let i = 0 ; i < nums.length;i++){
            if (nums[i] == 0){
                arr[i] = product
                continue
            }
            if (isZero) arr.push(0)
            else
            arr[i] = product / nums[i]
        }
        return arr
    }
}
