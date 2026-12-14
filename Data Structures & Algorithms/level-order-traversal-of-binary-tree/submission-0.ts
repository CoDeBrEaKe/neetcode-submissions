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
     * @return {number[][]}
     */
    levelOrder(root: TreeNode | null): number[][] {
        let res = []
        let q = [root]

        while(q.length){
            let qLength = q.length
            let level = []
            for (let i = 0 ; i < qLength;i++){
                let node = q.shift()
                if (node){
                    level.push(node.val)
                    q.push(node.left,node.right)
                }
            }
            if (level.length){

            res.push(level)
            }
        }
        return res

    }
}
