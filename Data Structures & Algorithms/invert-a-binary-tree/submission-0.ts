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
     * @return {TreeNode}
     */
    invertTree(root: TreeNode | null): TreeNode {
        if (root == null){
            return null
        }
        let newRoot = new TreeNode(root.val);
        newRoot.left = this.invertTree(root.right)
        newRoot.right = this.invertTree(root.left)
        return newRoot
    }
}
