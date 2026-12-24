# System Design & Full-Stack Katas

Small, standalone projects (30–60 minutes each) for building skills and knowledge. Each kata lives in its own folder.

## System design

### Rate limiter (`rate-limiter/`)
- [x] System design notes and diagram
- [x] Token bucket class and per-client map
- [x] Express middleware with 429 and X-RateLimit headers
- [ ] Retry-After header on 429 *(later)*
- [ ] Move buckets to Redis *(later)*

### API gateway
- [x] System design notes

## Katas: core

### Idempotency keys
- [x] Middleware that saves and replays the response for each Idempotency-Key
- [x] 409 for duplicate requests that are still in flight
- [ ] Store keys in Redis and test with two servers *(later)*

### Concurrency-limited pool
- [x] Run N async tasks with at most K running at once
- [ ] Solo: `createLimit(K)` that returns `limit(fn)`, where tasks arrive over time and wait in a queue (like `p-limit`)

### Stale-response autocomplete
- [ ] Search box where an older, slower response never overwrites a newer one

### Database indexes
- [ ] Seed 100k rows, compare a slow query's `EXPLAIN` before and after adding an index

### LRU cache
- [ ] `get` and `put` in O(1) using a Map

### Job queue (long-running tasks)
- [ ] API accepts a job and returns a job ID right away
- [ ] Worker processes jobs in the background; status endpoint shows pending, done or failed

### Contention
- [ ] Two users book the last seat at the same moment; only one succeeds (transaction or lock)

## Katas: bonus

### Real-time updates
- [ ] Server pushes live updates to the browser with server-sent events or WebSockets

### Retry with exponential backoff
- [ ] `fetchWithRetry` with 1s, 2s, 4s delays plus jitter

### Timeout and cancellation
- [ ] Fetch with a timeout and manual cancel using AbortController

### useFetch hook
- [ ] Loading, error and data states, cancelled on unmount

### Optimistic update
- [ ] Show the change instantly and roll back if the server rejects it

### Cursor-based pagination
- [ ] Cursor-based list endpoint
- [ ] Infinite scroll list in React

### Caching with TTL
- [ ] Cache an expensive endpoint for 30 seconds
- [ ] Clear the cache when the underlying data changes

### Session auth
- [ ] Sign up and log in with bcrypt-hashed passwords
- [ ] Sessions plus middleware that protects routes

### Webhook signature verification
- [ ] Sender signs events with HMAC; receiver verifies and rejects fakes