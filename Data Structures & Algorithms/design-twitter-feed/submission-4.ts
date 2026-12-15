class Twitter {
    time = 1 
    usersTree = {}
    constructor() {
        this.usersTree = {}
    }
    getUser(userId) {
        if (!this.usersTree[userId]) {
            this.usersTree[userId] = { posts: [], followers: new Set() }
        }
        return this.usersTree[userId]
    }
    /**
     * @param {number} userId
     * @param {number} tweetId
     * @return {void}
     */
    postTweet(userId: number, tweetId: number): void {
        this.getUser(userId)
        this.usersTree[userId].posts.push([this.time,tweetId])
        this.time++
    }

    /**
     * @param {number} userId
     * @return {number[]}
     */
    getNewsFeed(userId: number): number[] {
        let user = this.getUser(userId)
        let feed = new MaxPriorityQueue(item => item[0])
        let listOfUsers = [userId,...Array.from(user.followers)]
        let curr;
        let res= []

        for (let i = 0 ; i < listOfUsers.length;i++){
            curr = this.getUser(listOfUsers[i])
            if (curr.posts.length){
                feed.enqueue([...curr.posts[curr.posts.length-1],listOfUsers[i],curr.posts.length-1])    
            }
        }
        while(feed.size()>0 && res.length != 10){
          const [time, tweetId, id, index] = feed.dequeue()
    res.push(tweetId)

        if (index - 1 >= 0) {
            const next = this.usersTree[id].posts[index-1]
            feed.enqueue([...next,id,index -1])
        }
        }
        return res
    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    follow(followerId: number, followeeId: number): void {
        this.getUser(followerId).followers.add(followeeId)
    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    unfollow(followerId: number, followeeId: number): void {
        this.getUser(followerId).followers.delete(followeeId)

    }
}
