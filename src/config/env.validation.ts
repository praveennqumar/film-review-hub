import * as Joi from 'joi';

export const envValidationSchema = Joi.object({
  PORT: Joi.number().default(3000),

  DATABASE_URL: Joi.string()
    .uri()
    .required()
    .messages({ 'any.required': 'praveen ne database url nhi likha hai' }),

  GOOGLE_CLIENT_ID: Joi.string().required(),
  GOOGLE_CLIENT_SECRET: Joi.string().required(),
  GOOGLE_CALLBACK_URL: Joi.string().uri().required(),

  JWT_SECRET_KEY: Joi.string().min(12).required(),
});
