import mongoose, { Schema } from "mongoose";

const jobSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Please Enter Job Title."],
    },
    description: {
      type: String,
      required: [true, "Please Enter Job Description."],
    },
    requirements: [{ type: String, required: true }],
    experience: {
      type: Number,
      required: [true, "Please Enter Experience."],
    },
    salary: {
      type: Number,
      required: [true, "Please Enter Salary."],
    },
    location: {
      type: String,
      required: [true, "Please Enter Location."],
    },
    jobtype: {
      type: String,
      required: [true, "Please Enter Job Type."],
    },
    position: {
      type: String,
      required: [true, "Please Enter Job Position."],
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
    created_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    applications: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Application",
      },
    ],
  },
  { timestamps: true }
);

const Job = mongoose.model("Job", jobSchema);

export default Job;
