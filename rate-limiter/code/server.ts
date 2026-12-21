/*
* To run a rate limiting test, please run the following commands:
*
* npx tsx watch server.ts
* for i in {1..12}; do curl -s -w "  → %{http_code}\n" localhost:3000/test; done
* 
* */

import express from 'express'
import { RateLimiter } from './rateLimiter'

const app = express()
const rateLimiter = new RateLimiter(10, 1)

// middleware
app.use((req, res, next) => {
    const clientId = req.ip ?? 'unknown'
    if (!rateLimiter.allowRequest(clientId)) {
        res.status(429).json({
            error: "Too Many Requests",
            message: "Rate Limit exceeded. Please try again later"
        })
        return 
    }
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

