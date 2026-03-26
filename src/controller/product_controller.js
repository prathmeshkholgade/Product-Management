const { Product, User } = require("../models");


const productService = require("../services/product_service");
module.exports.createProduct = async (req, res) => {
  console.log(req.file);
  const product = await productService.createProduct(
    req.body,
    req.user.userId,
    req.file,
  );

  res.status(200).json({
    success: true,
    message: "product created successfully ",
    data: {
      product,
    },
  });
};

module.exports.getProducts = async (req, res) => {
  const data = await productService.fetchProducts(req.query);
  res.status(200).json({
    success: true,
    data: {
      ...data,
    },
  });
};

module.exports.updateProduct = async (req, res, next) => {
  const product = await productService.updateProduct(
    req.params.id,
    req.body,
    req.file,
  );
  res.status(200).json({
    success: true,
    message: "product updated",
    data: {
      product,
    },
  });
};

module.exports.destoryProduct = async (req, res, next) => {
  const { id } = req.params;

  await Product.destroy({
    where: {
      id: id,
    },
  });
  res.status(200).json({
    success: true,
    message: "product deleted",
  });
};
