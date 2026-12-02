import Setting from "../models/Setting.js";
import Service from "../models/Service.js";
import Project from "../models/Project.js";
import Client from "../models/Client.js";
import Enquiry from "../models/Enquiry.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getSite = asyncHandler(async (_req, res) => {
  const [settings, services, projects, clients] = await Promise.all([
    Setting.findOne().lean(),
    Service.find({ published: true }).sort({ number: 1 }).lean(),
    Project.find({ status: "Published" }).sort({ sortOrder: 1, createdAt: -1 }).lean(),
    Client.find({ published: true }).sort({ sortOrder: 1, name: 1 }).lean(),
  ]);
  const whatsappNumber = process.env.WHATSAPP_NUMBER?.replace(/\D/g, "") || "";
  res.json({ settings, services, projects, clients, whatsappNumber });
});

export const createEnquiry = asyncHandler(async (req, res) => {
  const { name, email, message, phone, company, budget, service, type } = req.body;
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: "Name, email and message are required." });
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: "Please enter a valid email address." });
  const enquiry = await Enquiry.create({ name, email, message, phone, company, budget, service, type });
  res.status(201).json({ message: type === "Quotation" ? "Thanks — your quotation request has been received." : "Thanks — your enquiry has been received.", enquiry });
});
