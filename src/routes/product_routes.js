const express = require("express");
const router = express.Router();
const { Product } = require("../models");
const { verifyToken, isOwner } = require("../middleware/auth_middleware");
const {
  validateProduct,
  validateUpdateProduct,
} = require("../middleware/product_middleware");
const {
  createProduct,
  getProducts,
  updateProduct,
  destoryProduct,
} = require("../controller/product_controller");
const asyncWrap = require("../utils/async_wrap");
const upload = require("../utils/multer");

router.post(
  "/",
  verifyToken,
  validateProduct,
  upload.single("image"),
  asyncWrap(createProduct),
);
router.get("/", verifyToken, asyncWrap(getProducts));
router.put(
  "/:id",
  verifyToken,
  isOwner,
  validateUpdateProduct,
  upload.single("image"),
  asyncWrap(updateProduct),
);

router.delete("/:id", verifyToken, isOwner, asyncWrap(destoryProduct));

module.exports = router;
