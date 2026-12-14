class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights: number[]): number {
        let max = 0
        let stack = []

        for (let i = 0 ; i < heights.length;i++){
            let start = i
            while(stack.length && stack[stack.length-1][1] > heights[i]){
                let [index , height] = stack.pop()
                max = Math.max( max,(height * (i - index)))
                start = index
            }
            stack.push([start , heights[i]])
        }
        for (const i of stack){
            max = Math.max(max  , i[1] * (heights.length - i[0]))
        }
        return max
    }
}
