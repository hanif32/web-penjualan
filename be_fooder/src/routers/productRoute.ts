import express from "express"
import {
    getAllProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    getProductById
} from "../controllers/productController"
import {
    verifyAddProduct,
    verifyEditProduct
} from "../middlewares/productValidation"
import {
    verifyRole,
    verifyToken
} from "../middlewares/authorization"
import uploadFile from "../middlewares/productUpload"

const app = express()
app.use(express.json())

// Route untuk mendapatkan semua menu
app.get(`/`, [verifyToken, verifyRole(["CASHIER", "MANAGER"])], getAllProduct)

// Route untuk mendapatkan detail produk berdasarkan ID
app.get(`/:id`, [verifyToken, verifyRole(["MANAGER"])], getProductById)

// Route untuk menambahkan menu baru
app.post(`/`, [verifyToken, verifyRole(["MANAGER"]), uploadFile.single("profile_picture"), verifyAddProduct], createProduct)

// Route untuk memperbarui menu berdasarkan ID
app.put(`/:id`, [verifyToken, verifyRole(["MANAGER"]), uploadFile.single("profile_picture"), verifyEditProduct], updateProduct)

// Route untuk menghapus menu berdasarkan ID
app.delete(`/:id`, [verifyToken, verifyRole(["MANAGER"])], deleteProduct)

export default app
