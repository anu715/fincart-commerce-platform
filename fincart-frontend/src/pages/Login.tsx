import { useState } from "react";
import { loginUser } from "../services/authService";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function Login() {

    const [showPassword, setShowPassword] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async () => {

        try {

            const data = await loginUser(email, password);

            localStorage.setItem("token", data.token);
            localStorage.setItem("email", data.email);
            localStorage.setItem("role", data.role);

            toast.success("Login successful");

            window.location.href = data.role === "ADMIN" ? "/admin" : "/dashboard";

            console.log(data);

        } catch (error) {

            console.error(error);

            toast.error("Invalid email or password");
        }
    };

    return (

        <div className="min-h-screen flex bg-[#f7f9fb]">

            <div className="flex-1 flex items-center justify-center px-6">

                <div className="w-full max-w-md">

                    <div className="text-center mb-8">

                        <div className="flex justify-center items-center gap-3 mb-4">

                            <div className="bg-black p-3 rounded-xl">
                                <span className="text-white text-2xl">💳</span>
                            </div>

                            <h1 className="text-3xl font-bold text-black">
                                FinCart
                            </h1>

                        </div>

                        <h2 className="text-2xl font-semibold mb-2">
                            Welcome back
                        </h2>

                        <p className="text-gray-500">
                            Secure access to your commerce dashboard
                        </p>

                    </div>

                    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">

                        <div className="space-y-5">

                            <div>

                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    EMAIL ADDRESS
                                </label>

                                <input
                                    type="email"
                                    placeholder="name@company.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-teal-500"
                                />

                            </div>

                            <div>

                                <div className="flex justify-between mb-2">

                                    <label className="text-sm font-semibold text-gray-700">
                                        PASSWORD
                                    </label>

                                    <button className="text-sm text-teal-600">
                                        Forgot Password?
                                    </button>

                                </div>

                                <div className="relative">

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-teal-500"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-3 text-gray-500"
                                    >
                                        {showPassword ? "🙈" : "👁️"}
                                    </button>

                                </div>

                            </div>

                            <div className="flex items-center gap-2">

                                <input type="checkbox" />

                                <p className="text-sm text-gray-600">
                                    Remember this device
                                </p>

                            </div>

                            <button
                                onClick={handleLogin}
                                className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-lg font-semibold transition"
                            >
                                Log In
                            </button>

                            <p className="text-center text-gray-500 mt-4">

                                New user?

                                <span
                                    onClick={() => navigate("/register")}
                                    className="text-black font-semibold ml-2 cursor-pointer"
                                >
                                  Create Account
                                </span>

                            </p>

                        </div>



                    </div>

                    <div className="mt-10 flex justify-center gap-8 text-gray-400 text-sm">

                        <div className="flex flex-col items-center">
                            <span className="text-2xl">🛡️</span>
                            <p>SECURE</p>
                        </div>

                        <div className="flex flex-col items-center">
                            <span className="text-2xl">🔒</span>
                            <p>ENCRYPTED</p>
                        </div>

                        <div className="flex flex-col items-center">
                            <span className="text-2xl">✅</span>
                            <p>CERTIFIED</p>
                        </div>

                    </div>

                </div>

            </div>

            <div className="hidden lg:flex flex-1 bg-[#0F172A] relative overflow-hidden">

                <img
                    src="https://images.unsplash.com/photo-1559526324-593bc073d938?q=80&w=1200"
                    className="absolute inset-0 w-full h-full object-cover opacity-20"
                />

                <div className="relative z-10 flex flex-col justify-end p-16 text-white">

                    <div className="w-14 h-1 bg-teal-400 mb-6"></div>

                    <h1 className="text-4xl font-bold mb-6">
                        Banking-Grade Security
                    </h1>

                    <p className="text-lg text-gray-300 leading-8">
                        Experience advanced commerce, wallet management,
                        refunds, analytics, and secure transactions
                        built for enterprise-grade systems.
                    </p>

                </div>

            </div>

        </div>
    )
}

export default Login