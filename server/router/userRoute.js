import express from "express";
import multer from "multer";
import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  searchUser, // 👈 import this
} from "../controllers/userController.js";

const router = express.Router();

// Multer setup for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// ✅ Routes
router.post("/add", upload.single("image"), createUser);
router.get("/", getUsers);

// 👇 ADD THIS LINE (before the :id route)
router.get("/search", searchUser);

router.get("/:id", getUserById);
router.put("/:id", upload.single("image"), updateUser);
router.delete("/:id", deleteUser);

export default router;
