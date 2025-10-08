import express from "express";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import {
  createJob,
  deleteJob,
  getAdminJobs,
  getAllJobs,
  getJobById,
  getSearchedJobs,
  updateJob,
} from "../controllers/job.controller.js";

const jobRoutes = express.Router();

jobRoutes.route("/create-job").post(isAuthenticated, createJob);
jobRoutes.route("/get-searched-jobs").get(isAuthenticated, getSearchedJobs);
jobRoutes.route("/get-all-jobs").get(isAuthenticated, getAllJobs);
jobRoutes.route("/get-all-created-jobs").get(isAuthenticated, getAdminJobs);
jobRoutes
  .route("/:id")
  .get(isAuthenticated, getJobById)
  .put(isAuthenticated, updateJob)
  .delete(isAuthenticated, deleteJob);

export default jobRoutes;
