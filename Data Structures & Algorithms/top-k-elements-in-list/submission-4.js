class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let freq = new Map()
        for (let i =0 ; i < nums.length;i++){
               freq.set(nums[i], (freq.get(nums[i]) || 0) + 1);    
        }
        freq = new Map([...freq.entries()].sort((a, b) => {
  return b[1] - a[1]; // Use b[1] - a[1] for descending order
}));
        let arr = [...freq.keys()]
        return arr.slice(0,k)
    }
}

