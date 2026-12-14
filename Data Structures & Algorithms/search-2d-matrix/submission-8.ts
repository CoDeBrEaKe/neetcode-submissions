class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        // 1. Binary search for the row
        let top = 0
        let bottom = matrix.length
        let row = -1

        while (top < bottom) {
            const mid = Math.floor((top + bottom) / 2)
            if (target < matrix[mid][0]) {
                bottom = mid
            } else if (target > matrix[mid][matrix[mid].length - 1]) {
                top = mid + 1
            } else {
                row = mid
                break
            }
        }

        if (row === -1) return false

        // 2. Binary search inside that row
        let min = 0
        let max = matrix[row].length

        while (min < max) {
            const j = Math.floor((min + max) / 2)
            if (matrix[row][j] === target) {
                return true
            } else if (matrix[row][j] < target) {
                min = j + 1
            } else {
                max = j
            }
        }

        return false
    }
}