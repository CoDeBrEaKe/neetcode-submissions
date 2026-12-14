class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const isAlnum = (ch) =>
            (ch >= '0' && ch <= '9') || ch.toLowerCase() !== ch.toUpperCase();

        let left = 0;
        let right = s.length - 1;

        while (left < right) {
            if (!isAlnum(s[left]))  { left++;  continue; }
            if (!isAlnum(s[right])) { right--; continue; }

            if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;

            left++;
            right--;
        }

        return true;
    }
}