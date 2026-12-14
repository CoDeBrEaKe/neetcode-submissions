
class NodeItem  {
    key
    val
    prev = null;
    next = null;
    constructor(key , val){
    this.key = key
    this.val = val
    }
}
class LRUCache {
    /**
     * @param {number} capacity
     */
    capacity = 0
    cache;
    right = new NodeItem(0,0)
    left = new NodeItem(0,0)
    constructor(capacity: number) {
        this.capacity = capacity
        this.cache = {}  // map the key to nodes
        this.left.next = this.right
        this.right.prev = this.left
    }
    remove(node){
        let prev = node.prev
        let next = node.next
        prev.next = next
        next.prev = prev
    }
    insert(node){
        let prev = this.right.prev;
        let next = this.right;
        prev.next = next.prev = node;
        node.next = next
        node.prev = prev
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key: number): number {
        if (this.cache[key]){
            this.remove(this.cache[key])
            this.insert(this.cache[key])
            return this.cache[key].val
        }
        return -1 
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key: number, value: number): void {
        if (this.cache[key])
            this.remove(this.cache[key])
        
            this.cache[key] = new NodeItem(key, value)
            this.insert(this.cache[key])
            
        if (Object.keys(this.cache).length > this.capacity){
            let lru = this.left.next
            this.remove(lru)
            delete this.cache[lru.key]
        }
    }
}
