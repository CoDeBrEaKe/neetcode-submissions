class TrieNode {
    children = {}
    endOfWord = false
    addWord(word:string){
        let curr = this
        for(let i of word){
            if (!curr.children[i])
            curr.children[i] = new TrieNode()
            curr = curr.children[i]
        }
        curr.endOfWord = true
    }
}
class Solution {
    /**
     * @param {character[][]} board
     * @param {string[]} words
     * @return {string[]}
     */
    findWords(board: string[][], words: string[]): string[] {
        let root = new TrieNode();
        let res  = []
        let visited =  new Set();
        let rows = board.length
        let cols = board[0].length
        for (let i of words){
            root.addWord(i)
            
        }
        let dfs = (r ,c ,node ,word) =>{
            if (r < 0 || c < 0 ||r == rows ||c ==cols || visited.has(`${r},${c}`) || !node.children[board[r][c]])    
            {return 
            }
            
            visited.add(`${r},${c}`)
            word += board[r][c]
            if (node.children[board[r][c]].endOfWord){
                res.push(word)
                    node.children[board[r][c]].endOfWord = false

            }
            node = node.children[board[r][c]]
            dfs(r+1,c , node ,word )
            dfs(r-1,c , node ,word )
            dfs(r,c+1 , node ,word )
            dfs(r,c-1 , node ,word )
            visited.delete(`${r},${c}`)
        }
        for (let r = 0; r < rows; r++)
            for (let c = 0; c < cols; c++)
                dfs(r, c, root, "")
        return res
    }
}
