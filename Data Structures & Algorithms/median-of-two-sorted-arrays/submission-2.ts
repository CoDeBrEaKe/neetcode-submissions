class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number}
     */
    findMedianSortedArrays(nums1: number[], nums2: number[]): number {
        let a = nums1
        let b = nums2
        let half = Math.floor((a.length+b.length)/2)
        if (a.length > b.length){
            let temp = a
            a = b
            b = temp
        }
        let l = 0
        let r = a.length -1 
        while(true){
            let i = Math.floor((l+r)/2)
            let j  = half - i -2
            let aLeft = a[i] ?? -Infinity
            let aRight = a[i+1] ?? Infinity
            let bLeft = b[j] ?? -Infinity
            let bRight = b[j+1] ?? Infinity
            if (aLeft <= bRight && bLeft <= aRight){

            if ((a.length+b.length) % 2){
                return Math.min(aRight , bRight)
            }
                return( (Math.max(aLeft,bLeft)+ Math.min(aRight , bRight))/2)
            }else if (aLeft > bRight){
                r = i - 1
            }else{
                l = i + 1
            }
        }

    }
}
