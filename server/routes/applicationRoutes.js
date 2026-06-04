import express from "express";
import {
  getApplications,
  addApplication,
  deleteApplication,
  updateApplication
} from "../controllers/applicationController.js";

const router = express.Router();

router.get("/", getApplications);
router.post("/", addApplication);
router.put("/:id", updateApplication);
router.delete("/:id", deleteApplication);


export default router;