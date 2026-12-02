import Setting from "../models/Setting.js";
import Service from "../models/Service.js";
import Project from "../models/Project.js";
import Enquiry from "../models/Enquiry.js";
import Client from "../models/Client.js";
import asyncHandler from "../utils/asyncHandler.js";

const findOr404 = async (Model, id, label) => {
  const item = await Model.findById(id);
  if (!item) { const error = new Error(`${label} not found.`); error.status = 404; throw error; }
  return item;
};

export const getDashboard = asyncHandler(async (_req, res) => {
  const [settings, services, projects, enquiries, clients] = await Promise.all([
    Setting.findOne().lean(), Service.find().sort({ number: 1 }).lean(),
    Project.find().sort({ sortOrder: 1, createdAt: -1 }).lean(), Enquiry.find().sort({ createdAt: -1 }).lean(),
    Client.find().sort({ sortOrder: 1, name: 1 }).lean(),
  ]);
  res.json({ settings, services, projects, enquiries, clients });
});

export const updateSettings = asyncHandler(async (req, res) => {
  const settings = await Setting.findOneAndUpdate({}, req.body, { new: true, runValidators: true });
  res.json(settings);
});

export const createService = asyncHandler(async (req, res) => {
  if (!req.body.title?.trim() || !req.body.description?.trim()) return res.status(400).json({ error: "A service title and description are required." });
  const count = await Service.countDocuments();
  res.status(201).json(await Service.create({ ...req.body, number: String(count + 1).padStart(2, "0") }));
});
export const updateService = asyncHandler(async (req, res) => {
  const service = await findOr404(Service, req.params.id, "Service");
  Object.assign(service, req.body); await service.save(); res.json(service);
});
export const deleteService = asyncHandler(async (req, res) => {
  await (await findOr404(Service, req.params.id, "Service")).deleteOne(); res.status(204).end();
});

export const createProject = asyncHandler(async (req, res) => {
  if (!req.body.name?.trim() || !req.body.category?.trim()) return res.status(400).json({ error: "Project name and category are required." });
  const lastProject = await Project.findOne().sort({ sortOrder: -1 }).select("sortOrder").lean();
  const project = await Project.create({ ...req.body, sortOrder: (lastProject?.sortOrder ?? -1) + 1, mark: req.body.mark?.slice(0, 1).toUpperCase() || req.body.name[0], status: "Draft" });
  res.status(201).json(project);
});
export const reorderProjects = asyncHandler(async (req, res) => {
  const { ids } = req.body;
  if (!Array.isArray(ids) || ids.some((id) => typeof id !== "string") || new Set(ids).size !== ids.length) {
    return res.status(400).json({ error: "Provide each project ID once in the desired order." });
  }
  const projects = await Project.find({ _id: { $in: ids } }).select("_id").lean();
  if (projects.length !== ids.length || projects.length !== await Project.countDocuments()) {
    return res.status(400).json({ error: "The project list changed. Refresh and try again." });
  }
  await Project.bulkWrite(ids.map((id, sortOrder) => ({
    updateOne: { filter: { _id: id }, update: { $set: { sortOrder } } },
  })));
  res.json({ message: "Project order saved." });
});
export const updateProject = asyncHandler(async (req, res) => {
  const project = await findOr404(Project, req.params.id, "Project");
  Object.assign(project, req.body); await project.save(); res.json(project);
});
export const deleteProject = asyncHandler(async (req, res) => {
  await (await findOr404(Project, req.params.id, "Project")).deleteOne(); res.status(204).end();
});

export const createClient = asyncHandler(async (req, res) => {
  if (!req.body.name?.trim()) return res.status(400).json({ error: "A client name is required." });
  const sortOrder = await Client.countDocuments();
  res.status(201).json(await Client.create({ ...req.body, sortOrder }));
});
export const reorderClients = asyncHandler(async (req, res) => {
  const { ids } = req.body;
  if (!Array.isArray(ids) || ids.some((id) => typeof id !== "string") || new Set(ids).size !== ids.length) {
    return res.status(400).json({ error: "Provide each client ID once in the desired order." });
  }
  const clients = await Client.find({ _id: { $in: ids } }).select("_id").lean();
  if (clients.length !== ids.length || clients.length !== await Client.countDocuments()) {
    return res.status(400).json({ error: "The client list changed. Refresh and try again." });
  }
  await Client.bulkWrite(ids.map((id, sortOrder) => ({
    updateOne: { filter: { _id: id }, update: { $set: { sortOrder } } },
  })));
  res.json({ message: "Client order saved." });
});
export const updateClient = asyncHandler(async (req, res) => {
  const client = await findOr404(Client, req.params.id, "Client");
  Object.assign(client, req.body); await client.save(); res.json(client);
});
export const deleteClient = asyncHandler(async (req, res) => {
  await (await findOr404(Client, req.params.id, "Client")).deleteOne(); res.status(204).end();
});

export const updateEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await findOr404(Enquiry, req.params.id, "Enquiry");
  enquiry.status = req.body.status === "Archived" ? "Archived" : "Replied";
  await enquiry.save(); res.json(enquiry);
});
