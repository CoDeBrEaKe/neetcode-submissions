/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {boolean}
     */
    visited = {}
    hasCycle(head: ListNode | null): boolean {
    
        if (head == null || head.next == null)
        return false
        if (this.visited[head.val]){
        
            return true
        }
        this.visited[head.val] = 1
    
        return this.hasCycle(head.next)
    }
}
