import { populate } from "dotenv";
import Application from "../models/application.model.js";
import Job from "../models/job.model.js";
import { apiResponse } from "../utils/apiResponse.js";

//* JOB APPLY FOR STUDENT
export const applyJob = async (req, res, next) => {
  try {
    const { id: jobId } = req.params;
    let application = await Application.findOne({
      $and: [{ job: jobId }, { applicant: req._id }],
    });
    if (application) {
      return apiResponse(
        res,
        401,
        null,
        "Already Applied For This Job.",
        false
      );
    }
    application = await Application.create({ job: jobId, applicant: req._id });
    const job = await Job.findById(jobId);
    await job.updateOne({ $push: { applications: application } });
    apiResponse(
      res,
      200,
      { application: application },
      "Job Applied Successfully.",
      true
    );
  } catch (error) {
    console.log(`Application Creation Error: ${error.message}`);
  }
};

//* GET APPLIED JOBS(STUDENT)
export const getApplyedJobs = async (req, res, next) => {
  try {
    const appliedJobs = await Application.find({ applicant: req._id })
      .sort({
        createdAt: -1,
      })
      .populate({
        path: "job",
        options: { sort: { createdAt: -1 } },
        populate: { path: "company", options: { sort: { createdAt: -1 } } },
      });

    if (!appliedJobs) {
      return apiResponse(res, 400, null, "Applied Jobs Not Found.", false);
    }

    apiResponse(
      res,
      200,
      { appliedJobs: appliedJobs },
      "Applied Jobs Get Successfully.",
      true
    );
  } catch (error) {
    console.log(`Get Applyed Jobs Error: ${error.message}`);
  }
};

//* GET ALL APPLICATIONS FOR ADMIN
export const getAllJobApplications = async (req, res, next) => {
  try {
    const { id: jobId } = req.params;
    const job = await Job.findById(jobId).populate({ path: "applications" });
    if (!job) {
      return apiResponse(res, 404, null, "Job Applications Not Found.", false);
    }

    apiResponse(
      res,
      200,
      { jobdata: job },
      "Job Application Get Successfully.",
      true
    );
  } catch (error) {
    console.log(`Get All Applications Error: ${error.message}`);
  }
};

//* UPDATE JOB APPLICATION(ADMIN)
export const updateJobApplication = async (req, res, next) => {
  try {
    const { status } = req.body;
    const { id: applicationId } = req.params;
    const updatedApplication = await Application.findByIdAndUpdate(
      applicationId,
      { status },
      { new: true }
    );

    apiResponse(
      res,
      200,
      { updateJobApplication: updatedApplication },
      "Job Application Updated Successfully.",
      true
    );
  } catch (error) {
    console.log(`Update Job Application Error: ${error.message}`);
  }
};
