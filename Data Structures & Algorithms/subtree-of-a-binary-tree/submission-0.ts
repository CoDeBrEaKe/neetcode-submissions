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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root: TreeNode | null, subRoot: TreeNode | null): boolean {
        let res = false;
        if (root == null ) return res
        const checkTree = (root: TreeNode | null, subRoot: TreeNode | null)=>{
        if (root == null && subRoot == null) return true
        if (root == null || subRoot == null) return false      
        if (root.val == subRoot.val) return Boolean(true && checkTree(root.left,subRoot.left)&&checkTree(root.right,subRoot.right) )
  
        if (root.val != subRoot.val) return false
        }
        if (res) return res
       
            res = checkTree(root,subRoot) || this.isSubtree(root.left, subRoot) || this.isSubtree(root.right, subRoot)
         
        return res
    }
}
