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
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head: ListNode | null, n: number): ListNode {
     let left = head
     let right = head
     while(n>0 ){
        right = right.next
        n-=1
     }
         if (!right) return head.next   // removing the head

     while(right && right.next){
     right= right.next
     left = left.next
     }
    left.next = left.next.next
    return head
    }
}
