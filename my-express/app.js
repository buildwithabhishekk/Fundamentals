import express from "express";
import authRouter from "./auth.routes.js";

export const app = express();

app.use(express.json());

const logger = (req, res, next) => {
  console.log(`method: ${req?.method}`);
  console.log(`url: ${req?.url}`);
  next();
};

app.use(logger);
app.use("/auth", authRouter);

app.get("/", (req, res) => {
  res.send("Hello AK!!!!");
});
