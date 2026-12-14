class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let p1 =0;
        let p2 = heights.length-1 ;
        let max =0;
        while (p1<p2){
            max = Math.max(max,((p2 - p1) * Math.min(heights[p1], heights[p2])))
            if (heights[p1] > heights[p2]){
                p2--;
            }else{
                p1++
            }
        }
        return max
    }
}
