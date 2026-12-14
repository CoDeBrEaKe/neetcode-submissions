class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target: number, position: number[], speed: number[]): number {
    let pair: number[][] = []
    for (let i = 0; i < position.length; i++) {
        pair.push([position[i], speed[i]])
    }
    pair.sort((a, b) => b[0] - a[0])   // closest to target first

    let stack: number[] = []
    for (const [p, s] of pair) {
        const time = (target - p) / s
        stack.push(time)
        if (stack.length >= 2 && stack[stack.length - 1] <= stack[stack.length - 2]) {
            stack.pop()   // catches up to the fleet ahead and merges into it
        }
    }
    return stack.length
}
}
