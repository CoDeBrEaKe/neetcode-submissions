class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        const map = {}
        let max = 0
        let res = 0
        let l = 0
        for (let i = 0; i < s.length;i++){
            if (map[s[i]]){
                map[s[i]]++
              
             
            }else{
                map[s[i]] = 1
              }
               max = Math.max(max , map[s[i]])
               while ((i - l +1) - max > k)
               {
                map[s[l]] -=1
                l++
               }
                res = Math.max(res , i-l+1)
               
        }
        return res
    }
}
