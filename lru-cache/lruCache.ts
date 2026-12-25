// run this in Leetcode 146
class LRUCache {
    private cache: Map<number, number> = new Map()
    private capacity: number;
    constructor(capacity: number) {
        this.capacity = capacity
    }

    // gets the new key + move to most recent
    // return the value pair

    get(key: number): number {
        if (!this.cache.has(key)) return -1
        const value = this.cache.get(key)!
        this.cache.delete(key)
        this.cache.set(key, value)
        return value
    }

    // if the key does not exist in the cache then add the key value pair + move to mru
    // if the key does exist then update the cache + move to mru
    // if the key exists but is at capacity + delete the lru key
    put(key: number, value: number): void {
        const hasKey = this.cache.has(key)
        if (hasKey) {
            this.cache.delete(key);
        } 
        else if (this.cache.size === this.capacity) {
            const lruKey = this.cache.keys().next()
            this.cache.delete(lruKey.value!)
        }
        this.cache.set(key, value)
    }
}