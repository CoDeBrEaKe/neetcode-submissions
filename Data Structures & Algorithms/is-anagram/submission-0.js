class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        var seen = {}
        for (let i = 0 ; i < s.length ; i++){
            if (seen[s[i]] >=1){
                seen[s[i]] =  seen[s[i]] + 1
            }else{

                seen[s[i]] = 1
            }
        }
        for (let i = 0 ; i < t.length ; i++){
           seen[t[i]] = seen[t[i]]-1;
            
        }
        for(let j in seen){
            if (seen[j] != 0){
                return false
            }
        }
        return true
    }
}
