const express = require("express");
const {
  addProperty,
  getProperties,

  updateProperty,
  deleteProperty,
} = require("../Controllers/Property");
const multer = require("multer");
const router = express.Router();

// Multer setup for image upload
const storage = multer.memoryStorage(); // Store the image in memory
const upload = multer({ storage: storage }); // Multer instance with memory storage

// Route to add a new property (use multer's upload middleware)
router.post("/properties", upload.single("image"), addProperty); // Ensure the field name matches the key in form-data

// Route to get all properties
router.get("/properties", getProperties);

// Route to get a property by ID

// Route to update a property by ID (with optional image upload)
router.put("/properties/:id", upload.single("image"), updateProperty);

// Route to delete a property by ID
router.delete("/properties/:id", deleteProperty);

module.exports = router;
