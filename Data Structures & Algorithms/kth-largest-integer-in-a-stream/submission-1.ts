class KthLargest {
    k: number;
    heap: any;

    constructor(k: number, nums: number[]) {
        this.k = k;
        this.heap = new MinPriorityQueue();
        for (const n of nums) this.add(n);
    }

    add(val: number): number {
        this.heap.enqueue(val);
        if (this.heap.size() > this.k) this.heap.dequeue(); // remove smallest
        return this.heap.front();
    }
}