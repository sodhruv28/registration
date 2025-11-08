import User from "../models/userModel.js";
import multer from "multer";
import path from "path";
import fs from "fs";

// ==================== MULTER CONFIG ====================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = "uploads/";
    if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9) + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

export const upload = multer({ storage });

// ==================== CONTROLLERS ====================

// Create (Register new user)
export const createUser = async (req, res) => {
  try {
    const { name, email, phone, password, city } = req.body;
    const photo = req.file ? req.file.filename : null;

    const newUser = new User({ name, email, phone, password, city, photo });
    await newUser.save();

    res.status(201).json({ message: "User registered successfully", user: newUser });
  } catch (err) {
    console.error("Create Error:", err);
    res.status(500).json({ message: "Error creating user", error: err.message });
  }
};

// Get All Users
export const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: "Error fetching users", error: err.message });
  }
};

// Get Single User by ID
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: "Error fetching user", error: err.message });
  }
};

// Search by Name or Email
export const searchUser = async (req, res) => {
  try {
    // ✅ Correct way to get query parameter (?query=dhruv)
    const query = req.query.query;

    // Perform case-insensitive search
    const users = await User.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { email: { $regex: query, $options: "i" } },
      ],
    });

    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({
      message: "Error searching users",
      error: err.message,
    });
  }
};



// Update User
export const updateUser = async (req, res) => {
  try {
    const { name, email, phone, password, city } = req.body;
    const photo = req.file ? req.file.filename : null;

    const updatedData = { name, email, phone, password, city };
    if (photo) updatedData.photo = photo;

    const user = await User.findByIdAndUpdate(req.params.id, updatedData, { new: true });

    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ message: "User updated successfully", user });
  } catch (err) {
    res.status(500).json({ message: "Error updating user", error: err.message });
  }
};

// Delete User
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Delete photo file if exists
    if (user.photo && fs.existsSync(`uploads/${user.photo}`)) {
      fs.unlinkSync(`uploads/${user.photo}`);
    }

    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting user", error: err.message });
  }
};
