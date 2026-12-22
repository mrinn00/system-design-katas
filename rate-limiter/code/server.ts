/*
* To run a rate limiting test, please run the following commands:
*
* npx tsx watch server.ts
* for i in {1..12}; do curl -s -w "  → %{http_code}\n" localhost:3000/test; done
* 
* */

// TODO: Retry-After and Redis

import express from 'express'
import { RateLimiter } from './rateLimiter'
import { RateLimiterHeaders } from './rateLimiterHeaders'

const app = express()
const LIMIT = 10
const RATE = 1
const rateLimiter = new RateLimiter(LIMIT, RATE)

// middleware
app.use((req, res, next) => {
    const clientId = req.ip ?? 'unknown'
    const isClientRequestAllowed = rateLimiter.allowRequest(clientId)
    if (isClientRequestAllowed.allowed === false) {
        res.status(429).json({
            error: "Too Many Requests",
            message: "Rate Limit exceeded. Please try again later"
        })
        return 
    }
    res.set({ // curl -i to see these
        'X-RateLimit-Limit': String(LIMIT),
        'X-RateLimit-Remaining': isClientRequestAllowed.remainingTokens

    })
    next()
})


const PORT = 3000

app.get('/test', (req, res) => {
    res.json({ip: req.ip, message:"mock server data"})
})

app.listen(PORT, function(err) {
    if (err) console.log(err)
    console.log('Server listening on PORT', PORT)
})

