class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        let l = 0;
        let r = height.length-1
        let leftMax = height[l]
        let rightMax  = height[r]
        let res = 0
        while (l < r){
            if (leftMax < rightMax){
                l += 1
                leftMax = Math.max(leftMax , height[l])
                res += leftMax - height[l]
            }
            else{
                r -= 1
                rightMax = Math.max(rightMax , height[r])
                res += rightMax - height[r]
            }
        }
        return res
    }
}
// trap(height: number[]): number {
//         let l = -1;
//         let r = 0;
//         let total = 0
//         for(let i = 0 ; i < height.length;i++){
//             if (height[i] == 0 && l == -1 ){
//                 continue
//             }
//             l = i
//             while(height[r] < height[l]){
//                 total +=  height[l] - height[r]
//                 r++
//             }
//             total+=
//             r = l 
//             i = l
//         } 
//         return total
//     }
