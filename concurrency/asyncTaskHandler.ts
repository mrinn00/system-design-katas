function makeTask(i: number) {
  return () => new Promise<number>((resolve) => {
    console.log(`start ${i}`)
    setTimeout(() => {
      console.log(`  done ${i}`)
      resolve(i * 10)
    }, Math.random() * 1000)
  })
}

const tasks = [0, 1, 2, 3, 4, 5].map(makeTask)

async function main() {
  const results = await Promise.all(tasks.map((task) => task()))
  console.log(results)
}

// main()


async function runWithLimit<T>(tasks: (() => Promise<T>)[], limit: number): Promise<T[]> {
    const results: T[] = new Array(tasks.length)
    let nextIndex = 0

    // worker only does one task at a time
    // each worker runs one task at a time, then grabs the next one until none are left
    async function worker() {
        while (nextIndex < tasks.length) {
            // grab the index and increment before the await, so no two workers take the same task
            const i = nextIndex
            nextIndex += 1;
            const result = await tasks[i]()
            results[i] = result
        }
    }
    // create an array of workers
    // only add workers within the limit of allowed workers
    const workers: Promise<void>[] = []
    for (let i = 0; i < limit; i++) {
        workers.push(worker())
    }
    // all workers need to resolve before returning
    await Promise.all(workers)
    return results
}


runWithLimit(tasks, 2).then(console.log)