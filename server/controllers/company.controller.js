import Company from "../models/company.model.js";
import { apiResponse } from "../utils/apiResponse.js";

export const registerCompany = async (req, res, next) => {
  try {
    const { companyname } = req.body;
    if (!companyname) {
      return apiResponse(res, 400, null, "Company Name Is Required.", false);
    }

    let company = await Company.findOne({ name: companyname });
    if (company) {
      return apiResponse(res, 404, null, "Company Name Alredy Taken.", false);
    }

    company = await Company.create({ name: companyname, user: req._id });

    apiResponse(
      res,
      200,
      { company: company },
      "Company Register Successfull.",
      true
    );
  } catch (error) {
    console.log(`Company Register Error: ${error.message}`);
  }
};

export const getAllCompanies = async (req, res, next) => {
  try {
    const companies = await Company.find({ user: req._id });
    if (!companies) {
      return apiResponse(res, 404, null, "Companies Not Found.", false);
    }
    apiResponse(
      res,
      200,
      { companies: companies },
      "Get Companies Successfull.",
      true
    );
  } catch (error) {
    console.log(`Get Companies Error: ${error.message}`);
  }
};

export const getCompanyById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const company = await Company.findById(id);
    if (!company) {
      return apiResponse(res, 404, null, "Company Not Found.", false);
    }
    apiResponse(
      res,
      200,
      { company: company },
      "Get Company Successfull.",
      true
    );
  } catch (error) {
    console.log(`Get Single Company Error: ${error.message}`);
  }
};

export const updateCompany = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description, website, location } = req.body;
    const company = await Company.findById(id);
    if (!company) {
      return apiResponse(res, 404, null, "Company Not Found.", false);
    }
    if (name) company.name = name;
    if (description) company.description = description;
    if (website) company.website = website;
    if (location) company.location = location;

    await company.save();

    apiResponse(
      res,
      200,
      { company: company },
      "Company Update Successfull.",
      true
    );
  } catch (error) {
    console.log(`Update Company Error: ${error.message}`);
  }
};

export const deleteCompany = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Company.findByIdAndDelete(id);
    apiResponse(res, 200, null, "Company Deleted Successfully", true);
  } catch (error) {
    console.log(`Delete Company Error: ${error.message}`);
  }
};
