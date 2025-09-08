"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { IProduct } from "@/app/type";
import { getCookie } from "../../../lib/client-cookies";
import { BASE_API_URL, BASE_IMAGE_PRODUCT } from "@/global";
import { get } from "../../../lib/api-bridge";
import { AlertInfo } from "@/components/alert";
import Image from "next/image";
import AddOrder from "./addOrder";

const TranskasiPage = () => {
    const [product, setProduct] = useState<IProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [orderQty, setOrderQty] = useState<{ [key: number]: number }>({});
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [displayCount, setDisplayCount] = useState(16);
    const [allCategories, setAllCategories] = useState<string[]>([]);
    const router = useRouter();

    const fetchProducts = async () => {
        try {
            const TOKEN = getCookie("token") || "";
            const url = `${BASE_API_URL}/product`;
            const { data } = await get(url, TOKEN);
            if (data?.status) {
                const products: IProduct[] = data.data as IProduct[];
                setProduct(products);
                const uniqueCategories = Array.from(new Set(products.map((p) => p.category)));
                setAllCategories(uniqueCategories);
            } else {
                setProduct([]);
            }
        } catch (error) {
            console.error("Error fetching products:", error);
            setProduct([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setLoading(true);
        fetchProducts();
    }, []);

    const updateQty = (id: number, increment: boolean) => {
        setOrderQty((prevQty) => {
            const currentQty = prevQty[id] || 0;
            const newQty = increment ? currentQty + 1 : Math.max(0, currentQty - 1);
            return { ...prevQty, [id]: newQty };
        });
    };

    const totalTransaction = product.reduce((total, p) => {
        const qty = orderQty[p.id] || 0;
        return total + qty * p.price;
    }, 0);

    const selectedOrders = Object.entries(orderQty)
        .filter(([_, qty]) => qty > 0)
        .map(([idStr, qty]) => {
            const id = Number(idStr);
            const foundProduct = product.find((p) => p.id === id);
            return {
                id,
                name: foundProduct?.name || "Unknown",
                qty,
                price: foundProduct?.price || 0,
            };
        });

    const filteredProduct = product
        .filter((p) =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .filter((p) =>
            selectedCategory === "all" ? true : p.category === selectedCategory
        )
        .slice(0, displayCount);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Header Section */}
            <div className="bg-black text-white py-8 mt-4">
                <div className="max-w-7xl mx-auto px-6">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                        Product <span className="text-gray-300">List</span>
                    </h1>
                    <p className="text-gray-300 text-lg mt-2">Discover our premium collection</p>
                </div>
            </div>

            {/* Back Button */}
            <div className="max-w-7xl mx-auto px-6 pt-6">
                <button
                    onClick={() => router.push("/user/dashboard")}
                    className="inline-flex items-center px-4 py-2 mb-4 rounded-full bg-black text-white hover:bg-gray-800 transition-all duration-200 shadow-lg"
                >
                    ← Kembali ke Dashboard
                </button>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-8">
                {/* Search and Filter Section */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 mb-8">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <input
                                type="text"
                                placeholder="Search products..."
                                className="text-black w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <select
                            className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent bg-white text-gray-700 min-w-[200px]"
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            <option value="all">All Categories</option>
                            {allCategories.map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
                        <span className="ml-3 text-gray-600">Loading products...</span>
                    </div>
                ) : filteredProduct.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-12 text-center">
                        <div className="text-gray-400 text-6xl mb-4">📦</div>
                        <h3 className="text-xl font-semibold text-gray-700 mb-2">No Products Found</h3>
                        <p className="text-gray-500">Try adjusting your search or filter criteria</p>
                    </div>
                ) : (
                    <>
                        {/* Products Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                            {filteredProduct.map((p) => (
                                <div
                                    key={p.id}
                                    className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                                >
                                    <div className="aspect-square bg-gray-50 p-6 flex items-center justify-center">
                                        <Image
                                            width={160}
                                            height={160}
                                            src={`${BASE_IMAGE_PRODUCT}/${p.profile_picture || "default.jpg"}`}
                                            alt={p.name}
                                            className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                                            unoptimized
                                        />
                                    </div>

                                    <div className="p-6">
                                        <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">
                                            {p.name}
                                        </h3>
                                        <p className="text-2xl font-bold text-black mb-4">
                                            Rp {p.price.toLocaleString()}
                                        </p>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-3">
                                                <button
                                                    className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-black hover:bg-black hover:text-white disabled:opacity-30 disabled:hover:border-gray-300 disabled:hover:bg-transparent disabled:hover:text-gray-400 transition-all duration-200"
                                                    onClick={() => updateQty(p.id, false)}
                                                    disabled={!orderQty[p.id] || orderQty[p.id] <= 0}
                                                    aria-label={`Decrease quantity for ${p.name}`}
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                                    </svg>
                                                </button>

                                                <span className="text-xl font-bold text-black min-w-[2rem] text-center">
                                                    {orderQty[p.id] || 0}
                                                </span>

                                                <button
                                                    className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-all duration-200 shadow-lg"
                                                    onClick={() => updateQty(p.id, true)}
                                                    aria-label={`Increase quantity for ${p.name}`}
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Load More Button */}
                        {filteredProduct.length < product.filter(p =>
                            p.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
                            (selectedCategory === "all" || p.category === selectedCategory)
                        ).length && (
                                <div className="text-center mb-8">
                                    <button
                                        onClick={() => setDisplayCount((prev) => prev + 16)}
                                        className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-all duration-200 shadow-lg hover:shadow-xl"
                                    >
                                        Load More Products
                                    </button>
                                </div>
                            )}

                        {/* Transaction Summary */}
                        {selectedOrders.length > 0 && (
                            <div className="bg-black text-white rounded-2xl shadow-2xl overflow-hidden">
                                <div className="p-6 bg-gradient-to-r from-gray-800 to-black">
                                    <h2 className="text-2xl font-bold flex items-center">
                                        <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                        </svg>
                                        Order Summary
                                    </h2>
                                    <p className="text-gray-300 mt-1">{selectedOrders.length} item(s) selected</p>
                                </div>

                                <div className="p-6">
                                    <div className="space-y-4 mb-6">
                                        {selectedOrders.map((order) => (
                                            <div
                                                key={order.id}
                                                className="flex justify-between items-center py-3 border-b border-gray-700 last:border-b-0"
                                            >
                                                <div>
                                                    <span className="font-medium">{order.name}</span>
                                                    <span className="text-gray-400 ml-2">× {order.qty}</span>
                                                </div>
                                                <span className="font-bold text-lg">
                                                    Rp {(order.qty * order.price).toLocaleString()}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="border-t border-gray-700 pt-6">
                                        <div className="flex justify-between items-center mb-6">
                                            <span className="text-xl font-medium">Total Amount:</span>
                                            <span className="text-3xl font-bold">
                                                Rp {totalTransaction.toLocaleString()}
                                            </span>
                                        </div>

                                        <div className="flex justify-end">
                                            <AddOrder OrderItem={selectedOrders} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default TranskasiPage;
