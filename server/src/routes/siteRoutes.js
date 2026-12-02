import { Router } from "express";
import { createEnquiry, getSite } from "../controllers/siteController.js";
const router = Router();
router.get("/site", getSite);
router.post("/enquiries", createEnquiry);
export default router;
