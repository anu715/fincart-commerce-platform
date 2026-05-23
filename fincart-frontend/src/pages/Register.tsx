import { useState } from "react";
import { registerUser } from "../services/authService";
import { useNavigate } from "react-router-dom";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleRegister = async () => {
        try {
            const data = await registerUser(name, email, password);

            localStorage.setItem("token", data.token);
            localStorage.setItem("email", data.email);
            localStorage.setItem("role", data.role);

            alert("Account created successfully");

            window.location.href =
                data.role === "ADMIN"
                    ? "/admin"
                    : "/dashboard";

        } catch (error) {
            console.error(error);
            alert("Registration failed. Email may already exist.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f7f9fb] px-6">

            <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-lg p-8">

                <h1 className="text-3xl font-bold text-center mb-2">
                    Create Account
                </h1>

                <p className="text-gray-500 text-center mb-6">
                    Join FinCart and start shopping securely
                </p>

                <div className="space-y-4">

                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-teal-500"
                    />

                    <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email Address"
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-teal-500"
                    />

                    <input
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        type="password"
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-teal-500"
                    />

                    <button
                        onClick={handleRegister}
                        className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-lg font-semibold"
                    >
                        Create Account
                    </button>

                    <p className="text-center text-gray-500">
                        Already have an account?

                        <span
                            onClick={() => navigate("/login")}
                            className="text-black font-semibold ml-2 cursor-pointer"
                        >
                            Login
                        </span>
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Register;