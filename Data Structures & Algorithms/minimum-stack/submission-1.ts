class MinStack {
    stack
    minStack: number[] = []
    constructor() {
        this.stack = []
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
   
        this.stack.push(val)
        if (this.minStack.length){

        if (val < this.minStack[this.minStack.length - 1] ){
            this.minStack.push(val)
        }else{
            this.minStack.push(this.minStack[this.minStack.length - 1])
        }
        }else{
            this.minStack.push(val)

        }
    }

    /**
     * @return {void}
     */
    pop(): void {
        this.stack.pop()
        this.minStack.pop()
    }

    /**
     * @return {number}
     */
    top(): number {
        return this.stack[this.stack.length -1 ]
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.minStack[this.minStack.length - 1]
    }
}
