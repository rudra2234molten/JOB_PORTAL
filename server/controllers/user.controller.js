import User from "../models/user.model.js";
import { apiResponse } from "../utils/apiResponse.js";
import jwt from "jsonwebtoken";
import Company from "./../models/company.model.js";
import Application from "./../models/application.model.js";
import Job from "./../models/job.model.js";

//? SIGNUP
export const signUp = async (req, res, next) => {
  try {
    const { fullname, username, email, phonenumber, password, role } = req.body;
    if (
      !fullname ||
      !username ||
      !email ||
      !phonenumber ||
      !password ||
      !role
    ) {
      return apiResponse(res, 400, null, "All Fields Are Required.", false);
    }
    let user = await User.findOne({ $or: [{ username }, { email }] });
    if (user) {
      return apiResponse(
        res,
        401,
        null,
        "User Already Exists With this Username or Email.",
        false
      );
    }

    user = await User.create({
      fullname,
      username,
      email,
      phonenumber,
      password,
      role,
    });

    apiResponse(res, 200, { user: user }, "SignUp Successfull.", true);
  } catch (error) {
    console.log(`SignUp Error: ${error.message}`);
  }
};

//? SIGNiN
export const signIn = async (req, res, next) => {
  try {
    const { username, email, password, role } = req.body;
    if (!(username || email))
      return apiResponse(
        res,
        401,
        null,
        "Username or Email is Required.",
        false
      );

    let user = await User.findOne({ $or: [{ username }, { email }] });
    if (!user)
      return apiResponse(
        res,
        404,
        null,
        "User Not Found With This Username or Email.",
        false
      );
    const passwordMatch = await user.isPasswordCurrect(password);
    if (!passwordMatch) {
      return apiResponse(res, 400, null, "Invalid Password.", false);
    }

    if (role != user.role)
      return apiResponse(res, 400, null, "SignIn With Currect Role.", false);

    const token = await jwt.sign({ _id: user._id }, process.env.API_SECRET);
    const options = {
      maxAge: 24 * 60 * 60 * 1000,
      httpOnly: true,
      secure: true,
    };

    res.cookie("token", token, options);

    apiResponse(
      res,
      200,
      { user: user },
      `SignIn Successfull, Wellcome ${user.username}`,
      true
    );
  } catch (error) {
    console.log(`SignIn Error: ${error.message}`);
  }
};

//? SIGNOUT
export const signOut = async (req, res, next) => {
  try {
    res.cookie("token", "", { maxAge: 0 });
    apiResponse(res, 200, null, "SignOut Successfull.", true);
  } catch (error) {
    console.log(`SignOut Error: ${error.message}`);
  }
};

//? PROFILE-UPDATE
export const updateProfile = async (req, res, next) => {
  try {
    const { fullname, email, phonenumber, bio, skills } = req.body;
    const file = req.file;

    let user = await User.findById(req._id).select("-password");

    if (!user) return apiResponse(res, 404, null, "User Not Found.", false);

    if (fullname) user.fullname = fullname;
    if (email) user.email = email;
    if (phonenumber) user.phonenumber = phonenumber;
    if (bio) user.profile.bio = bio;
    if (skills) user.profile.skills = skills;

    await user.save();

    apiResponse(res, 200, { user: user }, "Profile Updated Successfull.", true);
  } catch (error) {
    console.log(`Profile Update Error: ${error.message}`);
  }
};

//? DELETE ACCOUNT
export const deleteAccount = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req._id);
    if (!user) {
      return apiResponse(res, 401, null, "Something Went Wrong.", false);
    }
    await Company.deleteMany({ user: req._id });
    await Application.deleteMany({ applicant: req._id });
    await Job.deleteMany({ created_by: req._id });
    apiResponse(res, 200, user, "Account Deleted Successfully.", true);
  } catch (error) {
    console.log(`Delete Account Error: ${error.message}`);
  }
};
