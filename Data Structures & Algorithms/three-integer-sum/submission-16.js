class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums.sort((a, b) => a - b);
        const res = [];

        for (let i = 0; i < nums.length - 2; i++) {
            // once the anchor is positive, three sorted numbers can't sum to 0
            if (nums[i] > 0) break;
            // skip duplicate anchors
            if (i > 0 && nums[i] === nums[i - 1]) continue;

            let left = i + 1;
            let right = nums.length - 1;

            while (left < right) {
                const sum = nums[i] + nums[left] + nums[right];

                if (sum < 0) {
                    left++;
                } else if (sum > 0) {
                    right--;
                } else {
                    res.push([nums[i], nums[left], nums[right]]);
                    left++;
                    right--;
                    // skip duplicate seconds
                    while (left < right && nums[left] === nums[left - 1]) left++;
                }
            }
        }

        return res;
    }
}