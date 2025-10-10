import axios from "axios";

const UPLOAD_URL = `https://api.cloudinary.com/v1_1/dbm4zsa3j/image/upload`;

const CloudinaryUpload = async (file) => {
  const formData = new FormData();
  formData.append("upload_preset", "photo_preset");
  formData.append("file", file);
  try {
    const response = await axios.post(UPLOAD_URL, formData);
    return await response.data.secure_url;
  } catch (error) {
    console.error(`Cloudinary upload failed: ${error.message}`);
    return null;
  }
};

export default CloudinaryUpload;
