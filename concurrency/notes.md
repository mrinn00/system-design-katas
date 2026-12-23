## concurrency 
when multiple things try to happen at the same time
- example 2 people book the same seat at a concert


typescript is singlethreaded.

## Issues
### Correctness
- the tasks run at the same time and overwrite each other
- shared state gets corrupted because 2 threads try to access it at the same time


#### check then act (between the check and the act something can happen in between)
- -  solution is to check and act at the same time 
- - - (maybe with a lock: mutex, java synchronized lock)

```
Java code block

public class BookingService {
    Map<string, Seat> seats;

    public boolean bookSeat(String seatId, String personId) {
        synchronized (lock) {
            Seat seat = seats.get(seatId)

        if (seat.isAvailable()) {
            seat.setOccupant(personId);
            return true
        }
        return false
        }
    }
}
```
whichever thread gets the lock first runs the code first. any other thread must wait


#### read-modify-write
```
// This reads, adds 1 and writes back the counter value

private int counter = 0
public void increment() {
    counter++;
}

```
in python you would just need to do a lock again. But in java you can use an atomic integer.
Atomic integers ensures that on the hardware-level, it is run atomically so no other thread can access it.

```
public AtomicInteger count = new AtomicInteger(10)
public void increment() {
    count.incrementAndGet()
}
```

use the atomic variable when you only have to change 1 variable

### Coordination
Check coordination.drawio
![coordination](coordination.png)

### Scarcity
Limit concurrent access to finite resources. 
use a permit system. Threads get access to a resouce with a permit. 
Without one the thread must wait

```
Semaphore permits = new Semaphore(5)

public void download(String url) {
    permits.acquire() // gets a permit and blocks if none available
    try { // add a try in case this fails. without, if it fails it hold onto the permit forever
        doDownload(url)
    }
    finally {
        permits.release()
    }
}
```


But when managing actual objects with state, create a pool with blocking queue
- Example: Database connections
- you cannot open and close a new DB connection for every request. 
- better thing to do is to have a blocking queue with 10 open connections which are used
among requests.


### Conclusion
#### Is there a shared state that multiple threads can access? - Correctness
- Need locks and atomic variables
- Is the system producing an invalid result due to many threads?

#### Is work flowing from 1 thread to another? - Coordination
- What happens when there is no work?
- What happens when there is too much work?
- Are any operations failing to synchronize?
- Blocking Queue

### Is there a fixed limit of something? - Scarcity
- need a pool of limited permits that can be reused among requests
- Semaphore
- Blocking Queue