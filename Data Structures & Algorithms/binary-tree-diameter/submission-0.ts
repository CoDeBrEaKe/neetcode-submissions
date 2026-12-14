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
     * @return {number}
     */
    diameterOfBinaryTree(root: TreeNode | null): number {
        let res = 0
        const height = (tree: TreeNode | null)=>{
        if (tree == null ) return 0
        let l = height(tree.left)
        let r = height(tree.right)
        res = Math.max(res , l + r)
        return 1 + Math.max(l , r)
        }
        height(root)
        return  res
    }
}
