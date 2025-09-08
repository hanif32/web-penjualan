"use client";

import { IProduct } from "@/app/type";
import { BASE_API_URL } from "@/global";
import { put } from "@/lib/api-bridge";
import { getCookie } from "../../../lib/client-cookies";
import { useRouter } from "next/navigation";
import { FormEvent, useRef, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import Modal from "@/components/Modal";
import Select from "@/components/Select";
import FileInput from "@/components/FileInput";

const EditProduct = ({ selectedProduct }: { selectedProduct: IProduct }) => {
    const [isShow, setIsShow] = useState<boolean>(false);
    const [product, setProduct] = useState<IProduct>({ ...selectedProduct });
    const router = useRouter();
    const TOKEN = getCookie("token") || "";
    const [file, setFile] = useState<File | null>(null);
    const formRef = useRef<HTMLFormElement>(null);

    const openModal = () => {
        setProduct({ ...selectedProduct });
        setIsShow(true);
        if (formRef.current) formRef.current.reset();
    };

    const handleSubmit = async (e: FormEvent) => {
        try {
            e.preventDefault();
            const url = `${BASE_API_URL}/product/${selectedProduct.id}`;
            const { name, price, description, category } = product;
            const payload = new FormData();

            payload.append("name", name || "");
            payload.append("price", price?.toString() || ""); // Konversi harga ke string
            payload.append("category", category || "");
            payload.append("description", description || "");

            if (file !== null) {
                payload.append("picture", file);
            }

            const { data } = await put(url, payload, TOKEN);

            if (data?.status) {
                setIsShow(false);
                toast.success(data?.message, { hideProgressBar: true, containerId: "toastProduct" });
                setTimeout(() => router.refresh(), 1000);
            } else {
                toast.warning(data?.message, { hideProgressBar: true, containerId: "toastProduct" });
            }
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong", { hideProgressBar: true, containerId: "toastProduct" });
        }
    };

    const InputGroup = ({ 
        id, 
        type, 
        value, 
        onChange, 
        label, 
        required = false 
    }: { 
        id: string; 
        type: string; 
        value: string | undefined; 
        onChange: (val: string) => void; 
        label: string; 
        required?: boolean;
    }) => {
        return (
            <div className="mb-4 text-left">
                <label htmlFor={id} className="block text-sm font-medium text-black mb-1">
                    {label} {required && <span className="text-black">*</span>}
                </label>
                <input
                    id={id}
                    type={type}
                    value={value || ""}
                    onChange={(e) => onChange(e.target.value)}
                    required={required}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-black text-black bg-white"
                />
            </div>
        );
    };

    const Button = ({ 
        type, 
        onClick, 
        isPrimary, 
        children 
    }: { 
        type: "button" | "submit"; 
        onClick?: () => void; 
        isPrimary: boolean; 
        children: React.ReactNode;
    }) => {
        return (
            <button
                type={type}
                onClick={onClick}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${isPrimary ? "bg-black text-white hover:bg-gray-800" : "bg-white text-black border border-black hover:bg-gray-100"}`}
            >
                {children}
            </button>
        );
    };

    return (
        <div className="text-left">
            <ToastContainer containerId="toastProduct" />
            <Button type="button" onClick={openModal} isPrimary={true}>
                Edit Product
            </Button>
            <Modal isShow={isShow} onClose={setIsShow}>
                <form onSubmit={handleSubmit} ref={formRef} className="text-left">
                    <div className="sticky top-0 bg-white px-5 pt-5 pb-3 border-b border-gray-200">
                        <div className="flex items-center">
                            <div className="flex flex-col">
                                <h2 className="font-bold text-2xl text-black">Update Product</h2>
                                <p className="text-gray-600 text-sm">Update product details below.</p>
                            </div>
                            <button 
                                type="button" 
                                className="ml-auto text-gray-600 hover:text-black" 
                                onClick={() => setIsShow(false)}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div className="p-5">
                        <InputGroup 
                            id="name" 
                            type="text" 
                            value={product.name} 
                            onChange={(val) => setProduct({ ...product, name: val })} 
                            required 
                            label="Product Name" 
                        />
                        
                        <InputGroup 
                            id="price" 
                            type="number" 
                            value={product.price?.toString()} // Menampilkan harga sebagai string
                            onChange={(val) => setProduct({ ...product, price: parseFloat(val) || 0 })} 
                            required 
                            label="Product Price" 
                        />

                        <InputGroup 
                            id="category" 
                            type="text" 
                            value={product.category} 
                            onChange={(val) => setProduct({ ...product, category: val })} 
                            required 
                            label="Category" 
                        />

                        <InputGroup 
                            id="description" 
                            type="text" 
                            value={product.description} 
                            onChange={(val) => setProduct({ ...product, description: val })} 
                            label="Description" 
                        />

                        <div className="mb-4 text-left">
                            <label htmlFor="profile_picture" className="block text-sm font-medium text-black mb-1">
                                Upload Image (Max 2MB, PDF/JPG/JPEG/PNG)
                            </label>
                            <input
                                id="profile_picture"
                                type="file"
                                onChange={(e) => setFile(e.target.files?.[0] || null)}
                                accept="application/pdf,image/png,image/jpeg,image/jpg"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-black text-black bg-white"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end gap-2 p-5 border-t border-gray-200">
                        <Button type="button" onClick={() => setIsShow(false)} isPrimary={false}>
                            Cancel
                        </Button>
                        <Button type="submit" isPrimary={true}>
                            Save
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default EditProduct;
