class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens: string[]): number {
        let operands = []
        for (let i = 0 ; i < tokens.length ; i++){
            if (tokens[i] == "+" || tokens[i] == "*" || tokens[i] == "-" || tokens[i] == "/" ) {
                let b = operands.pop()!
                let a = operands.pop()!
                if (tokens[i] == "+") operands.push(a + b)
                else if (tokens[i] == '*') operands.push(a * b) 
                else if (tokens[i] == '-') operands.push(a - b)
                else  operands.push(Math.trunc(a / b))
            continue
            }        
            operands.push(Number(tokens[i]))
        }
        return operands[0]
    }
}
