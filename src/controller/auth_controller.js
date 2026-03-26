const { User } = require("../models");
const ExpressError = require("../utils/express_error");
const { Op, QueryTypes } = require("sequelize");
const bcrypt = require("bcrypt");
// const db = require("../models");
const jwt = require("jsonwebtoken");
module.exports.createUser = async (req, res, next) => {
  const { fullName, email, password, image, phone } = req.body;

  const existingUser = await User.findOne({
    where: {
      [Op.or]: [{ email }, { phone }],
    },
  });

  if (existingUser) {
    return next(new ExpressError(400, "User already exists"));
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    fullName,
    email,
    password: hashedPassword,
    profilePic: image,
    phone,
  });

  res.status(201).json({
    success: true,
    message: "Signup successful",
    user: {
      fullName: user.fullName,
      email: user.email,
    },
  });
};
module.exports.loginUser = async (req, res, next) => {
  const { email, password } = req.body;

  const user = await User.findOne({ where: { email: email } });
  if (!user) {
    return next(new ExpressError(400, "user not found with this email "));
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return next(new ExpressError(400, "invalid credentials "));
  }

  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET_KEY, {
    expiresIn: "90d",
  });

  res.status(200).json({
    success: true,
    message: "logged in successfully",
    data: {
      token: token,
    },
  });
};
