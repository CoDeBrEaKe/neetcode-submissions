class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        let stack = []

        for (let i = 0 ; i < s.length ; i++){
            if (s[i] == '('  ){
                stack.push(')')
                continue;
            }
            if (s[i] == '{'  ){
                stack.push('}')
                continue;
            }
            if (s[i] == '['  ){
                stack.push(']')
                continue;
            }
            if (s[i]!= stack[stack.length-1]){
                return false
            }
            stack.pop()
        }
        if (stack.length){
            return false
        }
        return true
    }
}
