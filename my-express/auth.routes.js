import express from "express";
import { signupSchema } from "./schema.zod.js";

const authRouter = express.Router();

authRouter.post("/signup", async (req, res) => {
  try {
    console.log("Signing up");
    const raw = req.body;
    const data = signupSchema.parse(raw);
    res.send(data);
  } catch (error) {
    res.status(422).json({
      Error: error,
    });
  }
});

export default authRouter;
