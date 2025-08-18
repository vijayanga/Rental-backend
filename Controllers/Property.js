const Property = require("../models/Property");

// Add new property
const addProperty = async (req, res) => {
  try {
    const { location, price, propertyType, availability } = req.body;

    const newProperty = new Property({
      location,
      price,
      propertyType,
      availability,
    });
    await newProperty.save();
    res
      .status(201)
      .json({ message: "Property added successfully", property: newProperty });
  } catch (error) {
    console.error("Error adding property:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Edit existing property
const editProperty = async (req, res) => {
  try {
    const { location, price, propertyType, availability } = req.body;
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    property.location = location || property.location;
    property.price = price || property.price;
    property.propertyType = propertyType || property.propertyType;
    property.availability = availability || property.availability;

    await property.save();
    res
      .status(200)
      .json({ message: "Property updated successfully", property });
  } catch (error) {
    console.error("Error editing property:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
const getproperty = async (req, res) => {
  try {
    const properties = await Property.find();
    res.status(200).json(properties);
  } catch (error) {
    console.error("Error fetching properties:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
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

module.exports = { addProperty, editProperty, getproperty, deleteProperty };
