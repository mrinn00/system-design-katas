
// bucket that contains a set number of tokens
// there is a rate at which it is refilled

// bucketCapacity
// tokens
// refillRate
// lastRefilled

class TokenBucket {
    private tokens: number
    private lastRefilled: number = Date.now()
    private refillRatePerSeconds: number
    private bucketCapacity: number
    
    constructor (bucketCapacity: number, refillRatePerSeconds: number) {
        this.tokens = bucketCapacity
        this.bucketCapacity = bucketCapacity
        this.refillRatePerSeconds = refillRatePerSeconds
    }

    // function to refill
    // get the time and the time that has passed since the last refill.

    #refill(): void {
        const now = Date.now()
        const elapsedTime = (now - this.lastRefilled) / 1000 

        this.tokens = Math.min(this.bucketCapacity, this.tokens + (elapsedTime * this.refillRatePerSeconds))
        // todo here
        this.lastRefilled = now

    }

    // function to allow request or not
    allowRequest(): boolean {
        this.#refill()
        
        if (this.tokens >= 1) {
            this.tokens -= 1
            return true
        }
        return false
    }




}

const rateLimiter = new TokenBucket(5, 1)

for (let i = 0; i < 6; i++) {
    console.log(rateLimiter.allowRequest())
    
}