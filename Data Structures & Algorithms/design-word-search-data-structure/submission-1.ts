class TrieNode {
    children: { [key: string]: TrieNode } = {}
    endOfWord = false
}

class WordDictionary {
    root = new TrieNode()

    addWord(word: string): void {
        let curr = this.root
        for (const c of word) {
            if (!curr.children[c]) curr.children[c] = new TrieNode()
            curr = curr.children[c]
        }
        curr.endOfWord = true          // was missing
    }

    search(word: string): boolean {
        const dfs = (i: number, node: TrieNode): boolean => {
            if (i === word.length) return node.endOfWord   // was missing
            const c = word[i]
            if (c === ".") {
                for (const child of Object.values(node.children)) {
                    if (dfs(i + 1, child)) return true
                }
                return false
            }
            const next = node.children[c]
            return next ? dfs(i + 1, next) : false
        }
        return dfs(0, this.root)
    }
}