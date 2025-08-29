const cloudinary = require("cloudinary").v2;
const fs = require("fs");

// Configure Cloudinary with your credentials
cloudinary.config({
  cloud_name: "dwz1abkzc", // Replace with your Cloudinary cloud name
  api_key: "519114341699631", // Replace with your Cloudinary API key
  api_secret: "r7TbFNohRNHFuqy_2PQkmPs4Wt4", // Replace with your Cloudinary API secret
});

// Path to your image file
const imagePath = "images.jpeg"; // Local path to the image you want to upload

// Upload the image to Cloudinary
cloudinary.uploader.upload(imagePath, (error, result) => {
  if (error) {
    console.log("Error uploading image:", error);
  } else {
    console.log("Image uploaded successfully:", result);
    console.log("Image URL:", result.secure_url);
  }
});
