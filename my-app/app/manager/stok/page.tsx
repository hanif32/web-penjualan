// app/manager/product/page.tsx

import { IProduct } from "../../type";
import { getCookies } from "../../../lib/server-cookies";
import { BASE_API_URL } from "@/global";
import { get } from "../../../lib/api-bridge";
import Search from "./search";
import AddProduct from "./addProduct";
import EditProduct from "./editProduct";
import DeleteProduct from "./deleteProduct";
import { PackageCheck, PackageX } from "lucide-react";

const getProducts = async (search: string): Promise<IProduct[]> => {
    try {
        const TOKEN = await getCookies("token");
        const url = `${BASE_API_URL}/product?search=${encodeURIComponent(search)}`;
        const { data } = await get(url, TOKEN);
        return data?.status ? data.data : [];
    } catch (error) {
        console.log(error);
        return [];
    }
};

const ProductPage = async ({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) => {
    const search = searchParams.search ? searchParams.search.toString() : "";
    const products: IProduct[] = await getProducts(search);

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            {/* Header */}
            <header className="bg-white shadow sticky top-0 z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <span className="text-xl font-semibold text-gray-800">🛒 Upple Admin</span>
                        <nav className="hidden md:flex space-x-6 text-sm font-medium text-gray-600">
                            <a href="#" className="text-black border-b-2 border-black">Products</a>
                        </nav>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1">
                <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
                    {/* Top Bar */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Product Management</h1>
                            <p className="mt-1 text-sm text-gray-500">Manage your product inventory efficiently</p>
                        </div>
                        <div className="mt-4 sm:mt-0 flex gap-2">
                            <Search url="/manager/product" search={search} />
                            <AddProduct />
                        </div>
                    </div>

                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                        <div className="bg-white p-5 rounded-xl shadow hover:shadow-md transition">
                            <p className="text-sm text-gray-500">Total Products</p>
                            <p className="text-2xl font-bold text-gray-900">{products.length}</p>
                        </div>
                        <div className="bg-white p-5 rounded-xl shadow hover:shadow-md transition">
                            <p className="text-sm text-gray-500">In Stock</p>
                            <p className="text-2xl font-bold text-emerald-600">{products.filter(p => p.stock > 0).length}</p>
                        </div>
                        <div className="bg-white p-5 rounded-xl shadow hover:shadow-md transition">
                            <p className="text-sm text-gray-500">Out of Stock</p>
                            <p className="text-2xl font-bold text-red-500">{products.filter(p => p.stock === 0).length}</p>
                        </div>
                    </div>

                    {/* Product Grid */}
                    {products.length === 0 ? (
                        <div className="bg-white p-10 text-center text-gray-500 rounded-xl shadow">
                            No products found.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {products.map(product => (
                                <div key={product.id} className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition space-y-3">
                                    <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                                    <p className="text-sm text-gray-500 flex items-center gap-1">
                                        {product.stock > 0 ? (
                                            <><PackageCheck className="w-4 h-4 text-emerald-500" /> {product.stock} in stock</>
                                        ) : (
                                            <><PackageX className="w-4 h-4 text-red-500" /> Out of stock</>
                                        )}
                                    </p>
                                    <div className="flex gap-2">
                                        <EditProduct selectedProduct={product} />
                                        <DeleteProduct productId={product.id} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default ProductPage;
