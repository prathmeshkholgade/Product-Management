const Joi = require("joi");

const createProductSchema = Joi.object({
  name: Joi.string().trim().required().messages({
    "string.empty": "Product name is required",
  }),

  price: Joi.number().min(0).required().messages({
    "number.base": "Price must be a number",
    "number.min": "Price cannot be negative",
  }),

  manufacturedDate: Joi.date().required().messages({
    "date.base": "Manufactured date must be a valid date YYYY-MM-DD",
  }),

  quantity: Joi.number().integer().min(0).required().messages({
    "number.base": "Quantity must be a number",
    "number.min": "Quantity cannot be negative",
  }),
});

const updateProductSchema = Joi.object({
  name: Joi.string().trim(),
  price: Joi.number().min(0),
  quantity: Joi.number().integer().min(0),
  manufacturedDate: Joi.date(),
}).min(1);

module.exports = { createProductSchema, updateProductSchema };
