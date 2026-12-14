class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const set = new Set(nums);
        let max = 0;

        for (const num of set) {
            // only start counting if num-1 doesn't exist → num is a sequence start
            if (set.has(num - 1)) continue;

            let length = 1;
            while (set.has(num + length)) length++;

            max = Math.max(max, length);
        }

        return max;
    }
}