class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points: number[][], k: number): number[][] {
        let pTree = new MaxPriorityQueue(item=>item[0])
        for (let i = 0 ; i < points.length;i++){
                let distance = Math.pow(points[i][0] , 2) + Math.pow(points[i][1] , 2)
            if (pTree.size() < k){
                pTree.enqueue([distance , i])
            }else if (pTree.front()[0] >  distance){
                pTree.dequeue();
                pTree.enqueue([distance , i])
            }
        }
        let res = []
        while(pTree.size()){
            res.push(points[pTree.dequeue()[1]])
        }
        return res
    }
}
