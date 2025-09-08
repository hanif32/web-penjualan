'use client'

import { useState, useEffect } from "react";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { useRouter } from 'next/navigation'; // pastikan import ini ada

const phoneImages = [
    "/image/display-1.jpg",
    "/image/display-2.jpg",
    "/image/display-3.jpg",
];

const seriesAProducts = [
    {
        image: "/image/mac seri-1.jpg",
        name: "MacBook Air M2",
        price: "Rp18.999.000",
        category: "Ultrabook"
    },
    {
        image: "/image/mac seri-2.jpg",
        name: "MacBook Pro 14\"",
        price: "Rp32.999.000",
        category: "Professional"
    },
    {
        image: "/image/mac ser-3.jpg",
        name: "iMac 24\"",
        price: "Rp21.999.000",
        category: "All-in-One"
    },
    {
        image: "/image/mac seri-4.jpg",
        name: "Mac Studio",
        price: "Rp28.999.000",
        category: "Workstation"
    },
];

export default function PhoneSection() {
    const [currentImage, setCurrentImage] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const router = useRouter(); // FIX: Tambahkan inisialisasi router

    useEffect(() => {
        setIsVisible(true);
        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % phoneImages.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const handleBackToDashboard = () => {
        router.push('/user/dashboard');
        console.log('Navigated to dashboard');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white text-gray-900">
            {/* Hero Header */}
            <div className="relative overflow-hidden bg-black text-white mt-7">
                <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-900 to-black opacity-90"></div>
                <div className="relative px-6 py-16 text-center">
                    <h1 className={`text-5xl md:text-7xl font-black tracking-tight transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        MAC
                    </h1>
                    <p className={`text-xl md:text-2xl font-light mt-4 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        Power. Performance. Perfection.
                    </p>
                    <div className="w-24 h-1 bg-white mx-auto mt-8 transform transition-all duration-1000 delay-500"></div>
                </div>
            </div>

            {/* Featured Product Section */}
            <section className="px-6 py-16 max-w-7xl mx-auto">
                <div className="bg-white shadow-2xl rounded-3xl overflow-hidden border border-gray-100 hover:shadow-3xl transition-all duration-500">
                    <div className="grid md:grid-cols-2 gap-0">
                        {/* Image Carousel */}
                        <div className="relative h-80 md:h-96 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-10 z-10"></div>
                            {phoneImages.map((image, idx) => (
                                <div
                                    key={idx}
                                    className={`absolute inset-0 transition-all duration-1000 transform ${currentImage === idx
                                        ? 'opacity-100 scale-100'
                                        : 'opacity-0 scale-105'
                                        }`}
                                >
                                    <img
                                        src={image}
                                        alt={`Product ${idx + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            ))}

                            {/* Carousel Indicators */}
                            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
                                {phoneImages.map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setCurrentImage(idx)}
                                        className={`w-3 h-3 rounded-full transition-all duration-300 ${currentImage === idx
                                            ? "bg-white shadow-lg scale-125"
                                            : "bg-white/50 hover:bg-white/75"
                                            }`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="p-8 md:p-12 flex flex-col justify-center">
                            <div className="space-y-6">
                                <div className="h-8 bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg animate-pulse"></div>
                                <div className="h-6 bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg animate-pulse w-3/4"></div>
                                <div className="h-6 bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg animate-pulse w-1/2"></div>
                            </div>

                            <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-100">
                                <span className="text-2xl font-bold text-gray-900">
                                    Discover More
                                </span>
                                <ChevronRight className="w-8 h-8 text-gray-400 hover:text-black transition-colors duration-300" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Series A Products */}
            <section className="px-6 py-16 bg-gradient-to-b from-white to-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
                            SERIES A
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Experience the future of computing with our premium Mac collection
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {seriesAProducts.map((product, idx) => (
                            <div
                                key={`seriesA-${idx}`}
                                className="group bg-black text-white rounded-2xl overflow-hidden hover:scale-105 transition-all duration-500 hover:shadow-2xl cursor-pointer"
                                style={{ animationDelay: `${idx * 150}ms` }}
                            >
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                                    <div className="absolute top-4 right-4">
                                        <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium">
                                            {product.category}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h3 className="text-lg font-bold mb-2 group-hover:text-gray-300 transition-colors duration-300">
                                        {product.name}
                                    </h3>
                                    <p className="text-2xl font-black text-white">
                                        {product.price}
                                    </p>
                                    <div className="mt-4 pt-4 border-t border-gray-700">
                                        <button className="text-sm text-gray-400 group-hover:text-white transition-colors duration-300"
                                            onClick={() => router.push("/user/transaksi")}
                                        >
                                            Buy Now →
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Navigation Button */}
            <div className="flex justify-center py-16">
                <button
                    onClick={handleBackToDashboard}
                    className="group bg-black hover:bg-gray-800 text-white px-8 py-4 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center gap-3"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
                    Kembali ke Halaman Awal
                </button>
            </div>

            {/* Footer */}
            <footer className="bg-black text-white py-16 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="flex justify-center items-center mb-8">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mr-4">
                            <span className="text-black font-black text-xl">U</span>
                        </div>
                        <h3 className="text-3xl md:text-4xl font-black uppercase tracking-wider">
                            Upple
                        </h3>
                    </div>
                    <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                        Upple Temani Teknologi Anda
                    </p>
                    <div className="w-24 h-1 bg-white mx-auto"></div>

                    {/* <div className="mt-10 pt-8 border-t border-gray-800 text-gray-500">
                        <p>&copy; 2025 Upple. All rights reserved.</p>
                    </div> */}
                </div>
            </footer>
        </div>
    );
}
