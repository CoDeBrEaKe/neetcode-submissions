class TrieNode {
    children = {}
    endOfWord = false
    constructor() {}

}
class PrefixTree {
    root ;
    constructor() {
        this.root = new TrieNode()
    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word: string): void {
        let curr = this.root
        for(let i of word){
            if (!curr.children[i]){
                curr.children[i] = new TrieNode()
            }
            curr = curr.children[i]
        }
        curr.endOfWord = true
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word: string): boolean {
        let curr = this.root
        for(let i of word){
            if (!curr.children[i]){
             return false
            }
            curr = curr.children[i]
        }
        return curr.endOfWord 
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix: string): boolean {
          let curr = this.root
        for(let i of prefix){
            if (!curr.children[i]){
             return false
            }
            curr = curr.children[i]
        }
        return true 
    }
}
