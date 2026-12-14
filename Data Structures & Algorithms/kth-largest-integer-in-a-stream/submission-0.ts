class KthLargest {
    k: number;
    nums: number[];

    constructor(k: number, nums: number[]) {
        this.k = k;
        this.nums = nums.sort((a, b) => b - a).slice(0, k);
    }

    add(val: number): number {
        this.nums.push(val);
        this.nums.sort((a, b) => b - a);
        if (this.nums.length > this.k) this.nums.pop(); // drop the smallest
        return this.nums[this.k - 1];
    }
}