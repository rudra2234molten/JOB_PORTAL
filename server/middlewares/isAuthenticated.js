import { apiResponse } from "../utils/apiResponse.js";
import jwt from "jsonwebtoken";

export const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return apiResponse(res, 400, null, "User Not Authenticated.", false);
    }

    const decoded = await jwt.verify(token, process.env.API_SECRET);
    if (!decoded) {
      return apiResponse(res, 400, null, "Invalid Token.", false);
    }
    req._id = decoded._id;
    next();
  } catch (error) {
    console.log(`Authentication Error: ${error.message}`);
  }
};
