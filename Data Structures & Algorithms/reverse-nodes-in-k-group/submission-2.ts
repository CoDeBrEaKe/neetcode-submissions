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
     * @param {number} k
     * @return {ListNode}
     */
    reverseList(head:ListNode):ListNode{
        let curr = head
        let prev = null
        while(curr != null){
            let next = curr.next
            curr.next = prev
            prev = curr
            curr = next
        }
        return prev
    }
    reverseKGroup(head: ListNode | null, k: number): ListNode {
           const dummy = new ListNode(0, head);
    let groupPrev = dummy;

    while (true) {
        // find the k-th node of this group
        let kth = groupPrev;
        for (let i = 0; i < k && kth; i++) kth = kth.next;
        if (!kth) break; // fewer than k nodes left

        let next = kth.next
        kth.next = null

        let groupStart = groupPrev.next;
        groupPrev.next = this.reverseList(groupStart)
        groupStart.next = next;
        groupPrev = groupStart;  






        // const groupStart = groupPrev.next; // becomes the tail after reversing
        // const next = kth.next;
        // kth.next = null;                    // cut the group off

        // groupPrev.next = this.reverseList(groupStart); // link previous part to new head
        // groupStart.next = next;                         // old head (now tail) -> rest
        // groupPrev = groupStart;                         // move to the next group
    }
    return dummy.next;
}
}
