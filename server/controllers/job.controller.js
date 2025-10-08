import Job from "../models/job.model.js";
import { apiResponse } from "../utils/apiResponse.js";

//* FOR ADMIN TO CREATE JOBS
export const createJob = async (req, res, next) => {
  try {
    const {
      title,
      description,
      requirements,
      position,
      jobtype,
      experience,
      location,
      salary,
      companyid,
    } = req.body;
    if (
      !title ||
      !description ||
      !requirements ||
      !position ||
      !jobtype ||
      !experience ||
      !location ||
      !salary ||
      !companyid
    ) {
      return apiResponse(res, 400, null, "All Fields Are Required.", false);
    }

    const job = await Job.create({
      title,
      description,
      requirements,
      position,
      experience,
      jobtype,
      location,
      salary,
      company: companyid,
      created_by: req._id,
    });
    apiResponse(res, 200, { job: job }, "Job Created Successfully.", true);
  } catch (error) {
    console.log(`Create Job Error: ${error.message}`);
  }
};

//* UPDATE JOB FOR ADMIN
export const updateJob = async (req, res, next) => {
  try {
    const {
      title,
      description,
      requirements,
      position,
      jobtype,
      experience,
      location,
      salary,
      companyid,
    } = req.body;
    const { id } = req.params;
    const job = await Job.findByIdAndUpdate(
      id,
      {
        title,
        description,
        requirements,
        position,
        experience,
        jobtype,
        location,
        salary,
        companyid,
      },
      { new: true }
    );
    apiResponse(
      res,
      200,
      { updatedJob: job },
      "Job Updated Successfully.",
      true
    );
  } catch (error) {
    console.log(`Update Job Error: ${error.message}`);
  }
};

//* DELETE JOB
export const deleteJob = async (req, res, next) => {
  try {
    const { id } = req.params;
    const job = await Job.findByIdAndDelete(id);
    if (!job) {
      return apiResponse(res, 401, null, "Something went Wrong.", false);
    }
    apiResponse(res, 200, job, "Job Deleted Successfully.", true);
  } catch (error) {
    console.log(`Delete Job Error: ${error.message}`);
  }
};

//* FOR STUDENTS TO GET SEARCHED JOBS
export const getSearchedJobs = async (req, res, next) => {
  try {
    const { keyword } = req.query;
    const query = {
      $or: [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
      ],
    };

    const jobs = await Job.find(query);
    if (!jobs) {
      return apiResponse(res, 404, null, "Jobs Not Found.", false);
    }

    apiResponse(res, 200, { jobs: jobs }, "Get All Jobs Successfully.", true);
  } catch (error) {
    console.log(`Get Searched JOb Error: ${error.message}`);
  }
};

//* GET ALL JOBS
export const getAllJobs = async (req, res, next) => {
  try {
    const jobs = await Job.find();
    if (!jobs) {
      return apiResponse(res, 404, null, "Jobs Not Found.", false);
    }
    apiResponse(res, 200, jobs, "Get All Jobs Successfully.", true);
  } catch (error) {
    console.log(`Get All Job Error: ${error.message}`);
  }
};

//* GET INDIVIDUAL JOB
export const getJobById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const job = await Job.findById(id);

    if (!job) {
      return apiResponse(res, 404, null, "Job Not Found.", false);
    }

    apiResponse(res, 200, { job: job }, "Get Job Successfully.", true);
  } catch (error) {
    console.log(`Get Job By Id Error:${error.message}`);
  }
};

//* ALL JOBS CREATED BY ADMIN
export const getAdminJobs = async (req, res, next) => {
  try {
    const jobs = await Job.find({ created_by: req._id });
    if (!jobs) {
      return apiResponse(res, 404, null, "Jobs Not Found.", false);
    }

    apiResponse(res, 200, { jobs: jobs }, "Get All Jobs From Admin", true);
  } catch (error) {
    console.log(`Get Admin Jobs Error: ${error.message}`);
  }
};
