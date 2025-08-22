const express = require("express");
const {
  addProperty,
  editProperty,
  getproperty,
  deleteProperty,
} = require("../Controllers/Property");
const { get } = require("mongoose");
const router = express.Router();

// Route to add a new property
router.post("/properties", addProperty);

// Route to edit an existing property by ID
router.put("/properties/:id", editProperty);
router.get("/properties", getproperty);
router.delete("/properties/:id", deleteProperty);

module.exports = router;
