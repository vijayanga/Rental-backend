const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const db = require("./Config/db");
const propertyRoutes = require("./Routes/property");
const auth = require("./middleware/auth"); // Add this line

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Connect to MongoDB
db();

// Routes
app.use("/api", require("./Routes/user"));

// Protect property routes with authentication
app.use("/api", auth, propertyRoutes); // Add auth middleware here

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
