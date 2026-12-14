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
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode {
        let num1 = 0n;
        let num2 = 0n;
        let temp1 = l1 
        let temp2 = l2 
        let i = 0n
        while (temp1) {
            num1 += BigInt(temp1.val) * 10n ** i
            temp1 = temp1.next
            i++
        }
        i = 0n
          while (temp2) {
            num2 += BigInt(temp2.val) * 10n ** i
            temp2 = temp2.next
            i++
        }
        let total = num1 + num2
        let newList = new ListNode(0)
        let curr = newList
        do{   
            curr.next = new ListNode(total%10n)
            total = BigInt(total) / 10n
            curr = curr.next
        }
        while (total)
        return newList.next
    }
}
