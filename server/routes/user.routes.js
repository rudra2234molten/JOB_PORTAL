import express from "express";
import {
  deleteAccount,
  signIn,
  signOut,
  signUp,
  updateProfile,
} from "../controllers/user.controller.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";

const userRoutes = express.Router();

userRoutes.route("/signup").post(signUp);
userRoutes.route("/signin").post(signIn);
userRoutes.route("/signout").get(isAuthenticated, signOut);
userRoutes.route("/profile/update").put(isAuthenticated, updateProfile);
userRoutes.route("/delete-account").delete(isAuthenticated, deleteAccount);

export default userRoutes;
