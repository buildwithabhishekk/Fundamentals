# Modern Agentic AI Application Development — 36-Step Workflow

**Example:** Incident Management System (IMS)
**Stack:** PostgreSQL + Node.js + TypeScript + Express
**Goal:** Build as quickly as possible using Agentic AI while keeping the architecture scalable and startup-oriented.

---

## Classification

* 🧑 **MANUAL** — You/team must make the decision.
* 🤝 **SEMI-AGENTIC** — You establish direction; agent does most of the production work; you review.
* 🤖 **FULLY AGENTIVE** — Give sufficiently precise input and let agents execute, test, and iterate.

### Core principle

> **Humans decide WHAT the system should be. Agents should increasingly handle HOW it gets produced.**

---

# PHASE 0 — Start with the Product, Not the Technology

## 1. Receive the Product Requirement

**Classification: 🧑 MANUAL**

Example:

> Build an Incident Management System where employees can report incidents, engineers can investigate and resolve them, managers can assign incidents, SLAs are tracked, notifications are generated, and administrators manage users/teams.

Do **not** create:

* OpenAPI
* Zod
* SQL
* Controllers
* Repositories

yet.

Your first job is understanding the product.

---

## 2. Convert Requirements into Actors

**Classification: 🧑 MANUAL**

For IMS:

```text
Actors

Employee
Engineer
Manager
Admin
System
```

Then ask:

```text
What can each actor do?
```

Example:

```text
Employee
├── create incident
├── view own incidents
├── comment
└── receive notifications

Engineer
├── view assigned incidents
├── investigate
├── change status
├── add comments
└── resolve

Manager
├── assign incidents
├── manage SLA
└── view team incidents

Admin
├── manage users
├── manage teams
└── configure system
```

This is **business modeling**, not API design.

---

## 3. Identify the Resources / Entities

**Classification: 🧑 MANUAL + 🤝 AGENT**

Now identify the nouns in the system.

For IMS:

```text
User
Team
Incident
Comment
Attachment
SLA
Notification
AuditLog
Role
Permission
```

This is where your **resource identification** happens.

You are basically asking:

> "What persistent things exist in this system?"

---

## 4. Establish Domain Boundaries

**Classification: 🧑 MANUAL + 🤝 AGENT**

Group those resources.

```text
Auth
Users
Teams
Incidents
Comments
SLA
Notifications
Audit
Administration
```

At this point your repository might eventually become:

```text
src/
├── modules/
│   ├── auth/
│   ├── users/
│   ├── teams/
│   ├── incidents/
│   ├── comments/
│   ├── sla/
│   ├── notifications/
│   └── audit/
```

You don't need to code those modules yet.

---

## 5. Write the Use-Case Inventory

**Classification: 🧑 MANUAL + 🤝 AGENT**

This is the **first major manual record** to maintain.

For example:

```text
docs/
└── requirements/
    └── use-cases.md
```

Contents:

```text
# Incident Management

## Incident

- Create incident
- List incidents
- View incident
- Update incident
- Assign incident
- Change severity
- Change status
- Resolve incident
- Reopen incident
- Add comment
- View history

## User

- Create user
- List users
- View user
- Update user
- Disable user
...
```

This is **not your API contract yet**.

It is your **feature/use-case inventory**.

### This is where you start.

---

# PHASE 1 — Turn Use Cases into APIs

## 6. Create the API Inventory

**Classification: 🤝 SEMI-AGENTIC**

Ask an agent:

> Given these requirements and use cases, propose a REST API inventory. Don't implement anything. Identify resources, endpoints, HTTP methods, parameters and relationships. Flag ambiguous decisions instead of making assumptions.

The agent might produce:

```text
POST   /api/v1/incidents
GET    /api/v1/incidents
GET    /api/v1/incidents/:id
PATCH  /api/v1/incidents/:id

POST   /api/v1/incidents/:id/comments
GET    /api/v1/incidents/:id/comments

PATCH  /api/v1/incidents/:id/status
PATCH  /api/v1/incidents/:id/assignee

GET    /api/v1/users
GET    /api/v1/users/:id
...
```

Now you review it.

This is where **resource identification becomes API design**.

---

## 7. Review the API Inventory

**Classification: 🧑 MANUAL**

You decide:

```text
Is this endpoint necessary?
Is the resource correctly modeled?
Should this be PATCH or POST?
Should this be nested?
Is this action actually a resource state transition?
Does this belong to another domain?
```

For example, the agent might suggest:

```http
POST /incidents/:id/resolve
```

You might decide:

```http
PATCH /incidents/:id
{
    "status": "resolved"
}
```

That's an architectural/product decision.

The agent should not blindly decide this.

---

## 8. Freeze the First API Surface

**Classification: 🧑 MANUAL**

Now you have:

```text
API INVENTORY v0.1
```

For example:

```text
Auth       6
Users     12
Teams      8
Incidents 25
Comments   8
SLA       12
...
```

Maybe ~100 endpoints.

**You now know what APIs exist.**

But you haven't yet specified every field.

---

# PHASE 2 — API CONTRACT

## 9. Design Request / Response Contracts

**Classification: 🤝 SEMI-AGENTIC**

Take an endpoint:

```http
POST /api/v1/incidents
```

Define:

### Request

```json
{
  "title": "Database unavailable",
  "description": "Production database is unreachable",
  "severity": "critical",
  "teamId": "team_123"
}
```

### Response

```json
{
  "id": "inc_123",
  "title": "Database unavailable",
  "description": "...",
  "severity": "critical",
  "status": "open",
  "teamId": "team_123",
  "createdAt": "..."
}
```

### Errors

```text
400 invalid request
401 unauthenticated
403 forbidden
404 team not found
409 conflict
500 internal error
```

You can have an agent generate the first version from the use cases.

You review it.

---

## 10. Write the OpenAPI Contract

**Classification: 🤝 SEMI-AGENTIC**

Now you have enough information to create:

```text
docs/
└── openapi.yaml
```

This is the **actual API contract**.

For example:

```yaml
paths:
  /incidents:
    post:
      summary: Create incident
      requestBody:
        ...
      responses:
        "201":
          ...
        "400":
          ...
        "401":
          ...
```

OpenAPI is intended to describe an HTTP API in a way that both humans and machines can understand, and tooling can use the definition for documentation, code generation and testing.

### Important

You don't necessarily manually type thousands of lines.

**Ask an agent to generate the initial OpenAPI from your API inventory + agreed request/response definitions.**

You review the result.

---

## 11. Frontend Can Start

**Classification: 🤖 FULLY AGENTIVE**

### This is the key milestone.

Frontend can start **after the API contract for the relevant feature is stable enough.**

Not after:

* Backend implementation
* Database
* Migrations
* Zod
* Controllers

Once you have:

```text
API CONTRACT
    ↓
POST /incidents
GET /incidents
GET /incidents/:id
PATCH /incidents/:id
...
```

frontend can start.

---

### Frontend / Backend Parallelization

```text
                    OPENAPI CONTRACT
                           │
              ┌────────────┴────────────┐
              ↓                         ↓
         FRONTEND AGENTS           BACKEND AGENTS
              │                         │
        Generate client            Implement API
        Generate types             Zod validation
        Build UI                   Service
        Mock responses             Repository
              │                         │
              └────────────┬────────────┘
                           ↓
                       Integration
```

This is the **real benefit of contract-first development**.

The frontend doesn't care whether your backend uses:

```text
PostgreSQL
Redis
MongoDB
Prisma
Drizzle
raw SQL
```

It cares about the:

```text
HTTP contract
```

---

# PHASE 3 — DATABASE MODELING

## 12. Design the Database Model

**Classification: 🤝 SEMI-AGENTIC**

Give an agent:

```text
Requirements
+
Resources
+
Use cases
+
API contract
```

Ask:

> Design a normalized PostgreSQL data model supporting these requirements and API contracts. Identify tables, columns, primary keys, foreign keys, cardinality, constraints, indexes and transaction boundaries. Do not write application code.

Agent produces something like:

```text
users
teams
team_members
incidents
incident_assignments
comments
sla_policies
incident_sla
notifications
audit_logs
...
```

Then you review it.

---

## 13. Human Reviews Database Architecture

**Classification: 🧑 MANUAL**

This is another important checkpoint.

You decide:

```text
Is normalization appropriate?
Are relationships correct?
Which fields are nullable?
What are the ownership relationships?
What should be unique?
What needs an index?
What needs a foreign key?
What data should be immutable?
What needs audit history?
```

Agents are excellent at generating SQL.

They are much less trustworthy at understanding your actual business invariants without supervision.

---

## 14. Create the Database Schema / Migrations

**Classification: 🤝 SEMI-AGENTIC**

Now produce:

```text
db/
├── schema.sql
└── migrations/
```

Or, if you're using a migration framework:

```text
db/
└── migrations/
    ├── 001_initial_schema.sql
    ├── 002_add_incident_sla.sql
    └── ...
```

PostgreSQL provides the underlying schema/table/constraint machinery; migrations are the application-level mechanism used to evolve the database schema safely over time.

---

## 15. Apply the First Migration

**Classification: 🤖 FULLY AGENTIVE**

Once **you have reviewed the migration**, the agent can run:

```bash
npm run db:migrate
```

or your chosen migration command.

This creates the initial database.

### Important distinction

You don't migrate after every API.

You migrate when the **database model changes**.

For example:

```text
Migration 001
    ↓
users
teams
incidents
comments
```

Later:

```text
Migration 002
    ↓
add SLA tables
```

Later:

```text
Migration 003
    ↓
add incident priority
```

---

# PHASE 4 — CREATE THE APPLICATION FOUNDATION

## 16. Initialize the Repository

**Classification: 🤖 FULLY AGENTIVE after architectural decisions**

Agent can create:

```text
package.json
tsconfig.json
.env.example
.gitignore
README.md
```

---

## 17. Establish Application Architecture

**Classification: 🧑 MANUAL + 🤝 AGENT**

You decide the architectural style.

For your application:

```text
src/
├── app.ts
├── server.ts
│
├── config/
├── middleware/
├── errors/
├── db/
├── lib/
│
└── modules/
    ├── auth/
    ├── users/
    ├── teams/
    ├── incidents/
    ├── comments/
    ├── sla/
    ├── notifications/
    └── audit/
```

Within a module:

```text
incidents/
├── incident.routes.ts
├── incident.controller.ts
├── incident.service.ts
├── incident.repository.ts
├── incident.schema.ts
└── incident.types.ts
```

You don't want the agent inventing a new architecture for every module.

**Decide once.**

---

## 18. Establish Cross-Cutting Infrastructure

**Classification: 🤝 SEMI-AGENTIC**

Agent implements:

```text
Error handling
Request validation
Logging
Configuration
Database connection
Authentication middleware
Authorization middleware
Request IDs
HTTP status handling
Graceful shutdown
```

You review.

This is your **platform foundation**.

---

# PHASE 5 — BUILD THE FIRST MODULE

## 19. Pick the Vertical Slice

**Classification: 🧑 MANUAL**

Don't build:

```text
all repositories
then all services
then all controllers
then all routes
```

Instead build a **complete vertical slice**.

For IMS, you might start with:

```text
Authentication
```

or:

```text
Users
```

depending on the product's dependency graph.

If authentication is foundational:

```text
Auth
   ↓
Users
   ↓
Teams
   ↓
Incidents
```

---

## 20. Give the First Module to an Agent

**Classification: 🤖 FULLY AGENTIVE with review**

The agent already has:

```text
Requirements
API inventory
OpenAPI contract
DB schema
Architecture
Coding conventions
```

Therefore you can say:

> Implement the Auth module according to the existing architecture and OpenAPI contract. Do not modify the API contract or database schema without flagging the required change. Implement routes, controllers, services, repositories, validation, tests and error handling.

Now it can generate:

```text
auth/
├── auth.routes.ts
├── auth.controller.ts
├── auth.service.ts
├── auth.repository.ts
├── auth.schema.ts
└── auth.test.ts
```

---

## 21. Run Tests

**Classification: 🤖 FULLY AGENTIVE**

Agent runs:

```text
TypeScript compiler
Unit tests
Integration tests
API tests
Lint
```

Then fixes failures.

You review important behavioral results.

---

## 22. Complete the First Vertical Slice

**Classification: 🧑 REVIEW + 🤖 EXECUTION**

The goal is:

```text
HTTP
 ↓
Validation
 ↓
Controller
 ↓
Service
 ↓
Repository
 ↓
PostgreSQL
```

actually working.

Now you have a **reference implementation**.

This is extremely valuable for agentic development.

---

# PHASE 6 — SCALE THE AGENTS

## 23. Implement Users

**Classification: 🤖 FULLY AGENTIVE**

Because Auth established conventions:

```text
Auth
 ↓
Reference implementation
 ↓
Users
```

Agent follows the same pattern.

---

## 24. Integrate Users with Auth

**Classification: 🤖 FULLY AGENTIVE**

Run:

```text
API tests
DB tests
authorization tests
integration tests
```

---

# PHASE 7 — THIRD MODULE

## 25. Implement Teams

**Classification: 🤖 FULLY AGENTIVE**

Now:

```text
Auth
 ↓
Users
 ↓
Teams
```

At this point, multiple modules can already be developed in parallel if their dependencies/contracts permit it.

---

## 26. Implement Incidents

**Classification: 🤖 FULLY AGENTIVE + 🧑 REVIEW**

This is probably your biggest module.

It uses:

```text
Users
Teams
```

and provides:

```text
Incident CRUD
Assignment
Status
Severity
Comments
SLA
Audit
```

Don't necessarily build the whole 30-endpoint incident module in one enormous agent task.

Split it into slices:

```text
Agent A → Incident CRUD
Agent B → Assignment
Agent C → Status/severity
Agent D → Comments
Agent E → History
Agent F → SLA
```

**Provided the interfaces between them are already defined.**

---

# PHASE 8 — CONTINUOUS CONTRACT SYNCHRONIZATION

This is critical.

You now have:

```text
OpenAPI
Database
Zod
Implementation
Tests
Frontend
```

They can drift.

Your CI should catch that.

---

## 27. Contract Validation

**Classification: 🤖 FULLY AGENTIVE**

Every PR:

```text
OpenAPI
   ↓
validate
   ↓
implementation
   ↓
integration tests
```

If implementation returns:

```json
{
    "userId": "123"
}
```

while contract says:

```json
{
    "id": "123"
}
```

the pipeline should detect the mismatch.

---

## 28. Generate API Documentation

**Classification: 🤖 FULLY AGENTIVE**

OpenAPI → Swagger/API documentation.

No separate manual documentation process.

---

## 29. Generate Client Types / API Client

**Classification: 🤖 FULLY AGENTIVE**

OpenAPI can feed client-generation tooling.

Conceptually:

```text
OpenAPI
   ↓
TypeScript client
   ↓
Frontend
```

This is one of the major reasons to maintain the contract as a machine-readable artifact.

---

# PHASE 9 — VERSIONING, QUALITY AND PRODUCTION

## 30. API Versioning

**Classification: 🧑 MANUAL**

Do **not** automatically create:

```text
/v1
/v2
/v3
```

for every change.

Start with:

```text
/api/v1/...
```

if your product/team strategy calls for explicit versioning.

Then define what constitutes a breaking change.

For example:

### Usually non-breaking

```text
Add optional response field
Add optional request field
Add new endpoint
```

### Potentially breaking

```text
Remove field
Rename field
Change field type
Change semantics
Make optional field required
Change authentication behavior
```

Versioning policy is a human architectural decision.

Agents can enforce it.

---

## 31. Integration Testing

**Classification: 🤖 FULLY AGENTIVE**

Agents can generate and run:

```text
POST /incidents
GET /incidents
PATCH /incidents/:id
```

against a real test PostgreSQL database.

---

## 32. End-to-End Testing

**Classification: 🤖 FULLY AGENTIVE**

For example:

```text
Register user
    ↓
Login
    ↓
Create team
    ↓
Create incident
    ↓
Assign engineer
    ↓
Change status
    ↓
Resolve incident
    ↓
Verify audit history
```

This validates the actual business workflow.

---

## 33. Performance Testing

**Classification: 🤖 + 🧑**

Agents can create load tests and identify bottlenecks.

You decide:

```text
What load is realistic?
What latency is acceptable?
What SLA is required?
```

Agent runs the tests and analyzes results.

---

## 34. Security Review

**Classification: 🤝 SEMI-AGENTIC**

Agent scans:

```text
Authentication
Authorization
SQL injection
Input validation
IDOR
Privilege escalation
Sensitive data exposure
Headers
Secrets
Dependency vulnerabilities
```

Human reviews high-risk findings.

---

## 35. Deployment Infrastructure

**Classification: 🤖 FULLY AGENTIVE**

Agents can produce:

```text
Dockerfile
CI/CD
health checks
migration commands
environment configuration
deployment manifests
```

But humans decide:

```text
AWS/GCP/Azure
network architecture
database sizing
secrets architecture
backup policy
availability requirements
```

---

## 36. Production Observability

**Classification: 🤖 + 🧑**

Agent implements:

```text
structured logs
request IDs
metrics
error tracking
health endpoints
DB monitoring
slow query logging
```

Humans decide:

```text
What should page someone?
What constitutes an incident?
What are the SLOs?
```

---

# The 36-Step Startup / Agentic Development Pipeline

|      # | Step                              | Classification | Main Artifact            |
| -----: | --------------------------------- | -------------- | ------------------------ |
|      1 | Understand product requirement    | 🧑             | Requirement doc          |
|      2 | Identify actors                   | 🧑             | Actor model              |
|      3 | Identify resources/entities       | 🧑🤝           | Resource inventory       |
|      4 | Establish domains                 | 🧑🤝           | Domain map               |
|      5 | Identify use cases                | 🧑🤝           | Use-case inventory       |
|      6 | Generate API inventory            | 🤝             | API list                 |
|      7 | Review API inventory              | 🧑             | Approved API list        |
|      8 | Design request/response semantics | 🧑🤝           | API definitions          |
|      9 | Create OpenAPI contract           | 🤝             | `openapi.yaml`           |
| **10** | **Freeze first feature contract** | **🧑**         | **Contract baseline**    |
| **11** | **Frontend can start**            | **🤖**         | **Mock/client/UI**       |
|     12 | Design database model             | 🧑🤝           | ER/data model            |
|     13 | Review DB model                   | 🧑             | Approved DB model        |
|     14 | Generate migrations               | 🤖             | SQL migrations           |
|     15 | Review migrations                 | 🧑             | Approved migration       |
|     16 | Apply initial migration           | 🤖             | PostgreSQL schema        |
|     17 | Initialize Node/TS/Express        | 🤖             | Project                  |
|     18 | Establish architecture            | 🧑             | Architecture rules       |
|     19 | Implement infrastructure          | 🤖             | Foundation               |
|     20 | Build first vertical slice        | 🤖             | First module             |
|     21 | Test first slice                  | 🤖             | Passing tests            |
|     22 | Review first slice                | 🧑             | Reference implementation |
|     23 | Build second module               | 🤖             | Module                   |
|     24 | Build third module                | 🤖             | Module                   |
|     25 | Parallelize independent modules   | 🤖🤖🤖         | Multiple modules         |
|     26 | Contract testing                  | 🤖             | Contract verification    |
|     27 | Integration testing               | 🤖             | Integration suite        |
|     28 | E2E workflows                     | 🤖             | E2E suite                |
|     29 | API/client generation             | 🤖             | Client/types             |
|     30 | Documentation generation          | 🤖             | API docs                 |
|     31 | Versioning enforcement            | 🧑🤖           | Version policy           |
|     32 | Security testing                  | 🤝             | Security report          |
|     33 | Performance testing               | 🤝             | Load/performance report  |
|     34 | CI/CD                             | 🤖             | Pipeline                 |
|     35 | Deployment                        | 🤖             | Production               |
|     36 | Observability/operations          | 🤝             | Production system        |

---

# The Important Optimization: Use Vertical Slices

Do **not** do:

```text
Design all 100 APIs
       ↓
Write all 100 contracts
       ↓
Design entire DB
       ↓
Build everything
```

That is too waterfall-like for a startup.

Instead, divide the project into **vertical slices**.

For IMS:

```text
                    PRODUCT REQUIREMENTS
                           ↓
                    DOMAIN / USE CASES
                           ↓
                    HIGH-LEVEL API MAP
                           ↓
                  HIGH-LEVEL DATA MODEL
                           ↓
              ┌────────────┴─────────────┐
              ↓                          ↓
       FEATURE 1                    FEATURE 2
       Auth                         Users
              ↓                          ↓
       API Contract                API Contract
              ↓                          ↓
       DB requirements             DB requirements
              ↓                          ↓
       Migration                   Migration
              ↓                          ↓
       Implementation              Implementation
```

You establish the **overall architecture**, but implement the product incrementally.

---

# The Manual Record

Maintain roughly these artifacts:

```text
docs/
│
├── requirements/
│   ├── product-requirements.md
│   ├── actors.md
│   └── use-cases.md
│
├── architecture/
│   ├── architecture.md
│   ├── domain-model.md
│   └── decisions/
│
├── api/
│   ├── openapi.yaml
│   └── api-guidelines.md
│
└── database/
    ├── data-model.md
    └── migrations/
```

And your source code:

```text
src/
└── modules/
    ├── auth/
    ├── users/
    ├── teams/
    ├── incidents/
    └── ...
```

The **important manually curated artifacts** are primarily:

```text
Requirements
Use cases
Architecture decisions
API contract decisions
Database design decisions
```

Everything downstream should increasingly be automated.

---

# The Important Artifact Hierarchy

Think of your project as having **four layers of truth**:

```text
                 BUSINESS TRUTH
                      │
              Requirements
                      │
                      ↓
                 API CONTRACT
                      │
              OpenAPI / schemas
                      │
             ┌────────┴────────┐
             ↓                 ↓
          FRONTEND          BACKEND
                               │
                         DB MODEL
                               │
                         PostgreSQL
```

But don't misunderstand the DB relationship.

The database is **not generated blindly from OpenAPI**.

You derive both from business requirements.

```text
              REQUIREMENTS
               /        \
              ↓          ↓
        API MODEL     DOMAIN MODEL
             ↓           ↓
         OpenAPI      DB MODEL
             ↓           ↓
        HTTP layer   PostgreSQL
```

That is the more accurate architecture.

---

# Where Agents Provide the Biggest Speedup

## Humans should primarily do this

```text
WHAT are we building?
WHAT entities exist?
WHAT can users do?
WHAT APIs should exist?
WHAT should the API mean?
WHAT are the important invariants?
WHAT architecture do we want?
WHAT tradeoffs are acceptable?
```

## Agents should primarily do this

```text
Create files
Write boilerplate
Generate schemas
Generate OpenAPI
Generate migrations
Generate controllers
Generate services
Generate repositories
Generate tests
Generate mocks
Generate API clients
Run compiler
Run tests
Fix straightforward failures
Generate documentation
Review consistency
Search codebase
Refactor repetitive code
Generate CI
Generate Docker configuration
```

---

# How to Exploit Unlimited Agents

Once your first vertical slice is stable:

```text
                 ARCHITECTURE
                     +
                 CONTRACTS
                     +
              CODING CONVENTIONS
                     │
        ┌────────────┼────────────┐
        ↓            ↓            ↓
      Agent 1      Agent 2      Agent 3
       Users        Teams       Incidents
        │            │            │
        ↓            ↓            ↓
      Agent 4      Agent 5      Agent 6
     Comments       SLA        Audit
        │            │            │
        └────────────┴────────────┘
                     ↓
              Integration Agent
                     ↓
                Test Agent
                     ↓
                Review Agent
```

The agents aren't independently deciding the architecture.

They're **executing against a shared specification**.

That's the key to making agentic development scale.

---

# Do Not Let Agents Freely Modify Contracts

Suppose Agent 7 is implementing:

```http
POST /incidents
```

and decides:

> "I'll change `teamId` to `team_id`; that's cleaner."

**No.**

The agent should report:

```text
CONTRACT CHANGE REQUEST

Current:
teamId: string

Proposed:
team_id: string

Reason:
...

Impact:
Frontend
API clients
OpenAPI
Tests
```

Then **you approve the architectural change**.

Otherwise 20 agents can make 20 locally reasonable changes and destroy system consistency.

---

# The Development Loop

For every feature:

```text
1. Requirement
      ↓
2. Use case
      ↓
3. API design
      ↓
4. Contract
      ↓
5. DB impact
      ↓
6. Migration
      ↓
7. Implementation
      ↓
8. Tests
      ↓
9. Integration
      ↓
10. Release
```

And agents accelerate steps **3–9**, while humans retain ownership of the critical decisions.

---

# Direct Answers to the Key Questions

## When do I write the API contract?

**After you identify the use cases and decide the API surface, but before backend/frontend implementation of that feature.**

---

## When do I write the database schema?

**After you understand the domain/resources and API/use-case requirements sufficiently.**

Not necessarily after every API is finalized.

---

## When do I write Zod?

For your Express backend:

**After the request/response shape of an endpoint has been designed.**

Ideally the schema becomes one implementation-level source of truth for runtime validation and TypeScript inference, with OpenAPI generated or synchronized through tooling where practical.

---

## When do I apply the first migration?

After the **initial database model has been reviewed** and the first slice has enough DB requirements to run.

You don't need the entire product finished first.

---

## When do I write real code?

**After the first vertical slice has its contract and required DB model.**

Not after all 100 endpoints are implemented.

---

## When does frontend start?

**As soon as the relevant API contract is stable.**

It can mock the backend.

This is the main benefit of contract-first.

---

## How do I eliminate manual work for 100 APIs?

Not by eliminating API design.

You eliminate **duplicate transcription**:

```text
API decision
     ↓
schema/contract
     ↓
       ┌─────────────┐
       ↓             ↓
 OpenAPI          generated types
       ↓             ↓
 docs              client
       ↓
 mocks/tests
```

---

# Final Mental Model

If you start an empty IMS repository tomorrow, **do not open VS Code and start writing `app.ts`.**

Start here:

```text
DAY 1
│
├── Product requirements
│
├── Actors
│
├── Resources
│
├── Domains
│
└── Use cases
        ↓
DAY 2
│
├── API inventory
│
├── API design
│
├── OpenAPI contract
│
└── DB model
        ↓
DAY 2/3
│
├── Frontend starts from contract ─────────┐
│                                         │
├── Generate DB migrations                 │
├── Apply migration                        │
├── Setup Express architecture             │
│                                         │
└── Backend starts                         │
        ↓                                 ↓
      Auth                              Frontend
        ↓                                 │
      Users                               │
        ↓                                 │
      Teams                               │
        ↓                                 │
    Incidents                             │
        ↓                                 │
   Comments/SLA/etc.                      │
        └─────────────────────────────────┘
                       ↓
                  Integration
                       ↓
                     Tests
                       ↓
                  CI/CD/Deploy
```

## The Fundamental Shift

The modern agentic approach is **not**:

> "Let agents write everything."

It is:

> **Humans create a small number of authoritative decisions and constraints; agents turn those decisions into a very large amount of synchronized implementation.**

That is how you get both **speed** and **architectural control** instead of simply producing 100 endpoints very quickly and spending the next month untangling them.
