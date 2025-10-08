import express from "express";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import {
  applyJob,
  getAllJobApplications,
  getApplyedJobs,
  updateJobApplication,
} from "../controllers/application.controller.js";

const jobApplicationRoutes = express.Router();

jobApplicationRoutes.route("/:id/applyjob").get(isAuthenticated, applyJob);
jobApplicationRoutes
  .route("/:id/all-job-applications")
  .get(isAuthenticated, getAllJobApplications);
jobApplicationRoutes
  .route("/get-applied-jobs")
  .get(isAuthenticated, getApplyedJobs);
jobApplicationRoutes
  .route("/status/:id/update-application")
  .post(isAuthenticated, updateJobApplication);

export default jobApplicationRoutes;
