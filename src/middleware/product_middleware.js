const {
  createProductSchema,
  updateProductSchema,
} = require("../validations/product_validation");

module.exports.validateProduct = (req, res, next) => {
  const { error, value } = createProductSchema.validate(req.body);
  if (error) {
    return res
      .status(400)
      .json({ success: false, message: error.details[0].message });
  }
  req.body = value;
  next();
};

module.exports.validateUpdateProduct = (req, res, next) => {
  const { error, value } = updateProductSchema.validate(req.body);
  if (error) {
    return res
      .status(400)
      .json({ success: false, message: error.details[0].message });
  }
  req.body = value;
  next();
};
