const express = require("express");
const router = express.Router();

const {
   createPart,
  getAllParts,
  getPartById,
  updatePart,
  deletePart,
} = require("../controllers/partController");



// const router = express.Router();

// POST: Add new part
router.post("/add", createPart);

// GET: View all parts
router.get("/", getAllParts);

// GET: View single part
router.get("/:id", getPartById);

// PUT: Update part
router.put("/:id", updatePart);

// DELETE: Delete part
router.delete("/:id", deletePart);



module.exports = router;
