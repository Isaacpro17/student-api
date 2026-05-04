const Joi = require('joi');

const validateStudent = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(100).required(),
    class: Joi.string().min(1).max(50).required(),
    parent_phone: Joi.string()
      .pattern(/^[0-9+\-\s]{7,20}$/)
      .required()
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      error: "Validation error",
      details: error.details[0].message
    });
  }

  next();
};

module.exports = {
  validateStudent
};