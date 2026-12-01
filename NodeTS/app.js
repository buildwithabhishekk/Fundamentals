import express from "express";
import fs from "fs";

const app = express();

async function test() {
  throw new Error("Boom - Unhandled Rejection");
}

app.get("/", async (req, res) => {
  console.log("Start");

  //   test(); // Unhandled Rejection

  setTimeout(() => {
    console.log("Timeout 1");
  }, 0);

  queueMicrotask(() => {
    console.log("It's micro task in Queue 1");
  });

  setImmediate(() => {
    console.log("Immediate 1");
    //   throw new Error("Boom"); // Uncaught Exception
  });

  process.nextTick(() => {
    console.log("Next Tick 1");
  });

  Promise.resolve().then(() => {
    console.log("Promise 1");
  });

  fs.readFile("abhi.txt", "utf8", (err, data) => {
    console.log("File being read: abhi.txt");
    console.log(data);
  });

  setImmediate(() => {
    console.log("Immediate 2");
  });

  queueMicrotask(() => {
    console.log("It's micro task in Queue 2");
  });

  console.log("end");

  res.status(200).json({
    message: "Request success",
  });
});

app.get("/event-loop", (req, res) => {
  console.log("1. Top-level START");

  for (let index = 0; index < 10000000000; index++) {
    console.log(index);
  }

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
  fs.readFile("abhi.txt", "utf8", () => {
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

  res.send("Bye");
});

export default app;
