Controls how many requests a client can make in a specific time frame.

## Requirements:
functional requirements: feature of the system

- identify users by something (IP or api key)
- limit requests based on configurable rules
- return proper error headers and status codes to the users

(important to check scale of the system.)
- 100M DAU
- 1M requests/sec (rps)


non functional requirements
- availability over consistency
(better if the rate limiter reads old rules than turns off when it is unable to)
- low latency rate limit checks (< 10ms)
- scalable to 1M rps


## Core entites
- Request
- Client (IP, userId, API key)
- Rules (100 rps)

## System interface
isRequestAllowed (clientId, rulesId) ->  { passes: boolean, remaining: number, resetTime: timestamp}


## High Level Design

![Design](RateLimiterSystemDesign.drawio.svg)



