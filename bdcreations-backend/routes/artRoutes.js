const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const {
  createArt,
  getAllArt,
  getSingleArt,
  deleteArt,
  updateArt,
} = require("../controllers/artController");

// Create art
// router.post("/", upload.single("image"), createArt);
router.post("/upload", upload.single("image"), createArt);

// Get all arts
router.get("/", getAllArt);

// ✅ Get single art by ID
router.get("/:id", getSingleArt);

// ✅ Update art
router.put("/:id", upload.single("image"), updateArt);

// Delete art
router.delete("/:id", deleteArt);

module.exports = router;
