import mongoose from "mongoose";
export default mongoose.model("Enquiry", new mongoose.Schema({
  name: { type: String, required: true, trim: true }, email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, trim: true, default: "" }, company: { type: String, trim: true, default: "" },
  budget: { type: String, trim: true, default: "" }, service: { type: String, trim: true, default: "" }, type: { type: String, enum: ["Enquiry", "Quotation"], default: "Enquiry" },
  message: { type: String, required: true, trim: true }, status: { type: String, enum: ["New", "Replied", "Archived"], default: "New" },
}, { timestamps: true }));
