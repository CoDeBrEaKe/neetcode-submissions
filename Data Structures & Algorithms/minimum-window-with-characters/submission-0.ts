class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s: string, t: string): string {
        if (t.length > s.length){
            return ""
        }
        
        // How many of each character t needs
        const neededCount = new Array(128).fill(0)
        for (const char of t) {
            neededCount[char.charCodeAt(0)]++
        }

        // How many different characters t has (e.g. "aab" → 2: 'a' and 'b')
        let uniqueCharsNeeded = 0
        for (const count of neededCount) {
            if (count > 0) uniqueCharsNeeded++
        }
 // How many of each character is in the current window
        const windowCount = new Array(128).fill(0)

        // How many characters have reached their needed count in the window
        let uniqueCharsSatisfied = 0
        let bestLength = Infinity
        let bestStart = 0
                let left =0;

        for (let r = 0 ; r  < s.length;r++){
            let index = s.charCodeAt(r)
            windowCount[index]+=1
            if (windowCount[index] == neededCount[index]){
                uniqueCharsSatisfied+=1
            }
            if (uniqueCharsSatisfied == uniqueCharsNeeded){
            while (uniqueCharsSatisfied === uniqueCharsNeeded) {
                const windowLength = r - left + 1

                // Save it if it's the smallest so far
                if (windowLength < bestLength) {
                    bestLength = windowLength
                    bestStart = left
                }

                // Remove the left character from the window
                const leftChar = s.charCodeAt(left)
                windowCount[leftChar]--

                const leftWasNeeded = neededCount[leftChar] > 0
                if (leftWasNeeded && windowCount[leftChar] < neededCount[leftChar]) {
                    uniqueCharsSatisfied--   // window is no longer valid
                }

                left++
            }
            }
        } if (bestLength === Infinity) return ""
        return s.slice(bestStart, bestStart + bestLength)

    }
}
