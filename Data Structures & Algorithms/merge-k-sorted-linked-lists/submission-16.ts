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
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeTwo(list1: ListNode, list2:ListNode): ListNode {
        let dummy  = new ListNode(0)
        let tail = dummy
      
        let lowest = new ListNode(Infinity )
      
        while (list1 && list2){
            lowest =new ListNode(Infinity )
        

            if (list1.val < list2.val){
                lowest = list1
                list1 = list1.next
            }else{
                lowest = list2
                list2 = list2.next
            }
        if (tail){
            tail.next = lowest
            tail = tail.next
        }
        }
        if (list1) tail.next = list1
        if (list2) tail.next = list2
        return dummy.next
        }
      
    
    mergeKLists(lists: ListNode[]): ListNode {
      
        if (lists.length == 0){
            return null
        }
       
        while(lists.length > 1){
        let merged = []
           for (let i = 0 ; i < lists.length ; i+=2){
            
            merged.push(this.mergeTwo(lists[i] , lists[i+1] ?? null))
           }
        lists = merged
        }
        return lists[0]
    }
}
