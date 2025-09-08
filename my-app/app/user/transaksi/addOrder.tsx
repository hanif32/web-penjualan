"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";

import { BASE_API_URL } from "@/global";
import { getCookie } from "@/lib/client-cookies";
import Modal from "@/components/Modal";
import { ButtonPrimary, ButtonSuccess, ButtonDanger } from "@/components/button";

interface OrderItem {
    id: number;
    name: string;
    qty: number;
    price: number;
}

interface AddOrderProps {
    OrderItem: OrderItem[];
}

const AddOrder = ({ OrderItem }: AddOrderProps) => {
    const [isShow, setIsShow] = useState(false);
    const [customer, setCustomer] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("");
    const [status, setStatus] = useState("");

    const router = useRouter();
    const TOKEN = getCookie("token") || "";
    const userId = Number(getCookie("id")) || 0;

    const totalPrice = OrderItem.reduce(
        (acc, item) => acc + item.price * item.qty,
        0
    );

    const validateForm = () => {
        if (!customer) return toast.error("Customer name is required");
        if (!paymentMethod) return toast.error("Payment method is required");
        if (!status) return toast.error("Status is required");
        if (OrderItem.length === 0)
            return toast.error("Order must have at least one product");
        if (!userId) return toast.error("User not found");
        return true;
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        const payload = {
            customer,
            payment_method: paymentMethod,
            status,
            total_price: totalPrice,
            orderItem: OrderItem.map(item => ({
              productId: item.id,
              quantity: item.qty,
              note: "",
            })),
            cashier_id: userId,
          };          

        try {
            const response = await fetch(`${BASE_API_URL}/order`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${TOKEN}`,
                },
                body: JSON.stringify(payload),
            });

            const data = await response.json();
            if (data?.status) {
                toast.success(data.message || "Order created successfully");
                setIsShow(false);
                router.refresh();
            } else {
                toast.warn(data.message || "Failed to create order");
            }
        } catch (err) {
            console.error(err);
            toast.error("Something went wrong");
        }
    };

    const getStatusIcon = (statusValue: string) => {
        switch (statusValue) {
            case "NEW":
                return "🆕";
            case "PAID":
                return "💳";
            case "DONE":
                return "✅";
            default:
                return "📋";
        }
    };

    const getPaymentIcon = (method: string) => {
        switch (method) {
            case "CASH":
                return "💵";
            case "QRIS":
                return "📱";
            default:
                return "💳";
        }
    };

    return (
        <div>
            <ToastContainer />

            {/* Modern Checkout Button */}
            <button
                type="button"
                onClick={() => setIsShow(true)}
                className="bg-gray-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-800 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center space-x-3 group"
            >
                <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span>Complete Order</span>
            </button>

            <Modal isShow={isShow} onClose={() => setIsShow(false)}>
                <div className= "rounded-3xl shadow-2xl max-w-2xl mx-auto overflow-hidden mt-25">
                    {/* Header */}
                    <div className="bg-black text-white p-8 relative">
                        <button
                            onClick={() => setIsShow(false)}
                            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        
                        <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <div>
                                <h2 className="text-3xl font-bold">Create New Order</h2>
                                <p className="text-white/70 text-lg">Complete the order details below</p>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 space-y-6">
                        {/* Customer Name */}
                        <div className="space-y-2">
                            <label htmlFor="customer" className="block text-sm font-semibold text-gray-800 uppercase tracking-wide">
                                Customer Name
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <input
                                    id="customer"
                                    type="text"
                                    value={customer}
                                    onChange={(e) => setCustomer(e.target.value)}
                                    placeholder="Enter customer name"
                                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200 text-gray-800 font-medium"
                                    required
                                />
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="space-y-2">
                            <label htmlFor="payment_method" className="block text-sm font-semibold text-gray-800 uppercase tracking-wide">
                                Payment Method
                            </label>
                            <div className="relative">
                                <select
                                    id="payment_method"
                                    value={paymentMethod}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200 text-gray-800 font-medium bg-white appearance-none"
                                    required
                                >
                                    <option value="">Select Payment Method</option>
                                    <option value="CASH">💵 Cash Payment</option>
                                    <option value="QRIS">📱 QRIS Payment</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Status */}
                        <div className="space-y-2">
                            <label htmlFor="status" className="block text-sm font-semibold text-gray-800 uppercase tracking-wide">
                                Order Status
                            </label>
                            <div className="relative">
                                <select
                                    id="status"
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value)}
                                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200 text-gray-800 font-medium bg-white appearance-none"
                                    required
                                >
                                    <option value="">Select Order Status</option>
                                    <option value="NEW">🆕 New Order</option>
                                    <option value="PAID">💳 Paid</option>
                                    <option value="DONE">✅ Completed</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Order Items */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wide flex items-center">
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                                Order Items ({OrderItem.length})
                            </h3>
                            <div className="bg-gray-50 rounded-2xl p-4 max-h-64 overflow-y-auto custom-scrollbar">
                                <div className="space-y-3">
                                    {OrderItem.map((item, index) => (
                                        <div
                                            key={item.id}
                                            className="bg-white rounded-xl p-4 border border-gray-200 flex justify-between items-center hover:shadow-md transition-shadow duration-200"
                                        >
                                            <div className="flex items-center space-x-3">
                                                <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold">
                                                    {index + 1}
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-gray-800 truncate max-w-48">
                                                        {item.name}
                                                    </p>
                                                    <p className="text-sm text-gray-500">
                                                        Qty: {item.qty} × Rp {item.price.toLocaleString()}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-lg text-gray-800">
                                                    Rp {(item.price * item.qty).toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Total Price */}
                        <div className="bg-black text-white rounded-2xl p-6">
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="text-white/70 text-sm uppercase tracking-wide">Total Amount</p>
                                    <p className="text-3xl font-bold">
                                        Rp {totalPrice.toLocaleString()}
                                    </p>
                                </div>
                                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4 pt-4">
                            <button
                                type="button"
                                onClick={() => setIsShow(false)}
                                className="flex-1 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-2xl font-semibold hover:border-gray-400 hover:bg-gray-50 transition-all duration-200"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="flex-1 px-6 py-4 bg-black text-white rounded-2xl font-bold hover:bg-gray-800 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span>Create Order</span>
                            </button>
                        </div>
                    </form>
                </div>

                <style jsx>{`
                    .custom-scrollbar::-webkit-scrollbar {
                        width: 6px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-track {
                        background: #f1f1f1;
                        border-radius: 10px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb {
                        background: #c1c1c1;
                        border-radius: 10px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                        background: #a8a8a8;
                    }
                `}</style>
            </Modal>
        </div>
    );
};

export default AddOrder;