const Art = require("../models/artModel");

// Create art
const createArt = async (req, res) => {
  try {
    const { name, description, isFeatured } = req.body;
    const image = `/uploads/${req.file.filename}`;
    const newArt = new Art({ name, description, isFeatured, image });
    await newArt.save();
    res.status(201).json(newArt);
  } catch (error) {
    res.status(500).json({ message: "Error uploading art", error: error.message });
  }
};

// Get all art
const getAllArt = async (req, res) => {
  try {
    const arts = await Art.find();
    res.json(arts);
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
};

// Delete art
const deleteArt = async (req, res) => {
  try {
    const art = await Art.findByIdAndDelete(req.params.id);

    if (!art) {
      return res.status(404).json({ message: "Art not found" });
    }

    res.status(200).json({ message: "Art deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Get single art
const getSingleArt = async (req, res) => {
  try {
    const art = await Art.findById(req.params.id);
    if (!art) return res.status(404).json({ message: "Art not found" });
    res.status(200).json(art);
  } catch (error) {
    res.status(500).json({ message: "Error fetching art", error });
  }
};

// ✅ Update art
const updateArt = async (req, res) => {
  try {
    const { name, description, isFeatured } = req.body;
    const updatedFields = {
      name,
      description,
      isFeatured,
    };

    if (req.file) {
      updatedFields.image = `/uploads/${req.file.filename}`;  // ✅ Add correct path
    }


    const updatedArt = await Art.findByIdAndUpdate(req.params.id, updatedFields, {
      new: true,
    });

    if (!updatedArt) {
      return res.status(404).json({ message: "Art not found" });
    }

    res.status(200).json(updatedArt);
  } catch (error) {
    res.status(500).json({ message: "Error updating art", error });
  }
};

module.exports = {
  createArt,
  getAllArt,
  getSingleArt,
  updateArt,
  deleteArt,
};

