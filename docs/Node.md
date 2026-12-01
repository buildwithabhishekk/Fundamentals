# NodeJS

## Event Loop

- The event loop is a scheduler that enables JavaScript to run asynchronous tasks in a single-threaded environment.  
  It orchestrates execution by pushing callbacks from microtask and macrotask queues to the call stack when it is free, giving priority to the microtask queue.

- Microtasks include process.nextTick, Promises, and Mutation Observers, while macrotasks include timers, I/O operations, and network requests.

- The event loop processes async work through 6 libuv phases: timers, pending callbacks, idle, poll, check, and close.

- Microtasks run before the next phase begins, giving them higher priority.

- Macrotask callbacks are queued by libuv once the async operation completes, and the event loop executes them when it reaches the corresponding phase by pushing them onto the call stack.

- Node.js is built on Google’s V8 engine (for JavaScript execution) and libuv (for handling asynchronous I/O).  
  The event loop works with callbacks, microtasks, and a worker pool (via libuv) to manage tasks asynchronously.

### How Node runs JS?

```
                  Node.js starts
                       │
                       ▼
              Node loads JS file
                       │
                       ▼
                  V8 executes
                 top-level code
                       │
          ┌────────────┴────────────┐
          │                         │
     Synchronous              Register async
       code                     operations
          │                         │
          │                  ┌──────┴───────┐
          │                  │              │
          │             Timers         I/O operations
          │                  │              │
          │             setTimeout       libuv/OS
          │                  │              │
          │             setImmediate    operation
          │                  │           completes
          │                  │              │
          └──────────┬───────┴──────────────┘
                     ▼
             Top-level finishes
                     │
                     ▼
          process.nextTick queue
                     │
                     ▼
             Microtask queue
                     │
                     ▼
              EVENT LOOP
                     │
                     ▼
                  Timers
                     ↓
               Pending callbacks
                     ↓
                Idle / Prepare
                     ↓
                    Poll
                     ↓
                   Check
                     ↓
              Close callbacks
                     │
                     └──────► repeat
```

---

### Interview Answer

Node.js uses V8 to execute JavaScript and libuv to provide asynchronous I/O and the event loop. Synchronous top-level code executes first.  
Asynchronous operations such as timers, I/O, and setImmediate() are registered with their respective mechanisms.  
Once the top-level code finishes, Node processes process.nextTick() and microtasks, then continues through the event-loop phases: Timers, Pending Callbacks, Idle/Prepare, Poll, Check, and Close Callbacks.  
After JavaScript callbacks execute, Node processes the nextTick and microtask queues before continuing.

---

### Summary of 6 phases:

| Phase                       | Simple meaning                                                                                                                                                                                                                                                                                        |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Timers** ⏱️            | Runs callbacks scheduled by `setTimeout()` and `setInterval()`. <br>Runs them when their **minimum delay has expired**.                                                                                                                                                                               |
| **2. Pending Callbacks** 📥 | Runs certain **I/O callbacks that were deferred** from an earlier cycle. <br>It's a specialized queue, not for normal JavaScript callbacks. eg: Certain system-related operations like TCP errors. Asks: "_Are there certain I/O callbacks that libuv previously deferred and now needs to execute?_" |
| **3. Idle / Prepare** ⚙️    | **Internal libuv work** happens here. <br>You normally don't interact with this phase directly.                                                                                                                                                                                                       |
| **4. Poll** 🔌              | Processes **ready I/O**, such as network/file-related callbacks. <br>If there is no work, Node may **wait here for new I/O**.                                                                                                                                                                         |
| **5. Check** ✅             | Runs callbacks scheduled with `setImmediate()`. <br>Think: **"Check phase = Immediate callbacks."**                                                                                                                                                                                                   |
| **6. Close Callbacks** 🔒   | Runs callbacks for resources that have been **closed**, such as sockets. <br>Example: `socket.on("close", ...)`.                                                                                                                                                                                      |

---

### Test Script

```
const fs = require("fs");

console.log("1. Top-level START");

// ─────────────────────────────────────────────
// TIMER — scheduled from top-level
// ─────────────────────────────────────────────
setTimeout(() => {
  console.log("2. Top-level Timeout");
}, 0);

// ─────────────────────────────────────────────
// IMMEDIATE — scheduled from top-level
// ─────────────────────────────────────────────
setImmediate(() => {
  console.log("3. Top-level Immediate");
});

// ─────────────────────────────────────────────
// I/O — callback will execute in Poll phase
// ─────────────────────────────────────────────
fs.readFile(__filename, "utf8", () => {

  console.log("4. I/O callback (Poll)");

  // Timer scheduled FROM Poll
  setTimeout(() => {
    console.log("5. Timeout scheduled inside I/O");
  }, 0);

  // Immediate scheduled FROM Poll
  setImmediate(() => {
    console.log("6. Immediate scheduled inside I/O");
  });

  // Microtask scheduled FROM Poll
  Promise.resolve().then(() => {
    console.log("7. Promise scheduled inside I/O");
  });

  // Next Tick scheduled FROM Poll
  process.nextTick(() => {
    console.log("8. NextTick scheduled inside I/O");
  });

  queueMicrotask(() => {
    console.log("9. Microtask scheduled inside I/O");
  });

  console.log("10. I/O callback END");
});

// ─────────────────────────────────────────────
// TOP-LEVEL MICROTASKS
// ─────────────────────────────────────────────
process.nextTick(() => {
  console.log("11. Top-level NextTick");
});

Promise.resolve().then(() => {
  console.log("12. Top-level Promise");
});

queueMicrotask(() => {
  console.log("13. Top-level Microtask");
});

console.log("14. Top-level END");
```

**Output:**

```
1. Top-level START
14. Top-level END
11. Top-level NextTick
12. Top-level Promise
13. Top-level Microtask
2. Top-level Timeout
4. I/O callback (Poll)
10. I/O callback END
8. NextTick scheduled inside I/O
7. Promise scheduled inside I/O
9. Microtask scheduled inside I/O
3. Top-level Immediate
6. Immediate scheduled inside I/O
5. Timeout scheduled inside I/O
```

---

### SetImmediate vs SetTimeout in Top level code vs I/O

1.  **_Top-level code_**

    ```
    setTimeout(() => {
    console.log("Timeout");
    }, 0);

    setImmediate(() => {
    console.log("Immediate");
    });
    ```

    **Result**

    Order is NOT guaranteed. ⚠️

    We may get:

        Timeout
        Immediate

    or:

        Immediate
        Timeout

    **Why?**
    - They are scheduled into different phases:

      ```
          setTimeout(0)
              ↓
          Timers
              ↓
              ?

          setImmediate()
              ↓
              Check
              ↓
              ?
      ```

    - At top-level, it depends on when the event loop enters its first iteration and whether the timer has become eligible.

    - So don't memorize either ordering.

2.  **_Inside an I/O callback_**

    ```

    const fs = require("fs");

    fs.readFile(__filename, () => {

    console.log("I/O callback");

    setTimeout(() => {
        console.log("Timeout");
    }, 0);

    setImmediate(() => {
        console.log("Immediate");
    });

    });

    ```

    Expected:

    ```
    I/O callback
    Immediate
    Timeout
    ```

    **Why?**
    - The fs.readFile() callback executes as part of I/O processing in the Poll phase.

    - So we're effectively here:
      ```
                                  Poll
                                  │
                              I/O callback
                                  │
                          ┌───────┴────────┐
                          │                │
                          ▼                ▼
                  setImmediate()     setTimeout(0)
                          │                │
                          ▼                │
                          Check              │
                          │                │
                          ▼                ▼
                      Immediate        Timers
      ```
    - After Poll, Node proceeds toward Check, so the setImmediate() callback gets its opportunity before the timer scheduled from that I/O callback.

#### At the top level, the ordering between setTimeout(0) and setImmediate() is non-deterministic. Inside an I/O callback, setImmediate() executes before a setTimeout(0) scheduled from that callback because the I/O callback runs in the Poll phase and Check follows Poll.

---

## Error Handling

- Try/catch is by default synchronous. That means that if an asynchronous function throws an error in a synchronous try/catch block, no error throws.

- **uncaughtException** is for an exception that escapes synchronous JavaScript execution.

- **uncaughtException and unhandledRejection** are last-resort safety nets, not error-handling strategy.

- A rejected promise with no .catch() used to be silent; Node now treats it as fatal by default.

- **Graceful shutdown** means: stop accepting new connections, finish in-flight requests, then exit.

- **SIGTERM (SIGNAL TERMINATE)** is the signal orchestration platforms send before killing a container.  
  SIGTERM is a more general signal used to request the termination of a process. It is often used for graceful shutdowns, allowing the process to clean up resources before exiting.  
  When a process receives a SIGTERM signal, it is expected to terminate, but it can also handle the signal in a custom way. This means that a process can catch the SIGTERM signal and perform necessary cleanup operations (like saving data) before exiting.  
  For example, when using the kill command without specifying a signal, it sends SIGTERM by default:

- **SIGINT (Signal Interrupt):**  
  SIGINT is primarily used to interrupt a running process. It is typically sent when a user wants to stop a process that is currently executing in the terminal.  
  Commonly used for stopping foreground processes in the terminal. For example, if we are running a command that is taking too long, we can press Ctrl + C to send a SIGINT and stop it.

- Use SIGINT for immediate interruptions and SIGTERM for graceful shutdowns.

- SIGTERM gracefully kills the process whereas SIGKILL kills the process immediately.  
  SIGTERM signal can be handled, ignored, and blocked, but SIGKILL cannot be handled or blocked.  
  SIGTERM doesn’t kill the child processes. SIGKILL kills the child processes as well.

- **process.exit(0) vs process.exit(1)**

  The number is the process exit code that tells the operating system (and tools like Docker, Kubernetes, CI/CD) how the process ended.

  | Exit code | Meaning        | Typical situation                                     |
  | --------- | -------------- | ----------------------------------------------------- |
  | `0`       | ✅ **Success** | Normal/graceful shutdown                              |
  | `1`       | ❌ **Failure** | Application crashed or terminated because of an error |

  Exit code **0** _conventionally means successful termination_, while a non-zero exit code such as **1** _indicates failure_. The exit code is independent of whether the shutdown itself was graceful.

---

## Miscellaneous

### Traffic goes 10x. Does the event loop model still work, or does something change?

- The event-loop model remains the same.  
  At 10× traffic, the concern is whether CPU, I/O, database capacity, connection pools, memory, or downstream services become bottlenecks.  
  For CPU-heavy work, a single Node process can become event-loop-bound, so we scale horizontally or move CPU-intensive work to worker threads/background workers.

### Node process is at 100% CPU. What do you check first?

- First determine what is consuming the CPU.

- Investigate in this order:

  ```
      100% CPU
          ↓
      1. Is it actually Node's process?
          ↓
      2. Is the event loop blocked?
          ↓
      3. What code is consuming CPU?
          ↓
      4. Is GC consuming CPU?
          ↓
      5. Is traffic itself abnormally high?
  ```

  #### Step 1 — Check CPU + Traffic Together

  First establish whether CPU increased because traffic increased:

  ```text
  Traffic ↑ 10×
  CPU ↑ 10×
  ```

  This could simply indicate insufficient capacity.

  But:

  ```text
  Traffic stable
  CPU suddenly → 100%
  ```

  is much more suspicious.

  Look at:
  - Requests/sec
  - CPU utilization
  - Latency
  - Error rate
  - Memory
  - Event-loop lag

  ***

  #### Step 2 — Check Event-Loop Lag

  This is **very important for Node.js**.

  If CPU is 100% and event-loop lag is high:

  ```text
  CPU = 100%
  Event-loop lag = high
          ↓
  Likely synchronous/CPU-heavy JS
  ```

  For example:

  ```js
  while (true) {
    // CPU burns forever
  }
  ```

  Or:

  ```js
  crypto - heavy - operation();
  ```

  Or accidentally expensive:

  ```js
  JSON.parse(hugePayload);
  ```

  Or:

  ```js
  for (...) {
  // massive computation
  }
  ```

  ***

  #### Step 3 — Take a CPU Profile 🔎

  Now identify **where the CPU is actually going**.

  Use Node's profiling/diagnostic tooling, such as:

  ```text
  CPU profile
  Flame graph
  V8 profiler
  ```

  You're looking for something like:

  ```text
  CPU
  ├── 65% expensiveFunction()
  ├── 20% JSON.parse()
  ├── 10% GC
  └── 5% other
  ```

  Now you have an actionable diagnosis.

  ***

  #### Step 4 — Don't Forget GC

  100% CPU doesn't necessarily mean your business logic is stuck.

  For example:

  ```text
  Application
  ↓
  Creates millions of temporary objects
  ↓
  Heap pressure
  ↓
  Garbage collection
  ↓
  CPU ↑
  ```

  So check:
  - Heap usage
  - Allocation rate
  - GC frequency
  - GC pause time

  If you see:

  ```text
  CPU 100%
  GC 70%
  ```

  the problem may be **allocation/memory pressure**, not an infinite loop.

  ***

  #### Step 5 — Check for Accidental Synchronous Operations

  This is a classic Node production problem.

  Bad:

  ```js
  fs.readFileSync(...)
  ```

  inside a request handler.

  Or:

  ```js
  bcrypt.hashSync(...)
  ```

  Or huge synchronous computation:

  ```js
  JSON.stringify(veryLargeObject);
  ```

  These block the event loop.

  Prefer asynchronous APIs where appropriate:

  ```text
  ❌ Sync CPU/I/O operation
      ↓
  Event loop blocked

  ✅ Async I/O
      ↓
  Event loop remains available
  ```

  For genuinely CPU-heavy computation, consider:

  ```text
  Worker Threads
      or
  Background job workers
      or
  Separate service
  ```

- First I'd correlate CPU with request rate and latency to determine whether it's traffic-driven or an abnormal CPU spike.  
  Then I'd check event-loop lag to see whether the main thread is blocked. If it is, I'd take a CPU profile/flame graph to identify the hot function, while also checking GC (Garbage collection) activity and synchronous CPU-heavy operations.  
  Depending on the root cause, I'd optimize the code, move CPU-bound work to worker threads/background workers, or scale horizontally.

```
                        Traffic ↑
                            │
                            ▼
                        More requests
                              │
                    ┌─────────┴─────────┐
                    │                   │
                I/O-bound           CPU-bound
                    │                   │
                    ▼                   ▼
            Event loop mostly      Event loop
                stays available        blocked
                    │                   │
                    ▼                   ▼
                DB/network may       CPU → 100%
                become bottleneck        │
                                         ▼
                                    Event-loop lag
                                         │
                                         ▼
                                    Latency explodes
```

---
