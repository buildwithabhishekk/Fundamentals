# Backend Foundations --- Minimum Checkpoints

> **Rule:** Do not move to the next foundation until the minimum
> checkpoint for the current one is met.\
> After all 25 foundations are cleared, begin implementing **IMS 2.0**.

------------------------------------------------------------------------

## 1. JavaScript Fundamentals

**First principle:** JavaScript is the language your Node.js backend
executes.

### Minimum checkpoints

-   [ ] Values, variables, primitive types
-   [ ] Objects and arrays
-   [ ] Functions and parameters/return values
-   [ ] Scope and closures
-   [ ] Control flow
-   [ ] Destructuring
-   [ ] Equality (`===` vs `==`)
-   [ ] Errors: `throw`, `try/catch/finally`
-   [ ] JSON
-   [ ] Modules: `import` / `export`
-   [ ] Prototypes/classes --- basic understanding

**Checkpoint:** Read unfamiliar JS and write ordinary application logic
without AI explaining basic language behavior.

------------------------------------------------------------------------

## 2. TypeScript

**First principle:** TypeScript adds static information to JavaScript so
many incorrect assumptions can be caught before runtime.

### Minimum checkpoints

-   [ ] Primitive and object types
-   [ ] Types vs interfaces
-   [ ] Union types
-   [ ] Type narrowing
-   [ ] Optional fields
-   [ ] Function types
-   [ ] Type inference
-   [ ] Generics --- basic usage
-   [ ] `unknown` vs `any`
-   [ ] Strict mode
-   [ ] Compile-time types vs runtime validation

**Checkpoint:** Design types for API/domain data and explain when
TypeScript protects you and when runtime validation is still required.

------------------------------------------------------------------------

## 3. Node.js + Runtime Fundamentals

**First principle:** Node.js runs JavaScript outside the browser and is
suited to I/O-heavy server applications.

### Minimum checkpoints

-   [ ] Node.js runtime model
-   [ ] Event loop
-   [ ] Asynchronous I/O
-   [ ] Promises
-   [ ] `async/await`
-   [ ] Modules
-   [ ] Environment variables
-   [ ] Processes
-   [ ] Streams --- basic understanding
-   [ ] Blocking vs non-blocking work
-   [ ] CPU-bound vs I/O-bound work

**Checkpoint:** Explain what happens when an HTTP request reaches Node
and why blocking CPU work can hurt an asynchronous server.

------------------------------------------------------------------------

## 4. HTTP + Networking Fundamentals

**First principle:** HTTP is the communication protocol through which
clients and servers exchange requests and responses.

### Minimum checkpoints

-   [ ] HTTP request/response model
-   [ ] Methods
-   [ ] URLs
-   [ ] Headers
-   [ ] Request body
-   [ ] Status codes
-   [ ] Cookies
-   [ ] Content types
-   [ ] Request lifecycle
-   [ ] DNS --- conceptual
-   [ ] TCP --- conceptual
-   [ ] TLS/HTTPS --- conceptual

**Checkpoint:** Trace a request from client → network → server →
response and diagnose common HTTP failures.

------------------------------------------------------------------------

## 5. REST + API Design

**First principle:** An API is a defined interface through which one
system asks another system to perform operations or retrieve data.

### Minimum checkpoints

-   [ ] Resources
-   [ ] HTTP methods
-   [ ] Path parameters
-   [ ] Query parameters
-   [ ] Request/response shapes
-   [ ] Status codes
-   [ ] Error semantics
-   [ ] Pagination
-   [ ] Filtering
-   [ ] Idempotency
-   [ ] API versioning

**Checkpoint:** Given a requirement, design sensible endpoints,
request/response shapes, error semantics, and behavior.

------------------------------------------------------------------------

## 6. API Contracts + OpenAPI

**First principle:** An API contract establishes what clients and
servers agree the interface will accept and return.

### Minimum checkpoints

-   [ ] OpenAPI structure
-   [ ] Schemas
-   [ ] Parameters
-   [ ] Request bodies
-   [ ] Responses
-   [ ] `components`
-   [ ] `$ref`
-   [ ] Security schemes
-   [ ] Swagger UI
-   [ ] Contract-first vs code-first

**Checkpoint:** Create/read an OpenAPI contract and use it to keep
implementation, documentation, and consumers aligned.

------------------------------------------------------------------------

## 7. Express + Backend Request Lifecycle

**First principle:** A backend receives a request, passes it through
controlled processing stages, performs business logic, then produces a
response.

### Minimum checkpoints

-   [ ] Routing
-   [ ] Middleware
-   [ ] Request/response objects
-   [ ] Controllers/handlers
-   [ ] Services
-   [ ] Validation
-   [ ] Error middleware
-   [ ] Middleware execution order
-   [ ] Authentication placement
-   [ ] Database access placement

**Checkpoint:** Explain exactly where authentication, validation,
business logic, database access, and error handling belong.

------------------------------------------------------------------------

## 8. Backend Architecture + Boundaries

**First principle:** Boundaries control responsibilities and
dependencies so changing one part does not unnecessarily break
everything else.

### Minimum checkpoints

-   [ ] Separation of concerns
-   [ ] Controller/service/repository
-   [ ] Modules
-   [ ] Dependency direction
-   [ ] DTOs
-   [ ] Configuration
-   [ ] Domain boundaries
-   [ ] Coupling vs cohesion
-   [ ] What should and should not be abstracted

**Checkpoint:** Take a growing Express application and decide what
should be separated---and what should deliberately remain together.

------------------------------------------------------------------------

## 9. PostgreSQL + Relational Modelling

**First principle:** Relational databases represent structured data
through tables and enforce relationships and integrity through
constraints.

### Minimum checkpoints

-   [ ] Tables and rows
-   [ ] Primary keys
-   [ ] Foreign keys
-   [ ] One-to-one relationships
-   [ ] One-to-many relationships
-   [ ] Many-to-many relationships
-   [ ] Normalization
-   [ ] `UNIQUE`
-   [ ] `NOT NULL`
-   [ ] `CHECK`
-   [ ] Indexes

**Checkpoint:** Turn a business requirement into a sound relational
schema and explain every important relationship and constraint.

------------------------------------------------------------------------

## 10. SQL

**First principle:** SQL is the language used to declaratively retrieve
and manipulate relational data.

### Minimum checkpoints

-   [ ] `SELECT`
-   [ ] `WHERE`
-   [ ] `INSERT`
-   [ ] `UPDATE`
-   [ ] `DELETE`
-   [ ] Joins
-   [ ] Aggregation
-   [ ] `GROUP BY`
-   [ ] `ORDER BY`
-   [ ] Pagination
-   [ ] Subqueries
-   [ ] CTEs

**Checkpoint:** Write and understand non-trivial queries rather than
relying on the ORM to hide what the database is doing.

------------------------------------------------------------------------

## 11. Prisma / ORM Fundamentals

**First principle:** An ORM maps application-level objects and
operations to database structures and SQL.

### Minimum checkpoints

-   [ ] Prisma schema
-   [ ] Migrations
-   [ ] Generated client
-   [ ] CRUD
-   [ ] Relations
-   [ ] `include`
-   [ ] `select`
-   [ ] Filtering
-   [ ] Transactions
-   [ ] Connection handling
-   [ ] ORM vs underlying SQL

**Checkpoint:** Know when Prisma is helping you and when you need to
reason about the underlying SQL/database behavior.

------------------------------------------------------------------------

## 12. Transactions + Data Consistency

**First principle:** A transaction groups related database operations so
the database preserves defined consistency guarantees when operations
succeed or fail.

### Minimum checkpoints

-   [ ] ACID
-   [ ] Atomicity
-   [ ] Commit
-   [ ] Rollback
-   [ ] Isolation --- conceptual
-   [ ] Transaction boundaries
-   [ ] Row locks
-   [ ] Deadlocks
-   [ ] Multi-operation consistency

**Checkpoint:** Recognize when multiple operations must succeed together
and reason about what concurrent requests can do to your data.

------------------------------------------------------------------------

## 13. Concurrency + Race Conditions

**First principle:** Concurrency means multiple operations can overlap,
so final state may depend on timing unless coordination exists.

### Minimum checkpoints

-   [ ] Concurrency vs parallelism
-   [ ] Race conditions
-   [ ] Critical sections
-   [ ] Pessimistic locking
-   [ ] Optimistic concurrency
-   [ ] Atomic operations
-   [ ] Idempotency
-   [ ] Node.js concurrency model
-   [ ] Database concurrency

**Checkpoint:** Explain and fix a scenario such as two customers
purchasing the last inventory item simultaneously.

------------------------------------------------------------------------

## 14. Authentication

**First principle:** Authentication establishes who is making a request.

### Minimum checkpoints

-   [ ✓ ] Sessions
-   [ ✓ ] Access tokens
-   [ ✓ ] JWTs
-   [ ✓ ] Refresh tokens
-   [ ✓ ] Password hashing
-   [ ✓ ] Cookies
-   [ ✓ ] `HttpOnly`
-   [ ✓ ] `Secure`
-   [ ✓ ] `SameSite`
-   [ ✓ ] Token expiry
-   [ ✓ ] Token rotation --- conceptual

**Checkpoint:** Implement a normal login/authentication flow and explain
the security implications of each component.

------------------------------------------------------------------------

## 15. Authorization + Security

**First principle:** Authorization determines what an authenticated
identity is allowed to do.

### Minimum checkpoints

-   [ ✓ ] RBAC
-   [ ✓ ] Permissions
-   [ ✓ ] Resource ownership
-   [ ✓ ] Input validation
-   [ ] SQL injection
-   [ ] XSS
-   [ ] CSRF
-   [ ] CORS
-   [ ✓ ] Secrets management
-   [ ✓ ] Least privilege
-   [ ] Rate limiting
-   [ ] IDOR/access-control vulnerabilities

**Checkpoint:** Prevent a user from accessing or modifying resources
merely by changing an ID in the request.

------------------------------------------------------------------------

## 16. Redis

**First principle:** Redis is a fast in-memory data store useful when
data needs extremely fast access or coordination outside the primary
database.

### Minimum checkpoints

-   [ ] Keys and values
-   [ ] TTL
-   [ ] Expiration
-   [ ] Counters
-   [ ] Cache usage
-   [ ] Cache invalidation
-   [ ] Rate limiting
-   [ ] Basic locking
-   [ ] Redis failure implications
-   [ ] Redis vs PostgreSQL responsibilities

**Checkpoint:** Explain why Redis belongs in a particular architecture
instead of automatically putting everything into Redis.

------------------------------------------------------------------------

## 17. Caching

**First principle:** Caching trades some freshness/complexity for faster
access by avoiding repeated expensive computation or database work.

### Minimum checkpoints

-   [ ] Cache-aside
-   [ ] Cache keys
-   [ ] TTL
-   [ ] Cache hit/miss
-   [ ] Cache invalidation
-   [ ] Stale data
-   [ ] Cache stampede --- conceptual
-   [ ] What should be cached
-   [ ] What should not be cached

**Checkpoint:** Decide what should/shouldn't be cached and reason about
what happens when cached data becomes stale.

------------------------------------------------------------------------

## 18. Background Jobs + Queues

**First principle:** Work that does not need to complete during an HTTP
request can be moved to asynchronous workers.

### Minimum checkpoints

-   [ ] Queue
-   [ ] Producer
-   [ ] Worker
-   [ ] BullMQ
-   [ ] Redis as queue infrastructure
-   [ ] Retries
-   [ ] Backoff
-   [ ] Delayed jobs
-   [ ] Failed jobs
-   [ ] Worker concurrency
-   [ ] Idempotent jobs

**Checkpoint:** Design API → queue → worker and explain why email,
report generation, and webhooks may belong outside the request path.

------------------------------------------------------------------------

## 19. Reliability + Failure Handling

**First principle:** Production systems fail; good engineering defines
what happens when dependencies, networks, processes, or data operations
fail.

### Minimum checkpoints

-   [ ] Timeouts
-   [ ] Retries
-   [ ] Exponential backoff
-   [ ] Idempotency
-   [ ] Graceful degradation
-   [ ] Partial failure
-   [ ] Circuit-breaker concept
-   [ ] Dependency failure
-   [ ] Process failure
-   [ ] Network failure

**Checkpoint:** Answer: "What happens if the payment succeeds but your
server crashes before responding?" without hand-waving.

------------------------------------------------------------------------

## 20. Testing

**First principle:** Tests are executable evidence that software behaves
according to defined expectations.

### Minimum checkpoints

-   [ ] Unit tests
-   [ ] Integration tests
-   [ ] API/E2E tests
-   [ ] Assertions
-   [ ] Mocks
-   [ ] Fixtures
-   [ ] Happy paths
-   [ ] Failure paths
-   [ ] Edge cases
-   [ ] Security cases
-   [ ] Concurrency cases
-   [ ] Regression testing
-   [ ] Test isolation

**Checkpoint:** Given a feature, independently identify its important
happy paths, failure paths, security cases, and concurrency cases.

------------------------------------------------------------------------

## 21. Debugging + Observability

**First principle:** Debugging is evidence-driven diagnosis;
observability gives you evidence about what happened inside the system.

### Minimum checkpoints

-   [ ] Structured logs
-   [ ] Log levels
-   [ ] Request IDs
-   [ ] Incident IDs
-   [ ] Metrics
-   [ ] Latency
-   [ ] Error rate
-   [ ] Traces --- conceptual
-   [ ] Health checks
-   [ ] Error tracking/Sentry
-   [ ] Reproduction
-   [ ] Hypothesis-driven debugging
-   [ ] Regression verification

**Checkpoint:** Reproduce → collect evidence → form hypothesis → test →
fix → regression-test rather than blindly asking AI for a fix.

------------------------------------------------------------------------

## 22. Git + Linux

**First principle:** Git tracks changes to source code; Linux provides
the process, files, and network environment where much backend software
runs.

### Minimum checkpoints

**Git** - \[ \] Branches - \[ \] Commits - \[ \] `diff` - \[ \] `log` -
\[ \] Merge basics - \[ \] Rebase basics - \[ \] Stash - \[ \] Revert -
\[ \] Conflict resolution

**Linux** - \[ \] Processes - \[ \] Ports - \[ \] Environment
variables - \[ \] Files - \[ \] Permissions - \[ \] Logs - \[ \] `curl`

**Checkpoint:** Inspect a diff, resolve an ordinary conflict, find a
running process/log, test an endpoint from the terminal, and diagnose
basic environment issues.

------------------------------------------------------------------------

## 23. Docker + Deployment

**First principle:** Containers package an application and its
dependencies into a reproducible execution environment.

### Minimum checkpoints

-   [ ] Images
-   [ ] Containers
-   [ ] Dockerfile
-   [ ] Ports
-   [ ] Volumes
-   [ ] Environment variables
-   [ ] Container networking
-   [ ] Docker Compose
-   [ ] Build
-   [ ] Run
-   [ ] Logs
-   [ ] Debugging containers

**Checkpoint:** Containerize your backend and run it with
PostgreSQL/Redis locally without treating Docker as magic.

------------------------------------------------------------------------

## 24. AWS + CI/CD

**First principle:** Cloud platforms provide managed infrastructure;
CI/CD automates the path from source code to tested and deployable
software.

### Minimum checkpoints

**AWS** - \[ \] EC2 - \[ \] S3 - \[ \] RDS - \[ \] IAM - \[ \] VPC ---
conceptual - \[ \] Security groups - \[ \] Load balancer ---
conceptual - \[ \] CloudWatch - \[ \] Secrets/configuration

**CI/CD** - \[ \] Git trigger - \[ \] Install dependencies - \[ \]
Typecheck/lint - \[ \] Run tests - \[ \] Build - \[ \] Build Docker
image - \[ \] Deploy - \[ \] Health check

**Checkpoint:** Understand how your backend goes from Git → CI →
Docker/application server → RDS/S3 and what each AWS component
contributes.

------------------------------------------------------------------------

## 25. AI-Assisted / Agentic Software Development

**First principle:** AI agents make implementation cheaper; the
engineer's role increasingly includes specification, context,
constraints, verification, and engineering judgment.

### Minimum checkpoints

-   [ ] PRDs
-   [ ] Technical specifications
-   [ ] Task decomposition
-   [ ] Agent boundaries
-   [ ] Repository context
-   [ ] Existing-pattern discovery
-   [ ] Codex/Cursor/Claude/Gemini workflows
-   [ ] Context optimization
-   [ ] Token optimization
-   [ ] Bounded implementation tasks
-   [ ] Diff inspection
-   [ ] Test verification
-   [ ] Scope-creep prevention
-   [ ] Iterative correction
-   [ ] Human ownership of final result

**Checkpoint:** Give an agent a bounded task, prevent scope creep,
minimize unnecessary context/tokens, inspect its changes, test them,
catch mistakes, and iterate.

------------------------------------------------------------------------

# Final Gate --- Ready for IMS 2.0

Before starting IMS 2.0, all foundation checkpoints should be satisfied.

### Engineering readiness

-   [ ] Can implement ordinary backend logic without AI explaining basic
    syntax.
-   [ ] Can design API contracts and backend boundaries.
-   [ ] Can model a relational database and write SQL.
-   [ ] Can reason about transactions and concurrency.
-   [ ] Can implement authentication and authorization securely.
-   [ ] Can justify Redis and caching decisions.
-   [ ] Can design asynchronous workflows with queues.
-   [ ] Can reason about retries, failures, and idempotency.
-   [ ] Can write meaningful tests.
-   [ ] Can debug using evidence and observability.
-   [ ] Can use Git/Linux/Docker without step-by-step guidance.
-   [ ] Can explain the basic AWS deployment path.
-   [ ] Can use AI agents as implementation accelerators while retaining
    engineering ownership.

## Transition

``` text
25 Foundations
      ↓
Minimum checkpoints passed
      ↓
IMS 2.0 PRD
      ↓
System design
      ↓
Implementation
      ↓
Testing
      ↓
Failure injection
      ↓
Debugging
      ↓
Observability
      ↓
Docker
      ↓
AWS
      ↓
CI/CD
      ↓
Production-grade IMS 2.0
```
