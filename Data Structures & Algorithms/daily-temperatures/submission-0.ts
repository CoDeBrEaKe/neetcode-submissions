class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        let tempStack = [0]
        let res = new Array(temperatures.length).fill(0)
        for (let i = 1 ; i < temperatures.length;i++){
            
            while (tempStack.length && temperatures[i]>temperatures[tempStack[tempStack.length - 1]]){

                let ind = tempStack.pop()
               res[ind] = i - ind
            }
                tempStack.push(i)
            
        }
        return res
    }
}
