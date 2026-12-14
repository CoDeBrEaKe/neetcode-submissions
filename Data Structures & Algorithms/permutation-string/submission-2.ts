class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        if (s1.length > s2.length){
            return false
        }
        let s1Count = Array.from({length:26} , ()=>0)
        let s2Count = Array.from({length:26} , ()=>0)
        
        for (let l = 0 ; l < s1.length; l++) {
     
            s1Count[s1.charCodeAt(l)-97] = s1Count[s1.charCodeAt(l)-97]+1
            s2Count[s2.charCodeAt(l)-97] = s2Count[s2.charCodeAt(l)-97]+1
        }
        let matches = 0
        for (let i = 0 ; i < 26 ; i++){
            if (s1Count[i] == s2Count[i]){
                matches++
            }
        }
        let l = 0;
        let index = 0;
        for (let i = s1.length ;  i < s2.length;i++){
            if (matches == 26 ) return true

            index = s2.charCodeAt(i) - 97
            s2Count[index] +=1
            if (s1Count[index] == s2Count[index]){
                matches+=1
            }else if(s1Count[index] + 1 == s2Count[index]){
                matches-=1
            }
             index = s2.charCodeAt(l) - 97
            s2Count[index] -=1
            if (s1Count[index] == s2Count[index]){
                matches+=1
            }else if(s1Count[index] - 1 == s2Count[index]){
                matches-=1
            }
            l+=1
        }
            return matches == 26
    }
}
