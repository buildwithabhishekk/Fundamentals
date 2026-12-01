import app from "./app.js";

const PORT = 3000;

const server = app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT} successfully`);
});

// Graceful Shutdown

let isShuttingDown = false;

function shutdownAndExit(exitCode = 0) {
  // Prevent multiple shutdown attempts
  if (!isShuttingDown) {
    return;
  }

  isShuttingDown = true;

  console.log("Closing server...");

  // Force shutdown after 5 seconds
  const forceExitTimer = setTimeout(() => {
    console.error("Force shutdown after 5 seconds....");
    process.exit(exitCode);
  }, 5000);

  // Stop accepting new connection.
  // Existing connections are allowed to finish.
  server.close(() => {
    clearTimeout(forceExitTimer);
    console.log("Server closed. Exiting ...");
    process.exit(exitCode);
  });
}

// SIGTERM
process.on('SIGTERM', () => {
    console.log("SIGTERM received");
    shutdownAndExit(0);
})

// SIGINT
process.on("SIGINT", () => {
    console.log("SIGINT received");
    shutdownAndExit(0);
})

// Uncaught Exception
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception: ", err);
  shutdownAndExit(1);
});

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection: ", reason);
  throw reason; // // Convert rejection into an uncaught exception, so both fatal-error paths use the same shutdown logic.
});
