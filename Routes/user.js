const express = require("express");
const { submitUser, loginUser } = require("../Controllers/User");
const router = express.Router();

router.post("/users/submit", submitUser);
router.post("/users/login", loginUser);
module.exports = router;
