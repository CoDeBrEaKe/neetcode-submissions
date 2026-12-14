class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        for (let i = 0; i < board.length; i++) {
            const curr = board[i];

            let seenX = {};
            let seenY = {};
            let seenBox = {};

            for (let j = 0; j < curr.length; j++) {
                // row i
                if (curr[j] !== ".") {
                    if (seenX[curr[j]] === 1) return false;
                    seenX[curr[j]] = 1;
                }

                // column i
                if (board[j][i] !== ".") {
                    if (seenY[board[j][i]] === 1) return false;
                    seenY[board[j][i]] = 1;
                }

                // box i
                const r = 3 * Math.floor(i / 3) + Math.floor(j / 3);
                const c = 3 * (i % 3) + (j % 3);
                const val = board[r][c];
                if (val !== ".") {
                    if (seenBox[val] === 1) return false;
                    seenBox[val] = 1;
                }
            }
        }
        return true;
    }
}