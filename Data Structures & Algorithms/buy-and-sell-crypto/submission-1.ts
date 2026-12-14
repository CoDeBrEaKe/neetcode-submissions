class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let max = 0;
        let current = 0;
        for (let i = prices.length-1;i>=0 ; i--){
            if (prices[i] > current){
                current = prices[i]
            }else{
                max = Math.max(max , current - prices[i])
            }
        }
        return max
    }
}
