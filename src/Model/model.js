import mongoose, { Types } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const Schema = new mongoose.Schema(
  {
    Name: {
      type: String,
      requar: true,
      lowercase: true,
    },
    Email: {
      type: String,
      requar: true,
    },
    Mob: {
      type: Number,
      requar: true,
    },
    Password: {
      type: String,
      requar: true,
    },
    refreshToken: {
      type: String,
    },
  },
  { timestamps: true },
);

Schema.pre("save", async function (next) {
  if (this.isModified("Password")) {
    this.Password = await bcrypt.hash(this.Password, 10);
  }
  // next();
});
Schema.methods.isPasswordCorrect = async function (password) {
  try {
    reqs = await bcrypt.compare(password, this.Password);
    return reqs;
  } catch (error) {
    console.log("password Error", error);
  }
};

Schema.methods.RefreshToken = async function () {
  return jwt.sign(
    {
      id: this._id,
      name: this.Name,
      email: this.Email,
    },
    process.env.REFRESHTOKEN,
    {
      expiresIn: process.env.Expirey_REFTOKEN,
    },
  );
};
Schema.methods.AccessToken = async function () {
  return jwt.sign(
    {
      id: this._id,
      name: this.Name,
      email: this.Email,
    },
    process.env.Access_TOKEN,
    {
      expiresIn: process.env.Expiry_AccessToken,
    },
  );
};
export const Data = mongoose.model("Data", Schema);
