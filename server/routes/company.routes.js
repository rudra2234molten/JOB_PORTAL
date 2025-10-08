import express from "express";
import {
  deleteCompany,
  getAllCompanies,
  getCompanyById,
  registerCompany,
  updateCompany,
} from "../controllers/company.controller.js";
import { isAuthenticated } from "./../middlewares/isAuthenticated.js";

const companyRoutes = express.Router();

companyRoutes.route("/register-company").post(isAuthenticated, registerCompany);
companyRoutes.route("/get-all-companies").get(isAuthenticated, getAllCompanies);
companyRoutes
  .route("/:id")
  .get(isAuthenticated, getCompanyById)
  .put(isAuthenticated, updateCompany)
  .delete(isAuthenticated, deleteCompany);

export default companyRoutes;
