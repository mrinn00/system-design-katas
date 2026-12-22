
// bucket that contains a set number of tokens
// there is a rate at which it is refilled

// bucketCapacity
// tokens
// refillRate
// lastRefilled

import { RateLimiterHeaders } from "./rateLimiterHeaders"

export class TokenBucket {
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
    allowRequest(): RateLimiterHeaders {
        this.#refill()
        
        const allowed = this.tokens >= 1
        if (allowed) {
            this.tokens -= 1
        }
        return {allowed, remainingTokens: Math.floor(this.tokens)}
    }
}