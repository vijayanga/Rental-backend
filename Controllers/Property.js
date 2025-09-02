const multer = require("multer");
const cloudinary = require("../Config/cloudinary");
const Property = require("../models/Property");
const { Readable } = require("stream");

// Multer setup for image handling (in-memory storage)
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Add new property with image upload (optional)
const addProperty = async (req, res) => {
  try {
    const { location, price, propertyType, availability } = req.body;
    let imageUrl = null; // Default to null if no image

    // Only process image if file was uploaded
    if (req.file) {
      // Convert buffer to base64
      const base64Image = req.file.buffer.toString("base64");
      const dataURI = `data:${req.file.mimetype};base64,${base64Image}`;

      // Upload to Cloudinary
      const result = await cloudinary.uploader.upload(dataURI, {
        resource_type: "auto",
        public_id: `property_images/${Date.now()}`,
      });

      imageUrl = result.secure_url; // Set the image URL
    }

    // Save the property (with or without image)
    const newProperty = new Property({
      location,
      price,
      propertyType,
      availability,
      image: imageUrl, // This will be null if no image was uploaded
      userId: req.user._id, // Associate the property with the logged-in user
    });

    await newProperty.save();

    res.status(201).json({
      message: imageUrl
        ? "Property added successfully with image"
        : "Property added successfully without image",
      property: newProperty,
    });
  } catch (error) {
    console.error("Error in addProperty:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get all properties
const getProperties = async (req, res) => {
  try {
    const properties = await Property.find({ userId: req.user._id });
    res.status(200).json(properties);
  } catch (error) {
    console.error("Error fetching properties:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Update property by ID (including optional image upload)
const updateProperty = async (req, res) => {
  try {
    const { location, price, propertyType, availability } = req.body;
    let imageUrl = null;

    // Only upload new image if a file is provided
    if (req.file) {
      // Convert buffer to base64
      const base64Image = req.file.buffer.toString("base64");
      const dataURI = `data:${req.file.mimetype};base64,${base64Image}`;

      // Upload to Cloudinary
      const result = await cloudinary.uploader.upload(dataURI, {
        resource_type: "auto",
        public_id: `property_images/${Date.now()}`,
      });

      imageUrl = result.secure_url;
    }

    const updatedProperty = await Property.findByIdAndUpdate(
      req.params.id,
      {
        location,
        price,
        propertyType,
        availability,
        image: imageUrl || undefined, // Update image if provided
      },
      { new: true }
    );

    if (!updatedProperty) {
      return res.status(404).json({ message: "Property not found" });
    }

    res.status(200).json({
      message: "Property updated successfully",
      property: updatedProperty,
    });
  } catch (error) {
    console.error("Error updating property:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Delete property by ID
const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findByIdAndDelete(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }
    res.status(200).json({ message: "Property deleted successfully" });
  } catch (error) {
    console.error("Error deleting property:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  addProperty,
  getProperties,

  updateProperty,
  deleteProperty,
};
