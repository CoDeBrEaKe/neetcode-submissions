class Solution {
    /**
     * @param {character[]} tasks
     * @param {number} n
     * @return {number}
     */
    leastInterval(tasks: string[], n: number): number {
        let heap = new MaxPriorityQueue()
        let freq = {}
        for(let i = 0 ; i < tasks.length ; i++){
            if (freq[tasks[i]]){
                freq[tasks[i]]++
            }else{
                freq[tasks[i]] = 1
            }
        }
        for(let i in freq){
            heap.enqueue(freq[i])
        }
        let queue = []
        let time = 0
        while(heap.size() > 0 || queue.length > 0){
            
            if (queue.length &&queue[0][1] <= time){
                heap.enqueue(queue.shift()[0])
            }  
            let item = heap.dequeue()
            time++
            if (item && item - 1 > 0){
                
            queue.push([item-1, n + time ])
            }
        }
        return time
    }
}
