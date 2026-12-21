import { TokenBucket } from "./tokenBucket";

export class RateLimiter {
    private buckets = new Map<string, TokenBucket>();
    constructor(private readonly bucketCapacity: number,private readonly refillRatePerSeconds: number) {
    }

    allowRequest(clientId: string): boolean {
        if (!this.buckets.has(clientId)) {
            this.buckets.set(
                clientId, 
                new TokenBucket(this.bucketCapacity, this.refillRatePerSeconds))
        }

        return this.buckets.get(clientId)?.allowRequest() || false
    }
}