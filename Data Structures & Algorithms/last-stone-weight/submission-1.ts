
class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    maxHeap = new MaxPriorityQueue();   // largest on top
    lastStoneWeight(stones: number[]): number {
        // heap.enqueue(5);     // push
        // heap.dequeue();      // pop the top
        // heap.front();        // peek at the top
        // heap.size();
        // heap.isEmpty();
        for (let i = 0; i < stones.length;i++){
            this.maxHeap.enqueue(stones[i])
        }
        while(this.maxHeap.size() > 1 ){
            let first = this.maxHeap.dequeue()
            let two = this.maxHeap.dequeue()
            if (first != two) this.maxHeap.enqueue(Math.abs(first-two))
        }
        return this.maxHeap.dequeue() || 0
    }
}
