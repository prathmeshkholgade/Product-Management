const joi = require("joi");

const createUserSchema = joi.object({
  fullName: joi.string().required().min(3),
  email: joi.string().email().required(),
  password: joi.string().required().min(6),
  phone: joi.number(),
});

const createLoginUserSchema = joi.object({
  email: joi.string().email().required(),
  password: joi.string().min(6).required(),
});

module.exports = { createUserSchema, createLoginUserSchema };
