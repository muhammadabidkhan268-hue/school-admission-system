import express from "express";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";
import {
  addSchool,
  deleteSchool,
  getSchoolById,
  getSchools,
  updateSchool
} from "../controllers/schools.js";

const router = express.Router();

router.get("/", getSchools);
router.get("/:id", getSchoolById);
router.post("/", auth, admin, addSchool);
router.put("/:id", auth, admin, updateSchool);
router.delete("/:id", auth, admin, deleteSchool);

export default router;
