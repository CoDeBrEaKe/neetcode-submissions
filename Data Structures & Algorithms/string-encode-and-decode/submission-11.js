class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        if (strs.length == 0){
            return "encoded###"
        }
        return strs.join(" encoded### ")
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        if (str == "encoded###"){
            return []
        } 
    return str.split(" encoded### ")
    }
}
