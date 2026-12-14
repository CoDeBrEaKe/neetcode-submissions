class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
 encode(strs) {
        let res = "";
        for (const s of strs) res += s.length + "#" + s;
        return res;
    }
    /**
     * @param {string} str
     * @returns {string[]}
     */
      decode(str) {
        const res = [];
        let i = 0;
        while (i < str.length) {
            let j = i;
            while (str[j] !== "#") j++;      // find end of the length digits
            const len = parseInt(str.slice(i, j));
            res.push(str.slice(j + 1, j + 1 + len));
            i = j + 1 + len;
        }
        return res;
    }
}
