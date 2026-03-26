const jwt = require("jsonwebtoken");
const { Product } = require("../models");

const {
  createUserSchema,
  createLoginUserSchema,
} = require("../validations/user_validation");
const ExpressError = require("../utils/express_error");

module.exports.verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new ExpressError(401, "Unauthorized"));
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return next(new ExpressError(401, "No token provided"));
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET_KEY);

    req.user = payload;
    next();
  } catch (error) {
    return next(new ExpressError(401, "Invalid token"));
  }
};

module.exports.validateUser = (req, res, next) => {
  const { error, value } = createUserSchema.validate(req.body);

  if (error) {
    return next(new ExpressError(400, error.details[0].message));
  }

  req.body = value;
  next();
};

module.exports.validateLogin = (req, res, next) => {
  const { error, value } = createLoginUserSchema.validate(req.body);

  if (error) {
    return next(new ExpressError(400, error.details[0].message));
  }

  req.body = value;
  next();
};

module.exports.isOwner = async (req, res, next) => {
  try {
    const { userId } = req.user;
    const { id } = req.params;

    const product = await Product.findByPk(id);

    if (!product) {
      return next(new ExpressError(404, "Product not found"));
    }

    if (product.userId != userId) {
      return next(
        new ExpressError(
          403,
          "You are not authorized to perform this operation",
        ),
      );
    }

    next();
  } catch (err) {
    next(err);
  }
};
