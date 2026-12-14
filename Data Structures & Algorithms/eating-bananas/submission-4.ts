class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles: number[], h: number): number {
        let max = 0
        for (let i = 0 ; i < piles.length ; i++){
            if (max < piles[i])
            max = piles[i]
        }
        let min = 1 ;
        let count = 0;
        let res = max;
        for (let i = Math.floor((min+max)/2) ; min < max ; i = Math.floor((min+max)/2)){
             count = 0
            for (let it = 0 ; it < piles.length ; it++){
                if (piles[it] < i){
                    count++
                }else{
                    count = count + Math.ceil(piles[it]/i)
                }
            }
            if (count <= h && i < res){
                res = i
                max = i 
            }else{
                min = i +1 
            }
            
        }
        return res
    }
}
