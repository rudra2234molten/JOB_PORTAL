import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { config } from "dotenv";
import connectDb from "./config/db.js";
import userRoutes from "./routes/user.routes.js";
import companyRoutes from "./routes/company.routes.js";
import jobRoutes from "./routes/job.routes.js";
import jobApplicationRoutes from "./routes/jobApplication.routes.js";
import errorMiddleware from "./middlewares/apiError.js";

config();
const app = express();

//! Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);
app.use(errorMiddleware);

//! Routes
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/company", companyRoutes);
app.use("/api/v1/job", jobRoutes);
app.use("/api/v1/application", jobApplicationRoutes);

//! Api response
app.get("/", (req, res) => res.send("Api is working."));

//! Connecting with database
app.listen(process.env.PORT, async () => {
  await connectDb();
  console.log(`Server running on port ${process.env.PORT}`);
});
