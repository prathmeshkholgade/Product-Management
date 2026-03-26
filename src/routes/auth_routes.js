const express = require("express");
const { User } = require("../models");
const router = express.Router();

const {
  validateLogin,
  validateUser,
} = require("../middleware/auth_middleware");

const { createUser, loginUser } = require("../controller/auth_controller");

const asyncWrap = require("../utils/async_wrap");

router.post("/login", validateLogin, asyncWrap(loginUser));

router.post("/signup", validateUser, asyncWrap(createUser));

module.exports = router;
