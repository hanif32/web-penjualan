"use client"

import { BASE_API_URL } from "@/global"
import axios from "axios"
import { useRouter } from "next/navigation"
import { FormEvent, useState } from "react"
import { ToastContainer, toast } from "react-toastify"

const SignupPage = () => {
    const [name, setName] = useState<string>("")
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [role, setRole] = useState<string>("CASHIER") // default role
    const [showPassword, setShowPassword] = useState<boolean>(false)

    const router = useRouter()

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        try {
            const url = `${BASE_API_URL}/user`
            const payload = new FormData()
            payload.append("name", name)
            payload.append("email", email)
            payload.append("password", password)
            payload.append("role", role)

            const { data } = await axios.post(url, payload)
            if (data.status === true) {
                toast.success("Account created successfully!", { containerId: "toastSignup" })
                if (data.status === true) {
                    router.push("/login")
                }
            } else {
                toast.warn(data.message, { containerId: "toastSignup" })
            }
        } catch (error) {
            console.error(error)
            toast.error("Signup failed", { containerId: "toastSignup" })
        }
    }

    return (
        <div
            className="w-screen h-screen bg-black bg-cover bg-center"
            style={{ backgroundImage: "url('/image/login.jpg')" }}
        >
            <ToastContainer containerId="toastSignup" />
            <div className="w-full h-full flex justify-center items-center p-5">
                <div className="w-full md:w-6/12 lg:w-4/12 min-h-[600px] rounded-xl bg-black p-8 flex flex-col items-center relative">
                    {/* <div className="absolute bottom-0 left-0 w-full py-4 text-center">
                        <small className="text-gray-500 mt-3">© 2025 Upple Inc. All rights reserved.</small>
                    </div> */}

                    <div className="mt-10 mb-6">
                        <svg viewBox="0 0 24 24" width="56" height="56" fill="currentColor" className="text-white">
                            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.59 1.6-1.3 3.12-2.53 4.08zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                        </svg>
                    </div>

                    <h4 className="text-2xl font-semibold text-white mb-2">Create Upple ID</h4>
                    <span className="text-sm text-gray-400 font-light text-center mb-8">
                        Fill in your information to sign up
                    </span>
                        
                    <form onSubmit={handleSubmit} className="w-full">
                        <input
                            type="text"
                            className="w-full border-0 border-b border-gray-700 p-3 bg-transparent text-white placeholder-gray-500 focus:outline-none focus:border-white transition-all mb-4"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="Full Name"
                        />
                        <input
                            type="email"
                            className="w-full border-0 border-b border-gray-700 p-3 bg-transparent text-white placeholder-gray-500 focus:outline-none focus:border-white transition-all mb-4"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="Email"
                        />
                        <div className="relative mb-4">
                            <input
                                type={showPassword ? "text" : "password"}
                                className="w-full border-0 border-b border-gray-700 p-3 bg-transparent text-white placeholder-gray-500 focus:outline-none focus:border-white transition-all"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="Password"
                            />
                            <div
                                className="cursor-pointer absolute right-2 top-3 text-gray-400 hover:text-white transition-colors"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                                    </svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                    </svg>
                                )}
                            </div>
                        </div>

                        <select
                            className="w-full border-0 border-b border-gray-700 p-3 bg-transparent text-white placeholder-gray-500 focus:outline-none focus:border-white transition-all mb-6"
                            value={role}
                            onChange={e => setRole(e.target.value)}
                        >
                            <option value="CASHIER">User</option>
                        </select>

                        <button
                            type="submit"
                            className="bg-white text-black w-full p-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                        >
                            Sign Up
                        </button>

                        <div className="text-center mt-6">
                            <p className="text-sm text-gray-400">
                                Already have an Upple ID? <a href="/login" className="text-white hover:underline">Sign in</a>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
export default SignupPage
