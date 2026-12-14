class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {

        for (let i = 0 ; i < matrix.length ; i++){
            if (target <= matrix[i][matrix[i].length-1] &&
           target >= matrix[i][0] ){
                let min = 0 
            let max = matrix[i].length
            for (let j = Math.floor(max/2); min < max ;j = Math.floor((min+max)/2)){
                if (matrix[i][j] == target){
                    return true;
                }else if (matrix[i][j]<target){
                    min = j + 1
                }else{
                    max = j
                }
            }
          
        }}
        return false
    }

}
