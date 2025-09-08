"use client";

import { BASE_API_URL } from "@/global";
import { IProduct } from "../../type";
import { post } from "@/lib/api-bridge";
import { getCookie } from "../../../lib/client-cookies";
import { useRouter } from "next/navigation";
import { FormEvent, useRef, useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion";

enum Category {
  TABLET = "TABLET",
  LAPTOP = "LAPTOP",
  HP = "HP",
  ACCESSORIES = "ACCESSORIES",
}

const AddProduct = () => {
  const [isShow, setIsShow] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [product, setProduct] = useState<Omit<IProduct, "id" | "uuid" | "createdAt" | "updatedAt">>({
    name: "",
    price: 0,
    category: "",
    description: "",
    stock: 0,
    profile_picture: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();

  const openModal = () => setIsShow(true);
  const closeModal = () => {
    setIsShow(false);
    resetForm();
  };

  const resetForm = () => {
    setProduct({ name: "", price: 0, category: "", description: "", stock: 0, profile_picture: "" });
    setFile(null);
    setFilePreview(null);
    if (formRef.current) formRef.current.reset();
  };

  useEffect(() => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFilePreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setFilePreview(null);
    }
  }, [file]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.size > 2 * 1024 * 1024) {
        toast.warn("File size must be less than 2MB", { autoClose: 3000 });
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const TOKEN = getCookie("token") || "";
    if (!TOKEN) {
      toast.error("Authentication error. Please log in again.", { autoClose: 3000 });
      setIsLoading(false);
      return;
    }

    try {
      const { name, price, category, description, stock } = product;
      if (!name || !price || !description || !category || stock === 0) {
        toast.warn("All fields are required!", { autoClose: 3000 });
        setIsLoading(false);
        return;
      }

      const formData = new FormData();
      formData.append("name", name);
      formData.append("price", price.toString());
      formData.append("category", category);
      formData.append("description", description);
      formData.append("stock", stock.toString());
      if (file) formData.append("profile_picture", file);

      const { data } = await post(`${BASE_API_URL}/product/`, formData, TOKEN);

      if (data?.status) {
        toast.success("Product successfully added!", { autoClose: 3000 });
        setTimeout(() => {
          router.refresh();
          closeModal();
        }, 1500);
      } else {
        toast.warn(data?.message || "Failed to add product", { autoClose: 3000 });
      }
    } catch (err) {
      toast.error("Something went wrong", { autoClose: 3000 });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <ToastContainer position="top-right" autoClose={3000} />
      <button
        onClick={openModal}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Add Product
      </button>

      {isShow && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex justify-center items-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-md w-full max-w-md p-6"
          >
            <form onSubmit={handleSubmit} ref={formRef}>
              {filePreview && (
                <img src={filePreview} alt="Preview" className="w-full h-40 object-cover rounded-md mb-4" />
              )}
              <input type="file" accept="image/*" onChange={handleFileChange} className="mb-4" />

              <input
                type="text"
                placeholder="Product Name"
                value={product.name}
                onChange={(e) => setProduct({ ...product, name: e.target.value })}
                required
                className="text-black w-full mb-3 px-3 py-2 border rounded-lg"
              />

              <input
                type="number"
                placeholder="Price"
                value={isNaN(product.price) ? '' : product.price}
                onChange={(e) =>
                  setProduct({ ...product, price: e.target.value === '' ? 0 : parseFloat(e.target.value) })
                }
                required
                className="text-black w-full mb-3 px-3 py-2 border rounded-lg"
              />

              <select
                value={product.category}
                onChange={(e) => setProduct({ ...product, category: e.target.value })}
                required
                className="text-black w-full mb-3 px-3 py-2 border rounded-lg"
              >
                <option value="" disabled>Select Category</option>
                {Object.values(Category).map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <textarea
                placeholder="Description"
                value={product.description}
                onChange={(e) => setProduct({ ...product, description: e.target.value })}
                required
                className="text-black w-full mb-3 px-3 py-2 border rounded-lg"
              />

              <input
                type="number"
                placeholder="Stock"
                value={isNaN(product.stock) ? '' : product.stock}
                onChange={(e) =>
                  setProduct({ ...product, stock: e.target.value === '' ? 0 : parseInt(e.target.value) })
                }
                required
                className="text-black w-full mb-3 px-3 py-2 border rounded-lg"
              />

              <div className="flex justify-between mt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="w-[48%] bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-[48%] bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all"
                >
                  {isLoading ? "Adding..." : "Add Product"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AddProduct;
