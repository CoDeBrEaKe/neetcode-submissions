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
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root: TreeNode | null, k: number): number {

        let buildArray = (root: TreeNode | null ,arr)=>{
            if (root == null) return arr
            buildArray(root.left , arr)
            arr.push(root.val)
            buildArray(root.right , arr)
            return arr
        }
        return buildArray(root, [])[k-1]

    }
}
