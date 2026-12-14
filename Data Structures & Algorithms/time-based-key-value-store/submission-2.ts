class TimeMap {
      keyStore: Map<string, [number, string][]>;

    constructor() {
        this.keyStore = new Map();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key: string, value: string, timestamp: number): void {
        if (!this.keyStore.has(key)) this.keyStore.set(key, []);
        this.keyStore.get(key).push([timestamp , value])
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key: string, timestamp: number): string {
          const list = this.keyStore.get(key) || [];
    let left = 0, right = list.length - 1;
    let result = "";

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      if (list[mid][0] <= timestamp) {
        result = list[mid][1]; // valid answer, but maybe a later one exists
        left = mid + 1;        // look right for a bigger valid timestamp
      } else {
        right = mid - 1;       // too late in time, look left
      }
    }
    return result;
  
    }
}
