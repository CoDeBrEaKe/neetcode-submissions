class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    
    isPalindrome(s) {
        let pointer1 =0
        let pointer2 =s.length-1
        let isletter = function (ch){
            return (ch >= '0' && ch <= '9') || ch.toLowerCase() != ch.toUpperCase()
        }
        while(pointer1 < pointer2){
            
            if (!isletter(s[pointer1])){
                pointer1++
                continue
            }
            if (!isletter(s[pointer2]))
              {
               pointer2--
                continue
              } 
if (s[pointer1].toLowerCase() !== s[pointer2].toLowerCase()) return false;

        pointer1++
        pointer2--
        }
        return true
    }

}
