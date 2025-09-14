import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String },
  city: { type: String },
  country: { type: String },
  location: { type: String },
  education: { type: String },
  profileImage: { type: String },
}, { timestamps: true });

export default mongoose.model("User", userSchema);
