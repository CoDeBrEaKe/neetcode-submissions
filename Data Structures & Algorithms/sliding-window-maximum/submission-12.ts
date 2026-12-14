class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums: number[], k: number): number[] {
    const output: number[] = []
    const deque: number[] = []

    for (let i = 0; i < nums.length; i++) {
        // remove index that left the window

   

        if (deque.length && deque[0] <= i - k) {
            deque.shift()
        }
        // keep deque decreasing: drop smaller values from the back
     while(deque.length && nums[deque[deque.length - 1]] <= nums[i]) {
          
            deque.pop()
        }
        deque.push(i)

        // window is full, record the max
        if (i >= k - 1) {
            output.push(nums[deque[0]])
        }
    }
    return output
}}