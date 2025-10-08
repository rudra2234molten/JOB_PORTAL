import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new Schema(
  {
    fullname: {
      type: String,
      required: [true, "Please Enter A FullName."],
    },
    username: {
      type: String,
      required: [true, "Please Enter A username."],
    },
    email: {
      type: String,
      required: [true, "Please Enter A Email."],
      unique: true,
    },
    phonenumber: {
      type: Number,
      required: [true, "Please Enter A PhoneNumber."],
    },
    password: {
      type: String,
      required: [true, "Please Enter A Password."],
    },
    role: {
      type: String,
      required: [true, "Please Choose A Role."],
      enum: ["student", "recruiter"],
    },
    profile: {
      bio: { type: String },
      skills: [{ type: String }],
      resume: { type: String },
      company: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company",
      },
      profilephoto: {
        type: String,
        default:
          "https://res.cloudinary.com/dbm4zsa3j/image/upload/v1759813267/profile_ad74sn.png",
      },
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.isPasswordCurrect = async function (password) {
  return await bcrypt.compare(password, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;
