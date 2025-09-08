import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { v4 as uuidv4 } from "uuid";

const prisma = new PrismaClient({ errorFormat: "pretty" });

export const getAllOrders = async (request: Request, response: Response) => {
    try {
        const { search } = request.query;

        const allOrders = await prisma.order.findMany({
            where: {
                OR: [{ customer: { contains: search?.toString() || "" } }],
            },
            orderBy: { createdAt: "desc" },
            include: {
                cashier: true,
                orderItems: {
                    include: {
                        product: true,
                    },
                },
            },
        });

        return response.status(200).json({
            status: true,
            data: allOrders,
            message: `Order list has been retrieved`,
        });
    } catch (error) {
        return response.status(400).json({
            status: false,
            message: `There is an error. ${error}`,
        });
    }
};

export const createOrder = async (request: Request, response: Response) => {
    try {
        const { customer, payment_method, status, orderItem } = request.body;
        const user = request.body.user; // user dari middleware auth
        const uuid = uuidv4();

        let total_price = 0;

        for (let index = 0; index < orderItem.length; index++) {
            const { productId, quantity } = orderItem[index];
            const detailProduct = await prisma.product.findFirst({
                where: { id: productId },
            });

            if (!detailProduct) {
                return response.status(404).json({
                    status: false,
                    message: `Product with id ${productId} is not found`,
                });
            }

            total_price += detailProduct.price * quantity;
        }

        const newOrder = await prisma.order.create({
            data: {
                uuid,
                customer,
                total_price,
                payment_method,
                status,
                cashierId: user.id, // ✅ Gunakan `cashierId` sesuai relasi schema
            },
        });

        for (let index = 0; index < orderItem.length; index++) {
            const uuid = uuidv4();
            const { productId, quantity, note } = orderItem[index];

            await prisma.orderItem.create({
                data: {
                    uuid,
                    orderId: newOrder.id,
                    productId: Number(productId),
                    quantity: Number(quantity),
                    note,
                },
            });
        }

        return response.status(200).json({
            status: true,
            data: newOrder,
            message: `New Order has been created`,
        });
    } catch (error) {
        return response.status(400).json({
            status: false,
            message: `There is an error. ${error}`,
        });
    }
};

export const updateStatusOrder = async (request: Request, response: Response) => {
    try {
        const { id } = request.params;
        const { status } = request.body;
        const user = request.body.user;

        const findOrder = await prisma.order.findFirst({
            where: { id: Number(id) },
        });

        if (!findOrder) {
            return response.status(404).json({
                status: false,
                message: `Order is not found`,
            });
        }

        const updatedStatus = await prisma.order.update({
            data: {
                status: status || findOrder.status,
                cashierId: user?.id || findOrder.cashierId, // ✅ Gunakan `cashierId`
            },
            where: { id: Number(id) },
        });

        return response.status(200).json({
            status: true,
            data: updatedStatus,
            message: `Order status has been updated`,
        });
    } catch (error) {
        return response.status(400).json({
            status: false,
            message: `There is an error. ${error}`,
        });
    }
};

export const deleteOrder = async (request: Request, response: Response) => {
    try {
        const { id } = request.params;

        const findOrder = await prisma.order.findFirst({
            where: { id: Number(id) },
        });

        if (!findOrder) {
            return response.status(404).json({
                status: false,
                message: `Order is not found`,
            });
        }

        await prisma.orderItem.deleteMany({ where: { orderId: Number(id) } });

        const deleteOrder = await prisma.order.delete({
            where: { id: Number(id) },
        });

        return response.status(200).json({
            status: true,
            data: deleteOrder,
            message: `Order has been deleted`,
        });
    } catch (error) {
        return response.status(400).json({
            status: false,
            message: `There is an error. ${error}`,
        });
    }
};
