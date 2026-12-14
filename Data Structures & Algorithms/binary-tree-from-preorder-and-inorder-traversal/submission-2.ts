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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
  buildTree(preorder: number[], inorder: number[]): TreeNode | null {
    const idx = new Map<number, number>()
    inorder.forEach((v, i) => idx.set(v, i))

    let pre = 0 // next root in preorder

    const build = (left: number, right: number): TreeNode | null => {
        if (left > right) return null

        const root = new TreeNode(preorder[pre++])
        const mid = idx.get(root.val)!

        root.left = build(left, mid - 1)
        root.right = build(mid + 1, right)
        return root
    }

    return build(0, inorder.length - 1)
}

}