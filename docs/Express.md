# Express

- Middleware in Express.js is a function that sits between the request and the response.  
It can inspect, transform, validate, log, or stop a request before it reaches the final route handler.

- Express is a routing and middleware web framework with minimal functionality of its own: an Express application is essentially a series of middleware function calls executed during the request-response cycle.

- We use Express middleware to build a composable request-processing pipeline.   
It centralizes cross-cutting concerns such as authentication, authorization, validation, logging, and rate limiting, avoids repetition, maintains a consistent execution and error flow, and keeps controllers focused on business logic.

- Keep Express custom middleware lean and non-blocking.   
If a middleware function needs I/O, make it async and handle rejections explicitly. 

- If no centralized error handler, so every next(err) call fall through to Express’s default handler, which serializes the full error object into the response body.

## Types of Middleware in Express.js

1. Application-Level Middleware

    - Applied globally using app.use()

    ```javascript
    app.use((req, res, next) => {
    console.log("App-level middleware");
    next();
    });
    ```

2. Route-Level Middleware

    - Applied to specific routes

    ```javascript
    app.get("/profile", authMiddleware, (req, res) => {
    res.send("Your Profile");
    });
    ```

3. Built-in Middleware

    - Express has built-in middlewares like:

    | Middleware             | Purpose            |
    | ---------------------- | ------------------ |
    | `express.json()`       | Parse JSON body    |
    | `express.urlencoded()` | Parse form data    |
    | `express.static()`     | Serve static files |

    - Example:
        ```javascript
        app.use(express.json());
        ```

4. Third-Party Middleware
    - Installed via npm.


    - Examples:

        - cors → handle CORS
        - helmet → security headers
        - cookie-parser → parse cookies
        - morgan → logging middleware

        ```javascript
        const morgan = require("morgan");
        app.use(morgan("dev"));
        ```
5. Error-Handling Middleware

    - Special middleware with four arguments: (err, req, res, next)

    - Example:

        ```javascript
        app.use((err, req, res, next) => {
        console.error(err);
        res.status(500).send("Server Error!");
        });
        ```
6. Built-in Router-Level Middleware

    - works the same way as application-level middleware, except it is bound to an instance of express.Router().

    - Using Express Router:

        ```javascript
        const router = express.Router();

        router.use((req, res, next) => {
        console.log("Router-level middleware");
        next();
        });

        router.get("/users", (req, res) => res.send("Users"));

        app.use("/api", router);
        ```
---

## Order of Middleware Matters

This is one of the most important points:

```javascript
    app.use(middleware1)
    app.use(middleware2)
    app.get("/", routeHandler)
```
- Execution order → 1 → 2 → route

- If you place express.json() BELOW a route, JSON parsing won’t happen.

- Middleware Stack Example

    ```js
    app.use(express.json());
    app.use(logger);
    app.use(auth);

    app.get("/books", (req, res) => {
    res.send("Books");
    });
    ```

- Flow when calling /books: express.json() → logger → auth → route

---

##  Asynchronous Middleware + Errors

- If you use async functions:

    ```js
    app.use(async (req, res, next) => {
    try {
        await someAsyncTask();
        next();
    } catch (err) {
        next(err); // send to error handler
    }
    });
    ```

- Error Handling Middleware

    ```js
    app.get("/crash", (req, res) => {
    throw new Error("Something bad happened!");
    });

    app.use((err, req, res, next) => {
    console.error("Error: ", err.message);
    res.status(500).send("Internal Server Error");
    });
    ```
---

## A Practical Real-World Example (Full Flow)

- Token Authentication + Logging + JSON Parsing

    ```js
    const express = require("express");
    const app = express();

    app.use(express.json());

    // Logger
    app.use((req, res, next) => {
    console.log(`[${req.method}] ${req.url}`);
    next();
    });

    // Auth
    const auth = (req, res, next) => {
    if (req.headers.token !== "abc123") {
        return res.status(401).send("Invalid Token");
    }
    next();
    };

    app.get("/secure", auth, (req, res) => {
    res.send("Secure Route Accessed!");
    });

    // Error Middleware
    app.use((err, req, res, next) => {
    console.log("Error Occurred:", err.message);
    res.status(500).send("Server Error");
    });

    app.listen(3000);
    ```

-  When an error is written, the following information is added to the response:

    - The res.statusCode is set from err.status (or err.statusCode). If this value is outside the 4xx or 5xx range, it will be set to 500.

    - The res.statusMessage is set according to the status code.

    - The body will be the HTML of the status code message when in production environment, otherwise will be err.stack.

    - Any headers specified in an err.headers object.

- when you do not call next in an error-handling function, you are responsible for writing (and ending) the response. Otherwise, those requests will “hang” and will not be eligible for garbage collection.

---

## Reusable middleware arrays

- Middleware functions can also be grouped into arrays for better reusability.   
This example shows an array with a middleware sub-stack that handles GET requests to the /user/:id path:

    ```ts
    import { type Request, type Response, type NextFunction } from 'express';

    function logOriginalUrl(req: Request, res: Response, next: NextFunction) {
    console.log('Request URL:', req.originalUrl);
    next();
    }

    function logMethod(req: Request, res: Response, next: NextFunction) {
    console.log('Request Type:', req.method);
    next();
    }

    const logStuff = [logOriginalUrl, logMethod];
    app.get('/user/:id', logStuff, (req: Request, res: Response) => {
    res.send('User Info');
    });
    ```

