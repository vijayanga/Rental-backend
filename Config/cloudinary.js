const cloudinary = require("cloudinary").v2;

// Configure Cloudinary with your credentials
cloudinary.config({
  cloud_name: "dwz1abkzc", // Replace with your Cloudinary cloud name
  api_key: "519114341699631", // Replace with your Cloudinary API key
  api_secret: "r7TbFNohRNHFuqy_2PQkmPs4Wt4", // Replace with your Cloudinary API secret
});

module.exports = cloudinary;
