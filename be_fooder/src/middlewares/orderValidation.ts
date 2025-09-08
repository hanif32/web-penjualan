import { NextFunction, Request, Response } from 'express';
import Joi from 'joi';

/** Schema untuk detail item dalam order */
const orderItemSchema = Joi.object({
  productId: Joi.number().required(), // sesuai controller createOrder
  quantity: Joi.number().min(1).required(),
  note: Joi.string().allow('').optional(),
});

/** Schema saat menambahkan order baru */
const addDataSchema = Joi.object({
  customer: Joi.string().required(),
  payment_method: Joi.string().valid('CASH', 'QRIS').uppercase().required(),
  status: Joi.string().valid('NEW', 'PAID', 'DONE').uppercase().required(),
  orderItem: Joi.array().items(orderItemSchema).min(1).required(),
}).unknown(true); // izinkan field tambahan seperti `user` dari middleware

/** Schema saat mengubah status order */
const editDataSchema = Joi.object({
  status: Joi.string().valid('NEW', 'PAID', 'DONE').uppercase().required(),
}).unknown(true); // izinkan field tambahan seperti `user` dari middleware

/** Middleware validasi create order */
export const verifyAddOrder = (request: Request, response: Response, next: NextFunction) => {
  const { error } = addDataSchema.validate(request.body, { abortEarly: false });

  if (error) {
    return response.status(400).json({
      status: false,
      message: error.details.map((it) => it.message).join(', '),
    });
  }

  return next();
};

/** Middleware validasi edit status order */
export const verifyEditStatus = (request: Request, response: Response, next: NextFunction) => {
  const { error } = editDataSchema.validate(request.body, { abortEarly: false });

  if (error) {
    return response.status(400).json({
      status: false,
      message: error.details.map((it) => it.message).join(', '),
    });
  }

  return next();
};
