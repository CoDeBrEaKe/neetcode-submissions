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
     * @return {boolean}
     */
    isBalanced(root: TreeNode | null): boolean {

        const height = (root: TreeNode | null)=>{
        if (root == null) return 0;
        const l =  height(root.left)
        if (l == -1) return -1
        const r =  height(root.right)
        if (r == -1) return -1
        if (Math.abs(l - r) > 1) return -1
        return Math.max(l ,r) + 1
        }
        const h = height(root)
        return h != -1
    }

}
