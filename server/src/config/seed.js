import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Setting from "../models/Setting.js";
import Service from "../models/Service.js";
import Project from "../models/Project.js";
import Enquiry from "../models/Enquiry.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const legacyDataPath = path.resolve(__dirname, "../../data/site-data.json");
export default async function seedDatabase() {
  if (await Setting.exists({})) return;
  const legacy = JSON.parse(fs.readFileSync(legacyDataPath, "utf8"));
  await Setting.create(legacy.settings);
  await Service.insertMany(legacy.services);
  await Project.insertMany(legacy.projects);
  if (legacy.enquiries?.length) await Enquiry.insertMany(legacy.enquiries);
  console.log("Imported initial content into MongoDB");
}
