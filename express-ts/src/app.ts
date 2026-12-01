import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { logger } from "./middlewares/logger.middleware.js";
import { requestIdMiddleware } from "./middlewares/requestId.middleware.js";
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import { handleError } from "./lib/handleError.js";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(requestIdMiddleware);
app.use(logger);

app.use("/auth", authRouter);

app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({ message: "Welcome to My Express Buddy" });
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  handleError(err, res);
});

export default app;
