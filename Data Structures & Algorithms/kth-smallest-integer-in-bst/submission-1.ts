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
    const build = (node: TreeNode | null): number[] => {
        if (!node) return [];
        return [...build(node.left), node.val, ...build(node.right)];
    };
    return build(root)[k - 1];
}
}
