import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { v4 as uuidv4 } from "uuid";
import { BASE_URL } from "../global";
import fs from "fs";

const prisma = new PrismaClient({ errorFormat: "pretty" });

export const getAllProduct = async (request: Request, response: Response) => {
    try {
        const { search } = request.query;

        const allProduct = await prisma.product.findMany({
            where: {
                name: {
                    contains: search?.toString() || "",
                },
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        console.log("Search:", search);
        console.log("Found products:", allProduct);

        return response.status(200).json({
            status: true,
            data: allProduct,
            message: `Product has been retrieved`,
        });
    } catch (error) {
        console.error("Error getting products:", error);
        return response.status(400).json({
            status: false,
            message: `There is an error. ${error}`,
        });
    }
};

export const createProduct = async (request: Request, response: Response) => {
    try {
        const { name, price, stock, category, description } = request.body;
        const uuid = uuidv4();

        let filename = "";
        if (request.file) {
            filename = request.file.filename;
        }

        const newProduct = await prisma.product.create({
            data: {
                uuid,
                name,
                price: Number(price),
                stock: Number(stock),
                category,
                description,
                picture: filename,
            },
        });

        return response.status(200).json({
            status: true,
            data: newProduct,
            message: `New product has been created`,
        });
    } catch (error) {
        return response.status(400).json({
            status: false,
            message: `There is an error. ${error}`,
        });
    }
};

export const updateProduct = async (request: Request, response: Response) => {
    try {
        const { id } = request.params;
        const { name, price, stock, category, description } = request.body;

        const findProduct = await prisma.product.findFirst({
            where: { id: Number(id) },
        });

        if (!findProduct)
            return response.status(200).json({
                status: false,
                message: `Product is not found`,
            });

        let filename = findProduct.picture;

        if (request.file) {
            // hapus gambar lama
            const oldPath = `./public/product_picture/${findProduct.picture}`;
            if (fs.existsSync(oldPath) && findProduct.picture !== ``) {
                fs.unlinkSync(oldPath);
            }

            // ganti dengan gambar baru
            filename = request.file.filename;
        }

        const updatedProduct = await prisma.product.update({
            data: {
                name: name || findProduct.name,
                price: price ? Number(price) : findProduct.price,
                stock: stock ? Number(stock) : findProduct.stock,
                category: category || findProduct.category,
                description: description || findProduct.description,
                picture: filename,
            },
            where: { id: Number(id) },
        });

        return response.status(200).json({
            status: true,
            data: updatedProduct,
            message: `Product has been updated`,
        });

    } catch (error) {
        return response.status(400).json({
            status: false,
            message: `There is an error. ${error}`,
        });
    }
};

export const deleteProduct = async (request: Request, response: Response) => {
    try {
        const { id } = request.params;

        const findProduct = await prisma.product.findFirst({
            where: { id: Number(id) },
        });
        if (!findProduct)
            return response.status(200).json({
                status: false,
                message: `Product is not found`,
            });

        const path = `${BASE_URL}/../public/product_picture/${findProduct.picture}`;
        if (fs.existsSync(path) && findProduct.picture !== ``) {
            fs.unlinkSync(path);
        }

        const deletedProduct = await prisma.product.delete({
            where: { id: Number(id) },
        });

        return response.status(200).json({
            status: true,
            data: deletedProduct,
            message: `Product has been deleted`,
        });
    } catch (error) {
        return response.status(400).json({
            status: false,
            message: `There is an error. ${error}`,
        });
    }
};

export const getProductById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const product = await prisma.product.findUnique({
            where: { id: Number(id) },
        });

        if (!product) {
            return res.status(404).json({
                status: false,
                message: "Product not found",
            });
        }

        return res.status(200).json({
            status: true,
            product,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            status: false,
            message: "Internal server error",
        });
    }
};