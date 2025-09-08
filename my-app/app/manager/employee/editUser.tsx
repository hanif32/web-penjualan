"use client";

import { IUser } from "@/app/type";
import { BASE_API_URL } from "@/global";
import { put } from "@/lib/api-bridge";
import { getCookie } from "../../../lib/client-cookies";
import { useRouter } from "next/navigation";
import { FormEvent, useRef, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import Modal from "@/components/Modal";
import Select from "@/components/Select";
import FileInput from "@/components/FileInput";

const EditUser = ({ selectedUser }: { selectedUser: IUser }) => {
    const [isShow, setIsShow] = useState<boolean>(false);
    const [user, setUser] = useState<IUser>({ ...selectedUser });
    const router = useRouter();
    const TOKEN = getCookie("token") || "";
    const [file, setFile] = useState<File | null>(null);
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const formRef = useRef<HTMLFormElement>(null);

    const openModal = () => {
        setUser({ ...selectedUser });
        setShowPassword(false);
        setIsShow(true);
        if (formRef.current) formRef.current.reset();
    };

    const handleSubmit = async (e: FormEvent) => {
        try {
            e.preventDefault();
            const url = `${BASE_API_URL}/user/${selectedUser.id}`;
            const { name, email, role, password } = user;
            const payload = new FormData();
            payload.append("name", name || "");
            payload.append("email", email || "");
            payload.append("role", role || "");
            if (showPassword && password) {
                payload.append("password", password);
            }
            if (file !== null) {
                payload.append("picture", file);
            }

            const { data } = await put(url, payload, TOKEN);

            if (data?.status) {
                setIsShow(false);
                toast.success(data?.message, { hideProgressBar: true, containerId: "toastUser" });
                setTimeout(() => router.refresh(), 1000);
            } else {
                toast.warning(data?.message, { hideProgressBar: true, containerId: "toastUser" });
            }
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong", { hideProgressBar: true, containerId: "toastUser" });
        }
    };

    // Custom input component with consistent left alignment and black/white design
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

    // Custom button components with black/white design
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
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                    isPrimary 
                        ? "bg-black text-white hover:bg-gray-800" 
                        : "bg-white text-black border border-black hover:bg-gray-100"
                }`}
            >
                {children}
            </button>
        );
    };

    return (
        <div className="text-left">
            <ToastContainer containerId="toastUser" />
            <Button type="button" onClick={openModal} isPrimary={true}>
                Edit User
            </Button>
            <Modal isShow={isShow} onClose={setIsShow}>
                <form onSubmit={handleSubmit} ref={formRef} className="text-left">
                    <div className="sticky top-0 bg-white px-5 pt-5 pb-3 border-b border-gray-200">
                        <div className="flex items-center">
                            <div className="flex flex-col">
                                <h2 className="font-bold text-2xl text-black">Update User</h2>
                                <p className="text-gray-600 text-sm">
                                    Managers can update both Cashier and Manager roles on this page.
                                </p>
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
                            value={user.name} 
                            onChange={(val) => setUser({ ...user, name: val })} 
                            required 
                            label="Nama User" 
                        />
                        
                        <InputGroup 
                            id="email" 
                            type="email" 
                            value={user.email} 
                            onChange={(val) => setUser({ ...user, email: val })} 
                            required 
                            label="Email User" 
                        />

                        <div className="mb-4 text-left">
                            <label htmlFor="role" className="block text-sm font-medium text-black mb-1">
                                Role User <span className="text-black">*</span>
                            </label>
                            <select
                                id="role"
                                value={user.role || ""}
                                onChange={(e) => setUser({ ...user, role: e.target.value })}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-black text-black bg-white"
                            >
                                <option value="">--- Pilih Role ---</option>
                                <option value="CASHIER">Cashier</option>
                                <option value="MANAGER">Manager</option>
                            </select>
                        </div>

                        <div className="mb-4 text-left">
                            <label htmlFor="profile_picture" className="block text-sm font-medium text-black mb-1">
                                Unggah Foto (Max 2MB, PDF/JPG/JPEG/PNG)
                            </label>
                            <input
                                id="profile_picture"
                                type="file"
                                onChange={(e) => setFile(e.target.files?.[0] || null)}
                                accept="application/pdf,image/png,image/jpeg,image/jpg"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-black text-black bg-white"
                            />
                        </div>

                        {!showPassword ? (
                            <button
                                type="button"
                                className="mt-2 flex items-center gap-2 bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-md transition-colors"
                                onClick={() => setShowPassword(true)}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    className="w-5 h-5"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v-3m0-3h.01M3 12c0-5 4-9 9-9s9 4 9 9-4 9-9 9-9-4-9-9z" />
                                </svg>
                                <span>Ubah Password Default</span>
                            </button>
                        ) : (
                            <InputGroup
                                id="password"
                                type="password"
                                value={user.password || ""}
                                onChange={(val) => setUser({ ...user, password: val })}
                                required
                                label="Password Default"
                            />
                        )}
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

export default EditUser;