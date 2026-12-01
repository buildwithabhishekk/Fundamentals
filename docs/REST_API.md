# REST API

## 6 Principles

### 1. Uniform Interface

- The following four constraints can achieve a uniform REST interface:
  - **Identification of resources –** The interface must uniquely identify each resource involved in the interaction between the client & the server.

  - **Manipulation of resources through representations –** The resources should have uniform representations in the server response. API consumers should use these representations to modify the resource state in the server.

  - **Self-descriptive messages –** Each resource representation should carry enough information to describe how to process the message. It should also provide information on the additional actions that the client can perform on the resource.
  - **Hypermedia as the engine of application state –** The client should have only the initial URI of the application. The client application should dynamically drive all other resources & interactions with the use of hyperlinks.

- **In simple terms:**

  | Principle                     | Simple question                                   |
  | ----------------------------- | ------------------------------------------------- |
  | **Identification**            | **Which resource?**                               |
  | **Representation**            | **What does its current state look like?**        |
  | **Self-descriptive messages** | **How should I understand/process this message?** |
  | **HATEOAS**                   | **What can I do next?**                           |

- **Put all 4 together**
  - Imagine:

    ```
    GET /orders/123
    ```

  - Response:

    ```
    {
    "id": 123,
    "status": "pending",
    "total": 500,

    "links": {
        "self": "/orders/123",
        "cancel": "/orders/123/cancel",
        "payment": "/orders/123/payment"
    }
    }
    ```

  - Now:
    1. Identification

       ```
       /orders/123
       ```
    - uniquely identifies the order.
    2. Representation

       ```
       {
       "id": 123,
       "status": "pending",
       "total": 500
       }
       ```
    - is a representation of the order's current state.
    3. Self-descriptive message

       ```
       200 OK
       Content-Type: application/json
       ```
    - plus the JSON tells the client how to interpret the response.
    4. HATEOAS

       ```
       "links": {
       "cancel": "/orders/123/cancel",
       "payment": "/orders/123/payment"
       }
       ```
    - tells the client what it can do next.

---

### 2. Client-Server

- The client-server design pattern enforces the separation of concerns, which helps the client & the server components evolve independently.

- Client & server should have separate responsibilities so they can evolve independently. But they communicate through an **_API contract_**, so that contract must remain compatible.

  ```
      Separation of concerns
              ↓
      Client ≠ Server
              ↓
      They can evolve independently
              ↓
      But they communicate through an API
              ↓
      API contract must remain stable/compatible
  ```

- A very practical example
  - Suppose we change our database from:

    ```
    MongoDB

    to:

    PostgreSQL
    ```

  - The client shouldn't care.

  - As long as:

    ```
    GET /users/123
    ```

  - still returns the agreed response:

    ```
    {
    "id": "123",
    "name": "Abhishek"
    }
    ```

  - we can completely change the internals:
    - Before:

      ```
      Client → API → MongoDB
      ```

    - After:

      ```
      Client → API → PostgreSQL
      ```

  - Client remains unchanged.

---

### 3. Stateless

- Statelessness mandates that each request from the client to the server must contain all of the information necessary to underst& complete the request.  
  It means that the client maintains information about its interaction/session, while the server doesn't maintain conversational session context between requests.

- The server cannot take advantage of any previously stored context information on the server.

- For this reason, the client application must entirely keep the session state.

- The server should not need to remember what happened in your previous request in order to underst& your current request.

- REST statelessness means each client request must contain all the information the server needs to process it, so the server doesn't depend on session context stored from previous requests. This makes horizontal scaling & load balancing much easier.

---

### 4. Cacheable

- The cacheable constraint requires that a response should implicitly or explicitly label itself as cacheable or non-cacheable.

- If the response is cacheable, the client application gets the right to reuse the response data later for equivalent requests & a specified period.

- REST says the response should communicate its cacheability.
  - That means an intermediary such as:

    ```
    Browser
    CDN
    Reverse Proxy
    API Gateway
    ```

  - can potentially reuse the response without asking the origin server again.

  - This can improve:

    ```
    ⚡ Latency
    📉 Database load
    📉 Server load
    📈 Scalability
    ```

- Cacheability means a server response should indicate whether it can be stored and reused for equivalent requests, allowing clients or intermediaries such as browsers and CDNs to avoid unnecessary requests to the server.

- Why does the REST constraint say "implicitly or explicitly"?
  - Because the response needs to communicate whether caching is allowed.

    For example:

          Cache-Control: max-age=3600

    explicitly says:
    - Cache this for 1 hour.

    Or:

          Cache-Control: no-store

    says:
    - Don't store this response.

---

### 5. Layered System

- The layered system style allows an architecture to be composed of hierarchical layers by constraining component behavior.  
  In a layered system, A component should only need to know about the layer immediately next to it, not the entire system behind it.

- A layman’s example of a layered system is the MVC pattern. The MVC pattern allows for a clear separation of concerns, making it easier to develop, maintain, and scale the application.

- Layered System = Divide the system into levels

  Imagine your backend like this:

  ```
      Client
          ↓
      Controller
          ↓
      Service
          ↓
      Repository
          ↓
      Database
  ```

  Each layer has a specific responsibility.
  - Controller

    Handles HTTP:

          Request → Controller

  - Service

    Handles business logic:

          Controller → Service

  - Repository

    Handles database operations:

          Service → Repository

  - Database

    Stores the actual data.

- separate responsibilities into layers/components instead of putting everything together.

---

### 6. Code on Demand (Optional)

- REST also allows client functionality to be extended by downloading and executing code in the form of applets or scripts.

- The downloaded code simplifies clients by reducing the number of features required to be pre-implemented. Servers can provide part of the features delivered to the client in the form of code, and the client only needs to execute the code.

- Code on Demand = Server sends code to the client. Instead of sending only data, the server can send some functionality as code.

  ```
      Client → Request → Server
      Client ← Data + Code ← Server
                          ↓
                  Client executes code
  ```

- Code on Demand means the server can extend a client's functionality by sending executable code that the client can download and execute. It is optional in REST.

  ```
  Normal API:
  Server → JSON data

  Code on Demand:
  Server → Code → Client executes it
  ```

---

---

## API Contract

- In software engineering generally, a "contract" is an explicit statement of obligations between two parties that lets each side depend on the other without inspecting its internals — the same idea as a function's pre/post-conditions, just scaled up to a network boundary.

- An API contract is that same idea applied to an HTTP interface: a precise, agreed description of every observable input and output of an endpoint, independent of how either side happens to be implemented right now.

- A real API contract has to cover several distinct sub-contracts, and it's worth naming them individually because each one fails independently in practice:
  - **Request contract —** method, path, path/query/header parameters, and body shape.
  - **Response contract —** status codes, response body shape per status code, and headers.
  - **Error contract —** which failure states are possible and what each one means, structurally and semantically.
  - **Authentication / security contract —** what credentials are required, how they're transmitted, and which operations they apply to.
  - **Parameter contract —** where each input lives (path, query, header, cookie, body) and its constraints.
  - **Content-type / media-type contract —** what MIME types are accepted and returned.
  - **Behavioral / semantic expectations —** things a schema alone can't express, such as "this operation is idempotent," or "email uniqueness is enforced," usually captured in prose descriptions attached to the schema

  _A media type (formerly known as a Multipurpose Internet Mail Extensions or MIME type) indicates the nature and format of a document, file, or assortment of bytes._

- OpenAPI can be introduced as : _in what format do we actually write this contract down?_

- An OpenAPI file — officially called an **OpenAPI Description** (a document, or a set of documents, that together conform to the OpenAPI Specification) — can describe, among other things:
  - Every available path (_/users_) and the operations on it (GET _/users_, POST _/users_)
  - The input parameters and output for each operation
  - The authentication methods the API uses
  - General metadata: title, description, version, license, contact information.

- Two properties of OpenAPI matter more than any specific keyword:
  - **It's language- and framework-independent.** The same document describes a Node.js/Express API, a Java/Spring API, or a Python/FastAPI service identically. Nothing in the format assumes a particular server implementation.

  - **It's a description, not the API itself.** An OpenAPI document is data — YAML or JSON — that describes HTTP behavior. It does not execute anything, and writing it does not make your server behave that way

- OpenAPI is the specification; Swagger is the tooling ecosystem built to work with that specification.

- **OpenAPI** names the document format and the rules that make a document valid.  
  **Swagger** names a specific vendor's set of programs that read or write documents in that format.

- **Swagger UI** is not the API contract — it is a tool for displaying and interacting with an OpenAPI description.

- 
