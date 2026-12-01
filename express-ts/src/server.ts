import app from "./app.js";
import config from "./config/config.js";
import { db } from "./db/db.js";
import http from "node:http";
import logger from "./lib/logger.js";
import mongoose from "mongoose";

await db(config.MongoDBUri);

const server = http.createServer(app);

let isShuttingDown = false;

async function shutDownAndExit(exitCode = 0) {
  if (!isShuttingDown) return;

  isShuttingDown = true;

  logger.info("Graceful shutdown started");

  const forcedExitTimer = setTimeout(() => {
    logger.error("Force shutdown after 5seconds");
    process.exit(1);
  }, 5000);

  try {
    await new Promise<void>((resolve) => {
      server.close(() => resolve());
    });

    logger.info("HTTP server closed");

    await mongoose.connection.close();

    logger.info("MongoDb connection closed");

    clearTimeout(forcedExitTimer);

    process.exit(exitCode);
  } catch (err) {
    clearTimeout(forcedExitTimer);

    logger.error({ err }, "Error during graceful shutdown");

    process.exit(1);
  }
}

process.on("SIGTERM", () => {
  logger.info("SIGTERM received");
  shutDownAndExit(0);
});

process.on("SIGINT", () => {
  logger.info("SIGINT received");
  shutDownAndExit(0);
});

process.on("uncaughtException", (err) => {
  logger.error({ err }, "Uncaught Exception");

  shutDownAndExit(1);
});

process.on("unhandledRejection", (reason) => {
  logger.error({ reason }, "Unhandled promise rejection");

  shutDownAndExit(1);
});

server.listen(config.port, () => {
  console.log(`Server listening on port: ${config.port}`);
});
