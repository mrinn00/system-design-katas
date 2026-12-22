import { TokenBucket } from "./tokenBucket";
import { RateLimiterHeaders } from "./rateLimiterHeaders";

export class RateLimiter {
    private buckets = new Map<string, TokenBucket>();
    constructor(private readonly bucketCapacity: number,private readonly refillRatePerSeconds: number) {
    }

    allowRequest(clientId: string): RateLimiterHeaders {
        if (!this.buckets.has(clientId)) {
            this.buckets.set(
                clientId, 
                new TokenBucket(this.bucketCapacity, this.refillRatePerSeconds))
        }

        return this.buckets.get(clientId)?.allowRequest() || {allowed:false, remainingTokens: 0}
    }
}