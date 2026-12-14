/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[]}
     */
    rightSideView(root: TreeNode | null): number[] {
        let res = []
        let q = [root]
        while (q.length){
            let qLength = q.length
            if (q[qLength-1])
            res.push(q[qLength-1].val)
            for (let i = 0 ; i < qLength; i++){
                let curr = q.shift();
                if (curr){

                if (curr && curr.left) q.push(curr.left)
                if (curr && curr.right) q.push(curr.right)
                }
            }
        }
            return res
    }
}
