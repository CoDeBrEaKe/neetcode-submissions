class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    findKthLargest(nums: number[], k: number): number {
        let pTree = new MaxPriorityQueue()
        let res = 0;
        for (let i  = 0 ; i < nums.length; i++){
            pTree.enqueue(nums[i])
        }
        for (let i  = 0 ; i < k; i++){
            res = pTree.dequeue()
        }
        return res
    }
}
