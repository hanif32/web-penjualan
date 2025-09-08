import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({ errorFormat: "pretty" });

export const getDashboard = async (request: Request, response: Response) => {
    try {
        const allUsers = await prisma.user.findMany();
        const allProducts = await prisma.product.findMany();
        const newOrders = await prisma.order.findMany({
            where: {
                OR: [
                    { status: "NEW" },
                    { status: "PAID" }
                ],
            },
        });
        const doneOrders = await prisma.order.findMany({
            where: { status: 'DONE' },
        });

        return response.status(200).json({
            status: true,
            data: {
                allUser: allUsers.length,
                allProducts: allProducts.length,
                newOrder: newOrders.length,
                doneOrder: doneOrders.length,
            },
            message: `Order list has been retrieved`
        });
    } catch (error) {
        return response.status(400).json({
            status: false,
            message: `There is an error. ${error}`
        });
    }
};

export const getFavourite = async (request: Request, response: Response) => {
    try {
        const orderItems = await prisma.orderItem.findMany({
            include: {
                product: true,
            },
        });

        const productCount: { [key: string]: number } = {};

        orderItems.forEach(orderItem => {
            const productName = orderItem.product?.name;
            if (productName) {
                if (!productCount[productName]) {
                    productCount[productName] = 0;
                }
                productCount[productName] += orderItem.quantity;
            }
        });

        const result = Object.entries(productCount).map(([name, count]) => ({
            name,
            count,
        }));

        return response.status(200).json({
            status: true,
            data: result,
            message: "All report products are retrieved",
        });
    } catch (error) {
        return response.status(400).json({
            status: false,
            message: `There is an error. ${error}`
        });
    }
};
