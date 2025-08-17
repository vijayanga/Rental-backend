const express = require("express");
const { submitUser, getUsers } = require("../Controllers/User");
const router = express.Router();

router.post("/users/submit", submitUser);
router.get("/users", getUsers);
module.exports = router;
