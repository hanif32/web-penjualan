'use client';

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const featuredProducts = [
    {
        src: "/image/iphone-15.jpg",
        title: "Iphone 15 pro max",
        price: "Rp 26.999.000",
    },
    {
        src: "/image/produk.png",
        title: "iphone 15",
        price: "Rp 16.999.000",
    },
    {
        src: "/image/mouse.jpg",
        title: "Mouse Apple",
        price: "Rp 1.999.000",
    },
];

function FeaturedProductSection() {
    const router = useRouter();
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % featuredProducts.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const currentProduct = featuredProducts[index];

    return (
        <div className="bg-white text-black min-h-screen font-sans mt-5">
            {/* Hero Section */}
            <section className="w-full bg-black text-white py-20 px-6 md:px-20 relative overflow-hidden">
                {/* Background grid pattern */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                        backgroundSize: '40px 40px'
                    }}></div>
                </div>

                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
                    {/* Gambar Produk */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="w-full md:w-1/2 flex justify-center"
                    >
                        <div className="relative group">
                            <div className="absolute -inset-4 bg-gradient-to-r from-white/20 to-gray-300/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <Image
                                src="/image/mcbook.jpg"
                                alt="MacBook Air"
                                width={500}
                                height={500}
                                className="rounded-2xl shadow-2xl object-cover relative z-10 border border-gray-700"
                            />
                        </div>
                    </motion.div>

                    {/* Detail Teks */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-full md:w-1/2 text-right space-y-8"
                    >
                        <div>
                            <h1 className="text-6xl md:text-7xl font-black mb-4 tracking-tight">
                                MacBook
                                <span className="block text-gray-400 text-5xl md:text-6xl">Air</span>
                            </h1>
                            <div className="w-24 h-1 bg-white ml-auto mb-6"></div>
                        </div>

                        <p className="text-xl text-gray-300 leading-relaxed max-w-md ml-auto">
                            Warna biru langit.
                            <br className="hidden md:block" />
                            <span className="font-semibold text-white">Performa setinggi langit</span> dengan M4.
                        </p>

                        <div className="flex justify-end gap-4">
                            <button className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
                                Selengkapnya
                            </button>
                            <button
                                className="bg-black text-white px-10 py-3 rounded-full font-bold text-xl hover:bg-gray-900 transition-all duration-300"
                                onClick={() => router.push("/user/transaksi")}
                            >
                                Transaction Page
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Banner Section */}
            <motion.section
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mx-6 md:mx-20 -mt-10 relative z-20"
            >
                <div className="bg-black text-white rounded-3xl p-8 shadow-2xl border border-gray-800">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        {/* Gambar Promo */}
                        <div className="bg-white rounded-2xl overflow-hidden w-full md:w-1/3 h-60 relative">
                            <Image
                                src="/image/apple watch.jpg"
                                alt="Apple Watch"
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                        </div>

                        {/* Teks Promo */}
                        <div className="text-center md:text-left flex-1">
                            <h2 className="text-4xl font-black mb-3">
                                PROMO <span className="text-gray-400">SPESIAL!</span>
                            </h2>
                            <p className="text-gray-300 text-lg">
                                Dapatkan diskon hingga <span className="font-black text-white text-2xl">50%</span>
                                <br />untuk produk pilihan minggu ini!
                            </p>
                            <button className="mt-4 bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-gray-100 transition-all duration-300">
                                Lihat Promo
                            </button>
                        </div>
                    </div>
                </div>
            </motion.section>

            {/* Info Sections */}
            <section className="py-20 px-6 md:px-20">
                <div className="max-w-7xl mx-auto space-y-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col md:flex-row gap-12 items-center"
                    >
                        <div className="w-full md:w-1/3">
                            <div className="relative group">
                                <div className="absolute -inset-2 bg-black rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                                <Image
                                    src="/image/ipad.jpg"
                                    alt="Info 1"
                                    width={300}
                                    height={300}
                                    className="rounded-2xl relative z-10 w-full object-cover shadow-lg"
                                />
                            </div>
                        </div>
                        <div className="w-full md:w-2/3 space-y-6">
                            <h2 className="text-5xl font-black">
                                Teknologi <span className="text-gray-600">Terkini</span>
                            </h2>
                            <div className="w-16 h-1 bg-black"></div>
                            <p className="text-gray-600 text-lg leading-relaxed max-w-2xl">
                                Ditenagai chip terbaru, Ipad Air menjanjikan efisiensi dan performa luar biasa untuk semua kebutuhan Anda. Rasakan pengalaman computing yang tak tertandingi.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col-reverse md:flex-row gap-12 items-center"
                    >
                        <div className="w-full md:w-2/3 space-y-6 text-right">
                            <h2 className="text-5xl font-black">
                                <span className="text-gray-600">Desain</span> Tipis & Ringan
                            </h2>
                            <div className="w-16 h-1 bg-black ml-auto"></div>
                            <p className="text-gray-600 text-lg leading-relaxed max-w-2xl ml-auto">
                                Dibuat untuk mobilitas, Iphone 16 hadir dengan desain super ringan dan ramping tanpa mengorbankan kekuatan. Portabilitas yang sempurna.
                            </p>
                        </div>
                        <div className="w-full md:w-1/3">
                            <div className="relative group">
                                <div className="absolute -inset-2 bg-black rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                                <Image
                                    src="/image/ivon 16.jpg"
                                    alt="Info 2"
                                    width={300}
                                    height={300}
                                    className="rounded-2xl relative z-10 w-full object-cover shadow-lg"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Product Section - Ultra Modern */}
            <section className="bg-black text-white py-20 px-6 md:px-20 relative overflow-hidden">
                {/* Geometric background */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 left-20 w-96 h-96 border border-white rounded-full"></div>
                    <div className="absolute bottom-20 right-20 w-64 h-64 border border-white rounded-full"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-128 h-128 border border-white rounded-full"></div>
                </div>

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-6xl font-black mb-6 tracking-tight">
                            PRODUK <span className="text-gray-500">UNGGULAN</span>
                        </h2>
                        <div className="w-32 h-1 bg-white mx-auto"></div>
                    </motion.div>

                    {/* Main product display */}
                    <motion.div
                        key={currentProduct.src}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7 }}
                        className="relative group mb-12"
                    >
                        <div className="bg-white rounded-3xl p-4 shadow-2xl">
                            <div className="relative overflow-hidden rounded-2xl bg-gray-50">
                                <Image
                                    src={currentProduct.src}
                                    alt={currentProduct.title}
                                    width={1200}
                                    height={600}
                                    className="w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover transition-all duration-700 group-hover:scale-105"
                                />

                                {/* Modern badge */}
                                <div className="absolute top-6 left-6 bg-black text-white px-6 py-3 rounded-full text-sm font-black uppercase tracking-wider">
                                    ★ Unggulan
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Product info card */}
                    <div className="bg-white text-black rounded-3xl p-8 shadow-2xl">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                            <div className="flex-1">
                                <h3 className="text-4xl font-black mb-3 leading-tight">
                                    {currentProduct.title}
                                </h3>
                                <p className="text-gray-600 text-lg">Premium quality • Cutting-edge technology</p>
                            </div>
                            <div className="text-right">
                                <div className="text-5xl font-black text-black mb-2">
                                    {currentProduct.price}
                                </div>
                                <p className="text-gray-500 uppercase tracking-wider text-sm font-bold">Best Price</p>
                            </div>
                        </div>

                        {/* Call to action */}
                        <div className="mt-8 flex flex-col sm:flex-row gap-4">
                            <button className="flex-1 bg-black text-white font-black py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl uppercase tracking-wider"
                                onClick={() => router.push("/user/transaksi")}
                            >
                                Pesan Sekarang
                            </button>
                            <button className="flex-1 border-2 border-black text-black font-black py-4 px-8 rounded-2xl transition-all duration-300 hover:bg-black hover:text-white uppercase tracking-wider">
                                Lihat Detail
                            </button>
                        </div>
                    </div>

                    {/* Modern navigation dots */}
                    <div className="mt-12 flex gap-4 justify-center">
                        {featuredProducts.map((_, i) => (
                            <button
                                key={i}
                                className={`transition-all duration-500 ${index === i
                                    ? 'w-16 h-4 bg-white rounded-full'
                                    : 'w-4 h-4 bg-gray-600 hover:bg-gray-400 rounded-full hover:scale-125'
                                    }`}
                                onClick={() => setIndex(i)}
                            >
                                <span className="sr-only">Product {i + 1}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Accessories Section */}
            <section className="py-20 px-6 md:px-20 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-5xl font-black mb-12 text-center">
                        AKSES<span className="text-gray-500">ORI</span>
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {["airpods.jpg", "charger.jpg", "casing.jpg", "headphone.jpg"].map((img, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border"
                            >
                                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                                    <Image
                                        src={`/image/${img}`}
                                        alt={`Aksesori ${i + 1}`}
                                        width={200}
                                        height={200}
                                        className="w-full h-32 object-contain"
                                    />
                                </div>
                                <p className="font-black text-lg mb-2">Premium Accessory</p>
                                <p className="text-gray-600 font-bold">Rp XXX.XXX</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Additional Accessories */}
            <section className="py-20 px-6 md:px-20 bg-black text-white">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-5xl font-black mb-12 text-center">
                        TAMB<span className="text-gray-500">AHAN</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {["mac.jpg", "mac komputer.jpg", "apple tv.jpg"].map((img, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="bg-white text-black rounded-2xl p-6 text-center shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-2"
                            >
                                <div className="bg-gray-50 rounded-xl p-6 mb-6">
                                    <Image
                                        src={`/image/${img}`}
                                        alt={`Tambahan ${i + 1}`}
                                        width={200}
                                        height={200}
                                        className="w-full h-40 object-contain"
                                    />
                                </div>
                                <p className="font-black text-xl mb-3">Premium Device</p>
                                <p className="text-gray-600 font-bold text-lg">Rp XXX.XXX</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-black text-white py-12 px-6 md:px-20 border-t border-gray-800">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="flex justify-center items-center mb-6">
                        {/* <Image src="/image/kedua-logo.jpg" alt="Logo" width={32} height={32} className="mr-3" /> */}
                        <span className="text-2xl font-black uppercase tracking-wider">
                            Upple Temani Teknologi Anda
                        </span>
                    </div>
                    <div className="w-24 h-1 bg-white mx-auto"></div>
                </div>
            </footer>
        </div>
    );
}

export default function Dashboard() {
    return <FeaturedProductSection />;
}