const { cloudinary } = require("../config/cloudinary");
const { Product, User } = require("../models");

module.exports.fetchProducts = async (query) => {
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;

  // filter
  const minPrice = query.minPrice;
  const maxPrice = query.maxPrice;
  const search = query.search;

  const offset = (page - 1) * limit;

  const condition = {};

  if (minPrice && maxPrice) {
    condition.price = {
      [Op.between]: [minPrice, maxPrice],
    };
  } else if (minPrice) {
    condition.price = {
      [Op.gt]: minPrice,
    };
  } else if (maxPrice) {
    condition.price = {
      [Op.lte]: maxPrice,
    };
  }

  if (search != null) {
    condition[Op.or] = [
      { name: { [Op.like]: `%${search}%` } },
      {
        price: {
          [Op.like]: `%${search}%`,
        },
      },
    ];
  }

  const { count, rows } = await Product.findAndCountAll({
    where: condition,
    attributes: {
      exclude: ["updatedAt", "deletedAt", "userId"],
    },
    include: [
      {
        model: User,
        as: "postOwner",
        attributes: ["id", "fullName", "email", "phone"],
      },
    ],
    limit: limit,
    offset: offset,
  });
  let totalPages = Math.ceil(count / limit);

  return {
    products: rows,
    totalProductsCount: count,
    totalPages: totalPages,
    currentPage: page,
  };
};

module.exports.createProduct = async (body, userId, file) => {
  const { name, price, quantity, manufacturedDate } = body;

  let imageUrl = null;
  let imagePublicId = null;
  if (file) {
    const base64 = `data:${file.mimetype};base64,${file.buffer.toString("base64")}`;

    const uploadResult = await cloudinary.uploader.upload(base64, {
      folder: "products",
    });

    imageUrl = uploadResult.secure_url;
    imagePublicId = uploadResult.public_id;
  }
  console.log(imageUrl);
  console.log(`img pubId ${imagePublicId}`);
  const product = await Product.create({
    name: name,
    price: price,
    quantity: quantity,
    manufacturedDate: manufacturedDate,
    userId: userId,
    image: imageUrl,
    imagePublicId: imagePublicId,
  });

  return product;
};

module.exports.updateProduct = async (id, data, file) => {
  const product = await Product.findByPk(id);

  if (file) {
    console.log(file);
    if (product.imagePublicId) {
      await cloudinary.uploader.destroy(product.imagePublicId);
    }

    const base64 = `data:${file.mimetype};base64,${file.buffer.toString("base64")}`;

    const uploadResult = await cloudinary.uploader.upload(base64, {
      folder: "products",
    });

    data.image = uploadResult.secure_url;
    console.log(`updated ${data.imageUrl}`);
    data.imagePublicId = uploadResult.public_id;
  }

  await Product.update(data, {
    where: { id },
  });

  return await Product.findByPk(id);
};
