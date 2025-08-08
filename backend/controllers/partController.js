
const Part = require("../models/Part");

// CREATE a part
 const createPart = async (req, res) => {
  try {
    const part = await Part.create(req.body);

    res.status(201).json({ message: "Part created successfully", part });
  } catch (error) {
    res.status(500).json({ message: "Failed to create part", error });
  }
};

// GET all parts
 const getAllParts = async (req, res) => {
  try {
    const parts = await Part.find();
    res.status(200).json(parts);
  } catch (error) {
    res.status(500).json({message: "Failed to fetch parts", error});
  }
};

// GET single part by ID
 const getPartById = async (req, res) => {
  try {
    const part = await Part.findById(req.params.id);
    if (!part) return res.status(404).json({ message: "Part not found" });
    res.status(200).json(part);
  } catch (error) {
    res.status(500).json({ message: "Error fetching part", error });
  }
};

// UPDATE part
 const updatePart = async (req, res) => {
  try {
    const part = await Part.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!part) return res.status(404).json({ message: "Part not found" });
    res.status(200).json({ message: "Part updated", part });
  } catch (error) {
    res.status(500).json({ message: "Error updating part", error });
  }
};

// DELETE part
 const deletePart = async (req, res) => {
  try {
    const part = await Part.findByIdAndDelete(req.params.id);
    if (!part) return res.status(404).json({ message: "Part not found" });
    res.status(200).json({ message: "Part deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting part", error });
  }
};

module.exports = { createPart, getAllParts, getPartById,updatePart,deletePart };
