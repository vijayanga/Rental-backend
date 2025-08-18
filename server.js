const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const db = require("./Config/db");
const propertyRoutes = require("./Routes/property");

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Connect to MongoDB
db();

// Routes (you can add more routes later here)
app.use("/api", require("./Routes/user"));
app.use("/api", propertyRoutes);
// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
